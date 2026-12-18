"""Battery log: what each connected device's battery did over time (SteamVR headset / controllers / trackers and Intiface
toys), saved as samples and turned into statistics per day, a summary over a range of days, and a comparison with the
range before it. Samples are written when a level or charging state changes, and at least every few minutes while a device
stays connected, so gaps in the samples mean "not connected / app not running" (no data), never "0 %".

Levels are what the device reports, and most work them out from the battery's voltage, which is not a straight line:
- After a rest (turned off for a while) the voltage recovers, so a device can come back a lot higher than it went off
  without being charged, then fall back within minutes. That rise was never charge, so falling back isn't "used" again.
- Near the bottom a device can sit at 1-5 % for hours, and how long depends on when you stop playing. So a full charge
  is measured from real runs as the time from full down to EMPTY (steady from run to run, so it shows wear), plus the
  longest it has kept going after that; with no such run it's estimated from % per hour (which leaves that time out)."""
import time

HEARTBEAT = 300  # Seconds: a device that keeps the same level still gets a sample this often (it's connected)
GAP = 660        # Samples further apart than this are separate stretches (it was off, or SteamVR / the app wasn't running)
EMPTY = 5        # A stretch that ends at or below this level, not charging, ran out of battery
MIN_USE = 0.25   # Hours of use (not charging) needed before a drain rate means anything (levels move in steps)
FULL = 95        # A run that starts at or above this level counts as starting from a full charge
SETTLE = 900     # Seconds: a device that came back higher after a break and stays up this long was charged while away
REBOUND = 3      # ...and one that falls back to within this many % of where it went off had only recovered voltage
CHARGED = 40     # A rise this big after a break (or back to FULL) is a charge without waiting to see
LOOKBACK = 30    # Days of full runs behind "Per full charge" on the day view


class Recorder:
    def __init__(self):
        self._last = {}  # serial -> (time written, level, charging)

    def sample(self, devices, now=None):
        """Rows to save for this reading of the devices: (t, serial, kind, label, model, level, charging)"""
        now, rows = int(now or time.time()), []
        for d in devices:
            level, serial = d.get("battery"), d.get("serial")
            if level is None or not serial:
                continue
            charging, last = bool(d.get("charging")), self._last.get(serial)
            if last and last[1] == level and last[2] == charging and now - last[0] < HEARTBEAT:
                continue
            self._last[serial] = (now, level, charging)
            rows.append((now, serial, d.get("kind") or "", d.get("label") or "", d.get("model") or "", int(level), int(charging)))
        return rows


def clean(pts):
    """Drop stretches of 0-1 % that start or end with a jump of 10 %+ between readings minutes apart: a battery can't
    lose or gain that much that fast, so the device lost its link (a streamed headset reports 0 while it's disconnected)"""
    out, i = [], 0
    while i < len(pts):
        if pts[i][1] > 1:
            out.append(pts[i])
            i += 1
            continue
        j = i
        while j + 1 < len(pts) and pts[j + 1][1] <= 1 and pts[j + 1][0] - pts[j][0] <= GAP:
            j += 1
        before = pts[i - 1] if i and pts[i][0] - pts[i - 1][0] <= GAP else None
        after = pts[j + 1] if j + 1 < len(pts) and pts[j + 1][0] - pts[j][0] <= GAP else None
        if not ((before and before[1] >= 10) or (after and after[1] >= 10)):
            out.extend(pts[i:j + 1])
        i = j + 1
    return out


def _by_serial(rows):
    out = {}
    for t, serial, kind, label, model, level, charging in rows:
        dev = out.setdefault(serial, {"serial": serial, "kind": kind, "label": label, "model": model, "pts": []})
        dev.update(kind=kind or dev["kind"], label=label or dev["label"], model=model or dev["model"])
        dev["pts"].append((t, level, bool(charging)))
    for dev in out.values():
        dev["pts"] = clean(sorted(dev["pts"]))
    return out


class _Walk:
    """One pass over a device's (cleaned, sorted) samples: time in use / charging / near empty, % used (new lows only,
    see the module notes), charges, run-outs, and full runs: {"t": unplugged full, "end": last seen, "h": hours in use,
    "low": hours of that at <= EMPTY, "done": it ran down to EMPTY}"""

    def __init__(self, pts):
        self.use = self.charge = self.low = self.drain = 0.0
        self.charges, self.empties, self.runs = [], 0, []
        self.floor = self.probe = self.run = None
        charge_from = None
        for i, (t, level, charging) in enumerate(pts):
            prev = pts[i - 1] if i else None
            nxt = pts[i + 1] if i + 1 < len(pts) else None
            if prev and t - prev[0] <= GAP:
                self._time(t - prev[0], prev, level, charging)
            self._level(t, level, charging, prev)
            joined = nxt is not None and nxt[0] - t <= GAP
            if charging and charge_from is None:
                charge_from = (t, level)
            if charge_from is not None and (not joined or not nxt[2]):  # The charge ends here (unplugged, or the samples stop)
                last = self.charges[-1] if self.charges else None
                if last and self.use == last["use"] and charge_from[0] - last["end"] < 3600:  # Same charge, the link dropped a while
                    last.update(to=level, end=t)
                else:
                    self.charges.append({"t": charge_from[0], "from": charge_from[1], "to": level, "end": t, "use": self.use})
                charge_from = None
            if not joined and not charging and level <= EMPTY:
                self.empties += 1
        if pts:
            t, level, _ = pts[-1]
            if self.probe and level > self.probe["floor"] + REBOUND:  # Still up when the samples end: it was charged
                self._charged_away(level)
            self._end_run(level, t)

    def _time(self, dt, prev, level, charging):
        if charging or prev[2]:
            self.charge += dt
            return
        low = dt if level <= EMPTY and prev[1] <= EMPTY else 0
        self.use += dt
        self.low += low
        if self.run:
            self.run["use"] += dt
            self.run["low"] += low
        if self.probe:
            self.probe["use"] += dt

    def _level(self, t, level, charging, prev):
        joined = prev is not None and t - prev[0] <= GAP
        if charging:
            if self.run:
                self._end_run(prev[1], prev[0])
            self.floor = self.probe = None
        elif self.floor is None or prev[2]:  # First reading, or just unplugged
            self.floor, self.probe = level, None
            self._start_run(t, level)
        elif self.probe:  # Came back higher after a break: wait to see whether it was charged or only recovered
            self.probe["peak"] = max(self.probe["peak"], level)
            if level <= self.probe["floor"] + REBOUND:
                self.probe = None
                self._down(level)
            elif t - self.probe["t"] >= SETTLE:
                self._charged_away(level)
        elif not joined and level > self.floor:
            if level >= FULL or level - self.floor >= CHARGED:  # Plainly charged while away
                self._end_run(prev[1], prev[0])
                self.floor = level
                self._start_run(t, level)
            else:
                self.probe = {"floor": self.floor, "t": t, "peak": level, "last": prev, "use": 0.0}
        else:
            self._down(level)

    def _down(self, level):
        if level < self.floor:
            self.drain += self.floor - level
            self.floor = level

    def _charged_away(self, level):
        """The rise after a break stayed up: a charge made while away. The run before ended at the break, and what was
        used since it came back counts from its peak"""
        p, self.probe = self.probe, None
        if self.run:
            self.run["use"] -= p["use"]
            self._end_run(p["last"][1], p["last"][0])
        self.drain += max(0, p["peak"] - level)
        self.floor = level
        self._start_run(p["t"], p["peak"])
        if self.run:
            self.run["use"] = p["use"]

    def _start_run(self, t, level):
        self.run = {"t": t, "use": 0.0, "low": 0.0} if level >= FULL else None

    def _end_run(self, level, t):
        r, self.run = self.run, None
        if r:
            self.runs.append({"t": r["t"], "end": t, "h": round(r["use"] / 3600, 2), "low": round(r["low"] / 3600, 2), "done": level <= EMPTY})


def stats(pts):
    """Numbers for one device's samples (cleaned and sorted)"""
    s = _Walk(pts)
    hours, low = s.use / 3600, s.low / 3600
    busy = hours - low  # % per hour leaves out the time sitting near empty, where levels barely move
    rate = s.drain / busy if busy >= MIN_USE and s.drain > 0 else None
    levels = [p[1] for p in pts]
    return {"useH": round(hours, 2), "lowH": round(low, 2), "chargeH": round(s.charge / 3600, 2), "drain": round(s.drain),
            "rate": round(rate, 1) if rate else None, "estH": round(100 / rate, 1) if rate else None,
            "charges": [{"t": c["t"], "from": c["from"], "to": c["to"]} for c in s.charges],
            "empties": s.empties, "runs": s.runs, "min": min(levels) if levels else None, "last": levels[-1] if levels else None}


def full_runs(runs):
    """From runs that went from full down to EMPTY: (median hours to get there, how many runs, the longest it kept
    going after that)"""
    done = [r for r in runs if r["done"] and r["h"] - r["low"] >= MIN_USE]
    if not done:
        return None, 0, None
    hs, m = sorted(r["h"] - r["low"] for r in done), len(done) // 2
    return round(hs[m] if len(hs) % 2 else (hs[m - 1] + hs[m]) / 2, 1), len(hs), round(max(r["low"] for r in done), 1)


def _full(st, runs):
    """Per full charge: measured from full runs when there are some, else estimated from % per hour"""
    h, n, tail = full_runs(runs)
    return {"fullH": h if n else st["estH"], "fullN": n, "tailH": tail}


def day(rows, history=()):
    """One day: every device's samples (for the chart) and its numbers. `history` = the samples of the days before it
    and of the day itself, for how long a full charge lasts (runs often span midnight and take more than a day)"""
    hist = _by_serial(history) if history else {}
    out = []
    for d in _by_serial(rows).values():
        st = stats(d["pts"])
        runs = stats(hist[d["serial"]]["pts"])["runs"] if d["serial"] in hist else st["runs"]
        st.pop("runs")
        out.append({**{k: v for k, v in d.items() if k != "pts"}, "pts": d["pts"], "stats": {**st, **_full(st, runs)}})
    return out


def summary(rows, start, days):
    """A range of days: per device, its totals, how many days it was used, and how long a full charge lasted week by
    week (a battery that wears out lasts less)"""
    out = []
    for d in _by_serial(rows).values():
        s = stats(d["pts"])
        used = {time.strftime("%Y-%m-%d", time.localtime(t)) for t, _, _ in d["pts"]}
        weeks = {}
        for r in s["runs"]:
            weeks.setdefault((r["t"] - start) // (7 * 86400), []).append(r)
        measured = {w: full_runs(rs)[0] for w, rs in weeks.items()}  # Hours from full to EMPTY: what wear shortens
        measured = {w: h for w, h in measured.items() if h}
        if len(measured) >= 2:  # Real runs in at least two weeks: those tell wear best
            trend = [[start + w * 7 * 86400, h, 1] for w, h in sorted(measured.items())]
        else:  # Otherwise the estimate from % per hour, week by week
            pts = {}
            for p in d["pts"]:
                pts.setdefault((p[0] - start) // (7 * 86400), []).append(p)
            trend = [[start + w * 7 * 86400, stats(p)["estH"], 0] for w, p in sorted(pts.items())]
        full = _full(s, s.pop("runs"))
        out.append({**{k: v for k, v in d.items() if k != "pts"}, "stats": {**s, **full, "charges": len(s["charges"]),
                    "days": len(used), "chargesPerDay": round(len(s["charges"]) / len(used), 1) if used else 0}, "weeks": trend})
    return out
