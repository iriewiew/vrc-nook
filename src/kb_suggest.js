// ======================= Word suggestions for the keyboards (shared by the in-app, floating and VR keyboards) =======================
// Common words for each keyboard language, most used first, plus the words you've sent before (learned on this computer
// only, through the app's kb_learn / kb_words). Thai and Japanese have no spaces between words: the word being typed is the
// longest end of the text that some known word starts with, and words to learn are found with the browser's word breaker
const KBW_BASE = {
  th: `ครับ ค่ะ คะ นะ จ้า สวัสดี ขอบคุณ ขอโทษ ไม่เป็นไร ใช่ ไม่ ไม่ใช่ ได้ ไม่ได้ อะไร ทำไม ที่ไหน เมื่อไหร่ ยังไง ใคร เท่าไหร่
    ผม ฉัน เรา เธอ คุณ เขา พวกเรา มัน นี่ นั่น ที่นี่ ตอนนี้ วันนี้ พรุ่งนี้ เมื่อวาน คืนนี้ เดี๋ยว แล้ว และ หรือ แต่ เพราะ ถ้า ก็ จะ
    กำลัง เคย ยัง อยู่ ไป มา กิน นอน เล่น ทำ ดู ฟัง พูด คุย บอก ถาม รู้ รู้จัก เข้าใจ คิด ชอบ รัก อยาก ต้อง ควร ช่วย รอ หา เจอ เห็น
    ให้ เอา ใช้ เปิด ปิด เข้า ออก กลับ ขึ้น ลง นั่ง เดิน เต้น ร้องเพลง หิว ง่วง เหนื่อย สนุก ดี ดีมาก เก่ง สวย น่ารัก หล่อ เท่ ตลก
    ขำ เศร้า เหงา โกรธ กลัว ดีใจ เสียใจ มาก นิดหน่อย หน่อย เลย จริง จริงๆ ด้วย อีก เพื่อน แฟน พี่ น้อง คน ทุกคน ห้อง โลก เกม
    เพลง ไมค์ เสียง รูป อวาตาร์ ชุด เวลา นาที ชั่วโมง เช้า เย็น ดึก กลางคืน ขอ ช่วยด้วย ไม่รู้ ไม่เข้าใจ เข้าใจแล้ว โอเค ได้เลย
    แน่นอน บาย ไว้เจอกัน ฝันดี ราตรีสวัสดิ์ ยินดีต้อนรับ ยินดีที่ได้รู้จัก ชื่อ อายุ ภาษา ภาษาไทย ภาษาอังกฤษ ญี่ปุ่น เกาหลี จีน
    ไหม มั้ย หรอ เหรอ ล่ะ สิ เถอะ กัน ด้วยกัน แอด เพิ่มเพื่อน เชิญ ส่ง ข้อความ แชท ออนไลน์ หลุด แลค เน็ต ช้า เร็ว ไกล ใกล้ ใหม่
    เก่า ใหญ่ เล็ก ร้อน หนาว บ้าน โรงเรียน ทำงาน งาน เรียน การบ้าน อาหาร ข้าว น้ำ กาแฟ ขนม เงิน ซื้อ ราคา ฟรี ตอน ก่อน หลัง
    สำหรับ เหมือน เหมือนกัน ทั้งหมด บางที อาจจะ น่าจะ ประมาณ แค่ ที่สุด กว่า สุดยอด เยี่ยม ว้าว อ๋อ อืม เอ่อ ฮ่าๆ ตกลง
    เป็น คือ มี ไม่มี อย่า ลอง เริ่ม จบ เสร็จ พร้อม ไหว ง่าย ยาก ถูก ผิด ตรง สนใจ คิดถึง เจอกัน ขอบใจ ทักทาย`,
  en: `the you i to a and it is that what of in me my for this are do have be not we just so can on your like with no
    yes yeah ok okay hi hello hey thanks thank sorry please good great nice cool lol haha omg wow what's how why where when who
    know think want need love see go come get got going here there now today tomorrow tonight later again too very really
    all some more much many one two time day night morning world friend friends people everyone someone name avatar game
    play playing music song mic voice hear listen talk speak say said tell ask help wait sure maybe probably right wrong
    sounds fun funny cute pretty beautiful awesome amazing bad sad happy tired sleepy hungry bye goodnight welcome nice
    meet you're i'm it's don't can't didn't won't isn't that's there's let's gonna wanna don't was were will would could
    should did does about from back up down out over into just only also still even never always sometimes thing things
    something anything nothing everything way well better best fine new old big little long first last next same other
    english thai japanese korean language understand speaking where's join invite add room instance public private home
    brb afk gtg idk btw np ty tysm gg hug hugs dance sit sleep eat drink`,
  ja: `です ます の は が を に で と も ね よ か こんにちは こんばんは おはよう ありがとう ごめんなさい すみません はい いいえ
    うん ううん わたし ぼく おれ あなた きみ みんな ともだち なに なん どこ いつ だれ どう どうして これ それ あれ ここ そこ
    いま きょう あした きのう こんや ちょっと たくさん すこし とても すごい かわいい きれい かっこいい おもしろい たのしい
    うれしい かなしい さびしい ねむい つかれた おなか いく くる する みる きく はなす いう わかる わからない しる おもう
    すき だいすき きらい ほしい たべる のむ ねる あそぶ まつ てつだう よろしく おねがいします おやすみ またね じゃあね
    ただいま おかえり おつかれさま いらっしゃい なまえ にほんご えいご せかい へや ほんとう ほんとに だいじょうぶ
    そうです そうだね なるほど いいね いい わるい ちがう もう まだ また いっしょに ここに あそこ だから でも そして
    けど から まで なんで ちょっとまって わかった わかりました はじめまして うたう おどる`,
  ko: `안녕 안녕하세요 감사합니다 고마워 미안해 죄송합니다 네 아니요 응 아니 나 저 너 우리 친구 뭐 어디 언제 누구 어떻게 왜
    이거 그거 저거 여기 거기 지금 오늘 내일 어제 조금 많이 정말 진짜 너무 아주 좋아 좋아요 싫어 사랑해 귀여워 예뻐 멋있어
    재밌어 행복해 슬퍼 졸려 피곤해 배고파 가자 와 해 봐 들어 말해 알아 몰라 생각해 먹어 자 놀자 기다려 도와줘 잘자 또봐
    반가워 반갑습니다 이름 나이 한국어 영어 일본어 태국어 게임 노래 음악 마이크 소리 방 월드 아바타 시간 밤 아침 저녁 초대
    괜찮아 괜찮아요 그래 그래요 맞아 알겠어 알겠습니다 대박 그렇구나 같이 다시 그리고 그런데 하지만 근데 있어 없어 할래
    갈래 어서와 수고했어 잘했어 화이팅 축하해 미안 고마워요 주세요 있어요 없어요 해요 가요 와요 몰라요 알아요 좋은 나쁜`,
  ru: `я ты он она мы вы они это что как где когда кто почему да нет не и в на с по к у о за из но а или привет здравствуй
    здравствуйте спасибо пожалуйста извини извините хорошо плохо нормально отлично круто классно супер ладно окей конечно
    может можно нельзя надо хочу хочешь знаю знаешь думаю понимаю понял поняла говорю говоришь сейчас сегодня завтра вчера
    потом уже ещё очень тоже только всё все мне тебя тебе меня мой моя твой твоя друг друзья подруга люди мир игра играть
    музыка песня микрофон голос слышу слышишь давай пойдём иди иду пока спокойной ночи доброе утро добрый вечер рад рада
    приятно познакомиться как дела меня зовут русский английский язык комната аватар время минуту ждать подожди помоги
    смешно мило красиво грустно устал устала спать есть пить люблю нравится вообще наверное правда серьёзно блин ого`,
  vi: `tôi bạn mình anh em chị không có được là của và với cho này đó gì sao nào đâu ai khi bao nhiêu thế vậy rồi đi đến
    về ở làm ăn uống ngủ chơi nói nghe xem biết hiểu thích yêu muốn cần phải giúp đợi chờ thấy cảm ơn xin chào lỗi vui
    buồn mệt đói đẹp dễ thương hay giỏi tốt quá lắm rất nữa cũng đã đang sẽ chưa hôm nay mai qua tối sáng giờ phút bây
    người bạn bè mọi game nhạc bài hát mic tiếng phòng thế giới tên tuổi Việt Anh Nhật Hàn Thái nhé nha nhỉ ạ à ừ ok vâng
    thật luôn mới cũ lớn nhỏ nhanh chậm xa gần nhà trường học việc cơm nước tiền mua miễn phí trước sau tạm biệt ngủ ngon`,
  zh: `nǐ wǒ tā wǒmen nǐmen tāmen de shì bù méiyǒu yǒu hǎo nǐhǎo xièxie duìbuqǐ méiguānxi zàijiàn qǐng shénme zěnme
    wèishénme nǎlǐ shénme shíhou shéi zhège nàge zhèlǐ nàlǐ xiànzài jīntiān míngtiān zuótiān wǎnshang zǎoshang hěn tài
    fēicháng zhēnde kěyǐ xiǎng yào zhīdào juéde xǐhuan ài kàn tīng shuō wán chī hē shuìjiào zǒu lái qù bāngmáng děng
    péngyou dàjiā rén yóuxì yīnyuè gē màikèfēng shēngyīn fángjiān shìjiè míngzi Zhōngwén Yīngwén Rìyǔ Hányǔ Tàiyǔ
    kāixīn gāoxìng lèi è kě'ài piàoliang lìhai hǎowán yǒuqù hǎode duì cuò yěxǔ yīqǐ zàilái wǎn'ān huānyíng hǎojiǔ`,
};
// More words, less common than the ones above (listed after them; a word already above keeps its place)
const KBW_MORE = {
  th: `ครับผม ค่ะคุณ นะคะ นะครับ จ้ะ คับ ป่ะ ปะ เปล่า มั๊ย ไหมคะ ไหมครับ หรือเปล่า หรือยัง ยังไม่ ไม่เคย ไม่ค่อย ไม่ต้อง ไม่อยาก
    ไม่ชอบ ไม่ว่าง ว่าง ว่างไหม ยุ่ง ด่วน เดี๋ยวมา เดี๋ยวก่อน รอแป๊บ แป๊บนึง สักครู่ เร็วๆ ช้าๆ ค่อยๆ ทีละ ทีหลัง เดี๋ยวนะ ตามมา
    ตามสบาย สบาย สบายดี สบายดีไหม เป็นไง เป็นยังไง เป็นอะไร ทำอะไร ทำอะไรอยู่ อยู่ไหน ไปไหน มาจากไหน กี่โมง กี่ปี กี่คน
    ทำไมล่ะ อย่างนั้น อย่างนี้ แบบนี้ แบบนั้น ยังงี้ งั้น งี้ นั่นแหละ นี่แหละ เนี่ย เลยนะ ด้วยนะ ก่อนนะ แล้วนะ แล้วกัน กันเถอะ
    ขอโทษนะ ขอบคุณนะ ขอบคุณมาก ขอบคุณครับ ขอบคุณค่ะ ไม่เป็นไรนะ ยินดี ยินดีด้วย ดีใจด้วย เสียใจด้วย ขอให้โชคดี โชคดี
    สุขสันต์วันเกิด วันเกิด ปีใหม่ สวัสดีปีใหม่ คริสต์มาส ฮาโลวีน สงกรานต์ ลอยกระทง เทศกาล วันหยุด เสาร์ อาทิตย์ จันทร์
    อังคาร พุธ พฤหัส ศุกร์ เดือน ปี สัปดาห์ อาทิตย์หน้า เดือนหน้า ปีหน้า เมื่อกี้ เมื่อคืน เมื่อเช้า ตอนเช้า ตอนเย็น ตอนดึก
    เที่ยง เที่ยงคืน ตี บ่าย ทุ่ม โมง เดี๋ยวนี้เลย ตลอด ตลอดเวลา บ่อย บ่อยๆ บางครั้ง นานๆ นาน ไม่นาน แป๊บเดียว ทุกวัน
    ทุกคืน คนเดียว สองคน หลายคน คนไทย คนญี่ปุ่น ต่างชาติ ผู้ชาย ผู้หญิง เด็ก ผู้ใหญ่ ครู นักเรียน หมอ พ่อ แม่ ลูก ครอบครัว
    ญาติ แมว หมา สัตว์ น่ารักมาก น่ารักจัง สวยมาก หล่อมาก เก่งมาก เจ๋ง ปัง เริ่ด แจ่ม ชิล ชิลๆ ฟิน คิวท์ โหด เทพ อลังการ
    งง งงมาก สงสัย แปลก ปกติ ธรรมดา พิเศษ สำคัญ จำเป็น ง่ายมาก ยากมาก อันตราย ปลอดภัย ระวัง ระวังด้วย ใจเย็น ใจเย็นๆ
    ใจดี ขี้เกียจ ขี้อาย อาย เขิน เขินจัง ตื่นเต้น ประหม่า เครียด สบายใจ เบื่อ เบื่อมาก หงุดหงิด รำคาญ ร้องไห้ หัวเราะ ยิ้ม
    กอด หอม จุ๊บ จับมือ โบกมือ ไหว้ นั่งลง ลุก นอนหลับ ตื่น ตื่นแล้ว ง่วงนอน หลับ ฝัน ฝันร้าย อาบน้ำ แต่งตัว เปลี่ยนชุด
    เปลี่ยนอวาตาร์ อวาตาร์ใหม่ ชุดใหม่ ทรงผม ผม หน้า ตา หู ปาก มือ เท้า หาง หูแมว ปีก สี แดง เขียว น้ำเงิน ฟ้า เหลือง ชมพู
    ม่วง ส้ม ดำ ขาว เทา น้ำตาล ทอง เงิน มืด สว่าง ไฟ เปิดไฟ ปิดไฟ กระจก สระ ทะเล ภูเขา ป่า เมือง ร้าน คาเฟ่ บาร์ คลับ
    ปาร์ตี้ คอนเสิร์ต งานเลี้ยง หนัง ดูหนัง การ์ตูน อนิเมะ มังงะ ซีรีส์ ยูทูบ สตรีม ไลฟ์ ถ่ายรูป กล้อง วิดีโอ อัด แคป ภาพหน้าจอ
    ดิสคอร์ด ทวิตเตอร์ ไลน์ เฟส ไอจี ติ๊กต็อก แอป มือถือ คอม แว่น จอย คอนโทรลเลอร์ แบต แบตหมด ชาร์จ ชาร์จแบต สาย ไร้สาย
    บลูทูธ ไวไฟ อินเทอร์เน็ต เน็ตหลุด หลุดบ่อย ค้าง กระตุก แลคมาก เฟรม เครื่อง แรง สเปค อัปเดต ติดตั้ง ดาวน์โหลด อัปโหลด
    โหลด รีสตาร์ท รีเซ็ต ตั้งค่า เมนู ปุ่ม กด จิ้ม ลาก วาง เลือก ลบ แก้ บันทึก เซฟ ล็อก ปลดล็อก ซ่อน แสดง ปิดเสียง เปิดเสียง
    เสียงดัง เสียงเบา ไม่ได้ยิน ได้ยิน ได้ยินไหม ได้ยินไม่ชัด ไมค์ดัง ไมค์เบา ไมค์ไม่ติด เปิดไมค์ ปิดไมค์ คุยด้วย คุยกัน คุยเล่น
    พูดช้าๆ พูดอีกที อีกที อีกครั้ง ซ้ำ แปล แปลว่า หมายความว่า หมายถึง ความหมาย ภาษาญี่ปุ่น ภาษาเกาหลี ภาษาจีน สอน ฝึก
    พูดเก่ง เก่งภาษา นิดหน่อยเอง ได้นิดหน่อย พอได้ ไม่เก่ง เขียน อ่าน จำ ลืม จำได้ จำไม่ได้ ลืมไปแล้ว นึกออก นึกไม่ออก
    เพื่อนใหม่ เพื่อนสนิท เพื่อนรัก แอดเพื่อน รับแอด ส่งคำขอ คำขอเป็นเพื่อน ตอบรับ ปฏิเสธ บล็อก ปิดกั้น รายงาน แบน เตะ
    เจ้าของห้อง ห้องส่วนตัว ห้องสาธารณะ อินสแตนซ์ ไปห้อง ย้ายห้อง ห้องใหม่ เข้าห้อง ออกห้อง ตามไป ชวน ชวนไป ไปด้วย มาด้วย
    มาเลย ไปเลย ไปก่อน มาก่อน กลับก่อน กลับบ้าน ออฟก่อน ไปนอน นอนก่อน ไปกินข้าว กินข้าวยัง กินข้าวหรือยัง อิ่ม อิ่มแล้ว
    อร่อย อร่อยมาก หวาน เผ็ด เค็ม เปรี้ยว ขม ร้อนมาก หนาวมาก ฝนตก แดด อากาศ หิมะ ลม เหนื่อยมาก ปวดหัว ป่วย ไม่สบาย หาย
    หายแล้ว หายไป หายไปไหน คิดถึงนะ รักนะ ชอบนะ ชอบมาก รักมาก แฟนเก่า คนรัก โสด มีแฟน จีบ เดท เพื่อนเล่น เล่นด้วย
    เล่นเกม เกมนี้ เกมไหน ชนะ แพ้ เสมอ คะแนน แข่ง ทีม ฝั่ง เริ่มเลย พร้อมไหม พร้อมแล้ว เสร็จแล้ว จบแล้ว อีกรอบ รอบนี้
    รอบหน้า ตาเรา ตาเธอ ยิง หนี วิ่งหนี ตาย รอด ช่วยหน่อย ตรงไหน ทางนี้ ทางนั้น ซ้าย ขวา ข้างหน้า ข้างหลัง ข้างบน ข้างล่าง
    ข้างใน ข้างนอก ข้างๆ ตรงนั้น ตรงโน้น แถวนี้ ใกล้ๆ ไกลมาก ไม่ไกล เกือบแล้ว ถึงแล้ว ยังไม่ถึง กำลังไป กำลังมา กำลังทำ
    เป็นห่วง ห่วง ดูแล ดูแลตัวเองด้วย พักผ่อน พักก่อน เบรก ทำงานอยู่ เรียนอยู่ ติดธุระ ธุระ นัด นัดกัน ว่างเมื่อไหร่ พรุ่งนี้นะ
    คืนนี้นะ เจอกันใหม่ เจอกันพรุ่งนี้ แล้วเจอกัน บ๊ายบาย ลาก่อน ขอตัวก่อน ไปละ มาละ ฝันดีนะ นอนหลับฝันดี`,
  en: `hope hoping guess mean means meant feel feeling felt look looking looks seem seems sure thing actually literally
    honestly basically definitely totally kinda sorta pretty quite already almost enough until while since though although
    because cause anyway anyways otherwise instead around near far between behind before after during inside outside
    together alone everyone's nobody somebody anybody everybody someone's whatever whenever wherever however whoever
    which whose yours mine ours theirs his her him them they their our us myself yourself itself himself herself
    i've you've we've they've i'd you'd he'd she'd we'd they'd i'll you'll he'll she'll we'll they'll he's she's what's
    who's how's where's when's why's here's doesn't wasn't weren't haven't hasn't hadn't wouldn't couldn't shouldn't
    ain't y'all lemme gotta kinda dunno nah nope yep yup yay yikes oops ouch hmm umm uh huh aww awww ohh oh ah
    hiya howdy sup yo heya welcome back wb gn gm gl hf ggs lmao rofl xd omw imo tbh irl idc ikr smh nvm afaik asap
    morning afternoon evening weekend weekday monday tuesday wednesday thursday friday saturday sunday week month year
    minute minutes hour hours second seconds moment soon early late yesterday ago today's birthday christmas halloween
    party event concert club bar cafe beach pool forest mountain city world's map mirror mirrors seat chair bed couch
    portal teleport spawn respawn instance owner group public friends+ invite-only request requested accept accepted
    decline block blocked mute muted unmute report kick ban vote crash crashed lag laggy ping fps frames headset
    controller controllers tracker trackers fbt full body tracking battery charging charged dead wireless cable wifi
    internet connection disconnected reconnect restart reload update updated download upload install settings menu
    button click select delete save copy paste send sent message messages text chat chatbox discord twitter youtube
    twitch stream streaming streamer video videos photo photos picture pictures camera screenshot record recording
    clip clips avatar avatars outfit clothes hair eyes ears tail wings face hand hands feet body height tall short
    color colors red blue green yellow pink purple orange black white gray brown gold silver dark light bright
    cute adorable gorgeous handsome sweet lovely kind nice friendly shy scared nervous excited bored boring
    confused weird strange crazy wild epic legendary insane sick dope fire based cringe sus valid wholesome
    hug cuddle pat headpat boop kiss wave smile laugh cry scream sing singing dancing dancer sleeping sleepy sleep
    wake awake tired exhausted sick hungry thirsty food water coffee tea pizza ramen sushi snack dinner lunch
    breakfast cook cooking eat eating drink drinking delicious yummy sweet spicy hot cold warm cool weather rain
    snow sun sunny cloudy windy home house room bedroom school work job working study studying homework class
    teacher student boss mom dad brother sister family kid kids baby cat cats dog dogs pet pets animal bunny fox
    wolf dragon game games gaming player players team win won lose lost draw score match round level boss quest
    ready start started finish finished done again another next last turn wait waiting hurry quick quickly slow
    slowly careful safe danger dangerous help helping thanks! appreciate grateful welcome glad happy sad angry mad
    upset lonely miss missed missing love loved loving like liked likes enjoy enjoyed fun funny hilarious joke
    joking kidding serious seriously understand understood confused learn learning teach teaching practice word
    words sentence speak speaking language languages translate translation spanish french german chinese russian
    vietnamese korean japanese thai english country countries where from live living born age old young years`,
  ja: `こんにちわ どうも どうぞ よろしくね よろしくおねがいします ありがとうございます どういたしまして ごめん ごめんね
    すいません しつれいします おじゃまします いってきます いってらっしゃい おはようございます こんばんわ おやすみなさい
    また あした またあした またあとで あとで さっき いつも ときどき たまに ずっと もうすぐ すぐ はやく ゆっくり
    いっぱい ぜんぶ みんなで ひとり ふたり なんにん なんじ なんさい いくら どれ どの どんな どっち どちら
    だいじょうぶ？ げんき おげんきですか げんきです つかれ ねむた おなかすいた のどかわいた たのしかった
    おもしろかった すごいね かわいいね きれいだね やさしい つよい よわい おおきい ちいさい ながい みじかい
    たかい ひくい あたらしい ふるい はやい おそい ちかい とおい あつい さむい あたたかい すずしい おいしい
    まずい あまい からい うまい へた じょうず とくい にがて いや いやだ だめ いいよ いいですよ ほんと まじ
    まじで やばい えらい さすが なるほどね そっか そうか そうなんだ そうですね そうそう ちがうよ うそ
    うそでしょ えっ えー あー うーん ふふ はは わーい やった おめでとう たんじょうび あけまして
    ことしも ともだちになろう ともだちになって フレンド ふれんど さそう よぶ くる？ いこう いこうよ
    いっしょ いっしょにいこう まって まってね ちょっとまってね すぐいく いまいく かえる かえります
    ねます ねるね おきた おきる たべた たべたい のみたい ねたい あそびたい はなしたい ききたい みたい
    しってる しらない おぼえてる わすれた わすれちゃった わかんない おしえて おしえてください なにしてる
    どこいく どこにいる どこから きた にほん たい かんこく ちゅうごく あめりか にほんじん たいじん
    にほんごはなせる にほんごすこし えいごはなせる ことば いみ どういういみ ゆっくりはなして もういちど
    きこえる きこえない こえ まいく おと うるさい しずか あかるい くらい へや ひろい せまい いえ がっこう
    しごと べんきょう しゅくだい やすみ にちようび どようび げつようび らいしゅう こんしゅう せんしゅう
    けさ ゆうがた よる あさ ひる ばん まいにち まいばん かわいすぎ かっこよすぎ すき？ だいすきだよ
    さびしかった あいたかった またあおうね またね〜 ばいばい おつかれ おつ`,
  ko: `안녕하세요 안녕히 주무세요 잘 자요 잘가 잘 가 또 봐요 다음에 봐 나중에 이따가 이따 봐 내일 봐 오랜만이야
    오랜만이에요 처음 뵙겠습니다 만나서 반가워요 반가워요 감사해요 고맙습니다 천만에요 아니에요 괜찮습니다
    미안해요 죄송해요 실례합니다 잠깐만 잠깐만요 기다려 줘 빨리 천천히 조심해 조심해요 어서 들어와 이리 와
    가요 갈게 갈게요 올게 올게요 먹었어 먹었어요 밥 먹었어 밥 먹자 배불러 맛있어 맛있다 맛없어 매워 달아
    추워 더워 따뜻해 시원해 비 눈 날씨 집 학교 회사 일 공부 숙제 시험 주말 월요일 화요일 수요일 목요일
    금요일 토요일 일요일 아침 점심 저녁 새벽 낮 밤에 오늘밤 매일 항상 가끔 자주 벌써 아직 이제 곧 금방
    방금 아까 나중 먼저 다음 마지막 처음 한번 두번 다시 한번 또 같이 혼자 둘이 셋이 모두 다 전부
    누구야 뭐해 뭐 해 뭐하고 있어 어디야 어디 가 어디서 왔어 몇 살 몇 시 얼마 얼마나 어느 어떤 무슨
    왜요 진짜? 정말? 그래? 그렇구나 그렇네 아 아하 오 와 헐 대박 미쳤다 최고 최고야 짱 짱이다 멋지다
    귀엽다 예쁘다 잘생겼다 웃기다 웃겨 재미있다 재미없어 지루해 심심해 졸려요 피곤해요 아파 아파요 슬프다
    외로워 무서워 걱정 걱정돼 괜찮아? 행복하다 기뻐 신나 설레 부끄러워 화나 짜증나 사랑 사랑해요 좋아해
    좋아해요 보고 싶어 보고싶어 그리워 친해지자 친구하자 친구 추가 친추해 초대해 초대할게 방 만들어 월드 가자
    따라와 따라갈게 여기로 저기로 오른쪽 왼쪽 앞 뒤 위 아래 안 밖 가까워 멀어 마이크 꺼 마이크 켜 소리 커
    소리 작아 안 들려 들려 들려요 다시 말해줘 천천히 말해줘 무슨 뜻이야 뜻 한국 일본 태국 중국 미국
    한국 사람 태국 사람 한국말 일본말 태국말 영어 잘해 조금 할 수 있어 못해 배우고 있어 가르쳐 줘 알려줘
    게임하자 이겼다 졌다 한판 더 준비됐어 시작 끝 끝났어 수고했어요 잘했어요 고생했어 생일 축하해
    메리 크리스마스 새해 복 많이 받으세요 사진 찍자 사진 영상 녹화 아바타 옷 머리 눈 귀 꼬리 날개 색`,
  ru: `приветик привет! здорово хай ку пока-пока увидимся до встречи до завтра спокойной доброй утро день вечер ночь
    сегодня вчера завтра послезавтра сейчас скоро потом позже раньше рано поздно давно недавно всегда никогда иногда
    часто редко опять снова ещё раз уже ещё нет пока что тогда вот там тут здесь туда сюда оттуда отсюда куда
    откуда зачем сколько какой какая какое какие чей чья который кого кому чем ком себя себе сам сама сами весь
    вся всё все каждый каждая любой другой другая другие такой такая такие этот эта эти тот та те наш наша наши
    ваш ваша ваши его её их мной тобой нами вами ними нас вас им ей ему ним ней друг подружка друзьями братан бро
    чел чувак ребята народ люди человек девушка парень мальчик девочка мама папа брат сестра семья кот кошка
    собака котик щенок дом домой квартира школа работа учёба универ урок домашка экзамен выходные понедельник
    вторник среда четверг пятница суббота воскресенье неделя месяц год час часа часов минута минуты секунда
    время утром днём вечером ночью играть играю играешь играем игры игру поиграем пойдём пошли идём иду иди
    приходи приду приходите заходи зайди жди жду подожди сейчас-сейчас бегу скоро буду минутку секунду
    есть ем ешь ела поел поела кушать пить пью пьёшь вкусно голодный голодна устал устала сплю спишь
    проснулся проснулась ложусь лёг легла хочу спать сонный болею болит заболел выздоравливай береги себя
    как ты как вы как дела? нормально норм хорошо плохо так себе отлично прекрасно замечательно круто
    класс клёво офигенно здорово жаль увы ура ого вау ничего себе серьёзно правда? реально конечно конечно-конечно
    наверное может быть вроде кажется точно абсолютно совсем вообще-то типа короче кстати например
    смешно ржу ахах хаха лол кек мило милый милая милота красивый красивая красиво симпатичный умный умная
    добрый добрая злой грустный грустная весёлый весело скучно страшно интересно странно круто-круто
    люблю тебя обнимаю обнять обнимашки целую скучаю скучал скучала рад тебя видеть рада тебя видеть
    добро пожаловать с днём рождения с новым годом поздравляю удачи спасибки спасибо большое пожалуйста-пожалуйста
    не за что извиняюсь простите прости ничего страшного всё хорошо не понимаю понимаешь понял? объясни
    повтори медленнее говори что значит переведи перевод слово слова язык русский английский японский
    корейский тайский китайский говоришь по-русски по-английски немного чуть-чуть плохо говорю учу
    слышно слышно? не слышно микрофон выключи включи громко тихо звук голосовой аватар аватарка одежда
    волосы глаза уши хвост крылья мир миры инстанс комната зайти выйти пригласи приглашение добавь в друзья
    заявка принять отклонить заблокировать кикнуть фото фотка скрин видео стрим запись лагает лаги
    вылетел вылетело перезайду перезагрузи обновление настройки кнопка меню батарея зарядка сел шлем
    контроллер трекеры фулбоди`,
  vi: `chào bạn chào anh chào em chào chị xin cảm ơn cám ơn nhiều lắm rất vui được gặp hẹn gặp lại tạm biệt bye bai
    ngủ ngon chúc mừng sinh nhật năm mới giáng sinh lễ tết khỏe không khỏe mạnh ổn bình thường tuyệt vời tuyệt quá
    hay quá đẹp quá dễ thương quá giỏi quá buồn cười vui vẻ hạnh phúc buồn bã cô đơn sợ lo lắng mệt mỏi buồn ngủ
    đói bụng khát nước no rồi ngon lắm ngon quá cay ngọt mặn chua nóng lạnh mát ấm mưa nắng gió trời thời tiết
    hôm qua ngày mai tuần tháng năm giờ phút giây sáng nay tối nay đêm nay trưa chiều tối khuya bây giờ lúc nãy
    lát nữa chút nữa sau này trước đây luôn luôn thường thỉnh thoảng hay là hoặc nhưng mà vì nên nếu thì để cho
    với lại còn nữa rồi xong chưa xong đang làm gì đi đâu ở đâu từ đâu tên gì bao nhiêu tuổi mấy giờ tại sao
    như thế nào thế nào sao vậy gì vậy cái gì ai vậy người nào chỗ nào khi nào lúc nào được không có không
    không có không biết không hiểu hiểu rồi biết rồi nhớ quên nhớ bạn yêu bạn thích bạn bạn bè bạn thân người yêu
    gia đình bố mẹ ba má anh trai chị gái em trai em gái con mèo chó nhà trường lớp học bài tập công việc đi làm
    nghỉ cuối tuần thứ hai thứ ba thứ tư thứ năm thứ sáu thứ bảy chủ nhật chơi game trò chơi thắng thua đội
    bắt đầu kết thúc lại nữa đợi chút chờ chút nhanh lên từ từ cẩn thận giúp mình giúp với theo mình đi theo
    lại đây qua đây bên này bên kia trái phải trên dưới trong ngoài gần xa phòng thế giới mời kết bạn
    lời mời chấp nhận từ chối chặn báo cáo tắt mic bật mic nghe không nghe được không nghe thấy nói chậm
    nói lại nghĩa là dịch tiếng Việt tiếng Anh tiếng Nhật tiếng Hàn tiếng Thái tiếng Trung một chút ít
    nhiều quá rất nhiều ảnh chụp ảnh video quay avatar quần áo tóc mắt tai đuôi cánh màu đỏ xanh vàng
    hồng tím trắng đen pin sạc mạng lag giật rớt mạng tải cài đặt cập nhật`,
  zh: `nǐhǎo nínhǎo dàjiāhǎo zǎoshanghǎo wǎnshanghǎo wǎn'ān xièxie xièxiènǐ bùkèqi duìbuqǐ bùhǎoyìsi méishì
    méiguānxi zàijiàn míngtiānjiàn yīhuìr jiàn huítóujiàn bàibài hǎode hǎo de kěyǐ bùkěyǐ xíng bùxíng duì búduì
    shì búshì yǒu méiyǒu zhīdào bùzhīdào míngbai bùmíngbai dǒng bùdǒng tīngbudǒng kàn bu dǒng zài ma ne ba a le
    zhè nà zhèr nàr nǎr zhèyàng nàyàng zěnmeyàng duōshǎo jǐ jǐdiǎn jǐsuì shénme shì wèishénme zěnme le
    xiànzài gāngcái mǎshàng děngyīxià shāoděng kuài kuàidiǎn mànmàn mànyīdiǎn zǎo wǎn zǎoshang zhōngwǔ xiàwǔ
    bàngwǎn yèlǐ jīnwǎn míngwǎn zuówǎn zhōumò xīngqī xīngqīyī xīngqīèr xīngqīsān xīngqīsì xīngqīwǔ xīngqīliù
    xīngqītiān yuè nián tiān xiǎoshí fēnzhōng měitiān yǒushíhou chángcháng zǒngshì yǐjīng hái háiméi gāng
    yīqǐ yīgèrén dàjiā wǒmen zánmen tāmen nǐmen biérén péngyoumen hǎopéngyou nánpéngyou nǚpéngyou jiārén
    bàba māma gēge jiějie dìdi mèimei māo gǒu jiā xuéxiào gōngzuò xuéxí zuòyè kǎoshì xiūxi shuìjiào qǐchuáng
    chīfàn hēshuǐ èle kěle lèile kùnle bìngle shūfu bùshūfu kāixīn shāngxīn nánguò jìmò hàipà dānxīn shēngqì
    hǎoxiào hǎokàn hǎotīng hǎochī shuài kù bàng tàibàngle lìhai niúbī yōuxiù kě'ài tài kě'ài le xǐhuannǐ
    wǒàinǐ xiǎngnǐ hěnxiǎng zhēnde ma zhēnde jiǎde dāngrán yídìng kěnéng dàgài hǎoxiàng suǒyǐ yīnwèi dànshì
    kěshì rúguǒ ránhòu háiyǒu huòzhě háishì érqiě zhǐshì yīdiǎn yīdiǎndiǎn hěnduō tàiduō shuōhuà jiǎng
    tīngdào tīngbudào shēngyīn màikèfēng guānmài kāimài dàshēng xiǎoshēng zàishuōyībiàn mànmanshuō
    shénme yìsi fānyì Zhōngguó Rìběn Hánguó Tàiguó Měiguó Zhōngguórén huì shuō yīdiǎnr xuézhōngwén jiāwǒ
    jiāhǎoyǒu yāoqǐng guòlái gēnwǒlái zhèbiān nàbiān zuǒ yòu shàng xià qiánmiàn hòumiàn lǐmiàn wàimiàn
    fángjiān shìjiè xūnǐxíngxiàng yīfu tóufa yǎnjing ěrduo wěiba chìbǎng yánsè hóngsè lánsè lǜsè huángsè
    fěnsè zǐsè báisè hēisè zhàopiàn pāizhào shìpín lùxiàng zhíbō yóuxì wán yóuxì yíng shū kāishǐ jiéshù
    zàilái yīcì shēngrì kuàilè shēngrìkuàilè xīnniánkuàilè shèngdànkuàilè gōngxǐ jiāyóu xīnkǔle diànchí
    chōngdiàn wǎngluò kǎ diàoxiàn shēngjí shèzhì`,
};
// Everyday sentences, one per line, words split by spaces (also for Thai and Japanese): which word usually comes after one
// or two others, for guessing the next word before you've learned your own
const KBW_PHRASES = {
  th: `สวัสดี ครับ
    สวัสดี ค่ะ
    ขอบคุณ มาก ครับ
    ขอบคุณ มาก ค่ะ
    ขอบคุณ นะ
    ไม่ เป็นไร ครับ
    ไม่ เป็นไร ค่ะ
    ยินดี ที่ได้รู้จัก ครับ
    ยินดี ที่ได้รู้จัก ค่ะ
    ไป กิน ข้าว กัน
    ไป กิน ข้าว ก่อน นะ
    กิน ข้าว หรือยัง
    กิน ข้าว ยัง
    ไป นอน ก่อน นะ
    ไป ก่อน นะ
    นอน ก่อน นะ
    ฝันดี นะ
    เจอ กัน พรุ่งนี้
    เจอ กัน ใหม่ นะ
    แล้ว เจอ กัน
    ไป ด้วย กัน ไหม
    ไป ไหน ดี
    ไป ห้อง ไหน
    อยู่ ไหน
    ทำ อะไร อยู่
    เป็น ยังไง บ้าง
    สบายดี ไหม
    สบายดี ครับ
    สบายดี ค่ะ
    ได้ยิน ไหม
    ได้ยิน ไม่ชัด
    ไมค์ ไม่ ติด
    เสียง เบา มาก
    เสียง ดัง มาก
    รอ แป๊บ นะ
    รอ ก่อน นะ
    เดี๋ยว มา นะ
    เดี๋ยว กลับ มา
    มา แล้ว
    ไป แล้ว นะ
    ชวน ไป ด้วย
    แอด เพื่อน กัน ไหม
    เป็น เพื่อน กัน นะ
    ขอ แอด เพื่อน ได้ไหม
    ชอบ มาก เลย
    น่ารัก มาก เลย
    สวย มาก เลย
    เก่ง มาก เลย
    ดีใจ ที่ได้ เจอ
    คิดถึง นะ
    รัก นะ
    ขอโทษ นะ
    ไม่ เข้าใจ
    พูด ช้าๆ ได้ไหม
    พูด อีกที ได้ไหม
    ช่วย หน่อย ได้ไหม
    ตาม มา ทางนี้
    ไป ทางนี้
    แบต ใกล้ หมด แล้ว
    เน็ต หลุด
    แลค มาก
    ง่วง แล้ว
    เหนื่อย มาก
    หิว ข้าว
    วันนี้ สนุก มาก
    สนุก มาก เลย
    ขอบคุณ ที่ ชวน นะ
    ขอบคุณ ที่ มา นะ
    อวาตาร์ น่ารัก มาก
    ใช้ อวาตาร์ อะไร`,
  en: `hi everyone
    hi there
    hi how are you
    hello everyone
    hello there
    hey everyone
    hey how are you
    ok thank you
    ok see you
    okay let's go
    yes please
    no thanks
    lol that's funny
    oh my god
    i like your avatar
    i like it
    i like you
    how are you
    how are you doing
    what are you doing
    where are you from
    where are you
    nice to meet you
    good to see you
    see you later
    see you tomorrow
    see you soon
    talk to you later
    i have to go
    i need to go
    i'm going to sleep
    i'm going to bed
    good night everyone
    good morning everyone
    thank you so much
    thank you for inviting me
    thanks for the invite
    no problem
    don't worry about it
    can you hear me
    i can't hear you
    my mic is muted
    let me check
    be right back
    give me a minute
    wait for me
    follow me
    come with me
    let's go to
    let's play a game
    want to be friends
    can i add you
    send me a friend request
    i sent you a friend request
    i like your avatar
    your avatar is so cute
    where did you get that avatar
    what time is it
    what does that mean
    i don't understand
    i don't know
    can you speak slower
    my english is not good
    i'm learning english
    i'm from thailand
    have a good night
    have a nice day
    i'm so tired
    i'm so sleepy
    my battery is low
    i'm lagging
    are you okay
    i'm okay
    i'm fine thank you
    that's so cool
    that was fun
    i had a lot of fun
    i love it
    i miss you
    happy birthday to you`,
  ja: `こんにちは よろしく おねがいします
    はじめまして よろしく おねがいします
    よろしく ね
    ありがとう ございます
    どういたしまして
    おやすみ なさい
    また ね
    また あした
    また あとで
    ちょっと まって
    ちょっと まって ね
    すぐ いく
    いま いく
    いっしょ に いこう
    どこ から きた
    どこ に いる
    なに してる
    げんき です か
    げんき です
    きこえる
    きこえ ない
    わかり ません
    わから ない
    もう いちど おねがいします
    ゆっくり はなして ください
    フレンド に なろう
    ともだち に なって
    アバター かわいい
    かわいい ね
    すごい ね
    たのしかった
    たのしい ね
    おつかれ さま
    おつかれ さま でした
    ねむい
    そろそろ ねる ね
    おなか すいた
    にほんご すこし
    えいご はなせる
    たい から きた`,
  ko: `안녕하세요 반갑습니다
    처음 뵙겠습니다
    만나서 반가워요
    감사합니다
    고마워 정말
    잘 자
    잘 자요
    내일 봐
    다음에 봐
    또 봐요
    잠깐만 기다려
    잠깐만 기다려 줘
    지금 갈게
    같이 가자
    어디 가
    어디서 왔어
    뭐 해
    뭐 하고 있어
    잘 지냈어
    잘 지냈어요
    괜찮아
    안 들려
    잘 들려
    다시 말해줘
    천천히 말해줘
    무슨 뜻이야
    친구 하자
    친구 추가 해도 돼
    아바타 귀엽다
    너무 귀여워
    진짜 재밌다
    오늘 재밌었어
    수고했어
    졸려
    이제 잘게
    배고파
    한국말 조금 할 수 있어
    태국 에서 왔어`,
  ru: `привет как дела
    как дела
    как у тебя дела
    всё хорошо
    всё хорошо спасибо
    спасибо большое
    приятно познакомиться
    рад тебя видеть
    до встречи
    до завтра
    увидимся завтра
    спокойной ночи
    доброе утро
    добрый вечер
    подожди минутку
    подожди меня
    иди за мной
    пошли вместе
    где ты
    откуда ты
    что ты делаешь
    я не понимаю
    я тебя не слышу
    ты меня слышишь
    говори медленнее пожалуйста
    повтори пожалуйста
    давай дружить
    добавь меня в друзья
    у тебя классный аватар
    очень мило
    это было весело
    я устал
    я устала
    я хочу спать
    мне пора
    я скоро буду
    сейчас вернусь
    я из таиланда`,
  vi: `xin chào bạn
    chào bạn
    cảm ơn bạn
    cảm ơn bạn nhiều
    không có gì
    rất vui được gặp bạn
    hẹn gặp lại
    hẹn gặp lại bạn
    chúc ngủ ngon
    ngủ ngon nhé
    đợi chút nhé
    đợi mình với
    đi theo mình
    đi cùng nhau
    bạn ở đâu
    bạn đến từ đâu
    bạn đang làm gì
    bạn có khỏe không
    mình khỏe
    mình không hiểu
    mình không nghe thấy
    bạn có nghe không
    nói chậm thôi
    nói lại được không
    kết bạn nhé
    kết bạn với mình nhé
    avatar dễ thương quá
    dễ thương quá
    vui quá
    hôm nay vui lắm
    mình mệt quá
    mình buồn ngủ
    mình đi ngủ đây
    mình phải đi rồi
    mình đến từ thái lan`,
  zh: `nǐhǎo hěn gāoxìng rènshi nǐ
    nǐ hǎo ma
    wǒ hěn hǎo
    xièxie nǐ
    bùkèqi
    méiguānxi
    hěn gāoxìng rènshi nǐ
    míngtiān jiàn
    xiàcì jiàn
    wǎn'ān
    děng yīxià
    děng wǒ yīxià
    gēn wǒ lái
    yīqǐ qù ba
    nǐ zài nǎr
    nǐ shì nǎlǐ rén
    nǐ zài gàn shénme
    wǒ tīngbudǒng
    wǒ tīngbudào
    nǐ tīngdào le ma
    mànmān shuō
    zài shuō yībiàn
    wǒmen jiā hǎoyǒu ba
    nǐ de xíngxiàng hěn kě'ài
    tài kě'ài le
    hǎo wán
    jīntiān hěn kāixīn
    wǒ lèile
    wǒ kùnle
    wǒ qù shuìjiào le
    wǒ yào zǒu le
    wǒ shì tàiguórén`,
};
// English verbs: each also gives its -s, -ing and past forms. "stop+" doubles the last letter (stopping, stopped);
// "make:made" or "take:took:taken" gives the irregular past (and past participle)
const KBW_EN_VERBS = `be:was:been have:had:had do:did:done say:said:said go:went:gone get:got:gotten make:made:made know:knew:known
  think:thought:thought take:took:taken see:saw:seen come:came:come want look use find:found:found give:gave:given tell:told:told
  work call try ask need feel:felt:felt become:became:become leave:left:left put+:put:put mean:meant:meant keep:kept:kept let+:let:let
  begin+:began:begun seem help talk turn start show:showed:shown hear:heard:heard play run+:ran:run move like live believe
  hold:held:held bring:brought:brought happen write:wrote:written provide sit+:sat:sat stand:stood:stood lose:lost:lost pay:paid:paid
  meet:met:met include continue set+:set:set learn change lead:led:led understand:understood:understood watch follow stop+ create
  speak:spoke:spoken read:read:read allow add spend:spent:spent grow:grew:grown open walk win+:won:won offer remember love consider
  appear buy:bought:bought wait serve die send:sent:sent expect build:built:built stay fall:fell:fallen cut+:cut:cut reach kill
  remain suggest raise pass sell:sold:sold require report decide pull return explain hope develop carry break:broke:broken receive
  agree support hit+:hit:hit produce eat:ate:eaten cover catch:caught:caught draw:drew:drawn choose:chose:chosen cause point listen
  realize place close involve increase finish wish teach:taught:taught enjoy forget+:forgot:forgotten miss check save sleep:slept:slept
  drink:drank:drunk dance sing:sang:sung swim+:swam:swum fly:flew:flown drive:drove:driven ride:rode:ridden wear:wore:worn
  wake:woke:woken fight:fought:fought throw:threw:thrown fix join kiss hug+ smile laugh cry shout scream jump climb dream
  imagine guess wonder worry hate prefer+ visit invite travel cook clean wash share prepare practice study type text message
  chat+ stream record upload download install update restart reset load crash lag+ mute unmute block report kick ban+ hide:hid:hidden
  shine:shone:shone fill drop+ shop+ hurry carry marry copy paste delete edit select click tap+ press scroll swipe zoom
  connect disconnect charge plug+ test thank apologize forgive:forgave:forgiven promise mind matter count trust lie:lay:lain
  rest relax breathe touch hold:held:held grab+ pick drag+ push shake:shook:shaken nod+ wave point look notice recognize
  answer reply explain describe translate repeat spell:spelled:spelled pronounce mention complain argue fight:fought:fought
  calm protect rescue save attack defend shoot:shot:shot aim score lose:lost:lost beat:beat:beaten cheat celebrate prepare
  plan+ organize host welcome greet introduce date+ marry kiss cuddle pat+ boop+ feed:fed:fed pet+ adopt name rename`;
const KBW_EN_WORDS = `person place thing things way ways part life world hand hands eye eyes head face home room water money story fact
  week month year years problem problems question questions answer answers point idea ideas reason reasons kind sort lot lots bit
  side end number numbers group groups case word words example kids family friend friends people man woman men women child
  children guy guys girl girls boy boys everyone everything nothing something anything someone anyone nobody somewhere anywhere
  nowhere everywhere really very much many more most less least few several some any every each other another same different
  new old good bad great best better worse worst little big small large long short high low right wrong true false real fake
  first second third next last early late easy hard simple possible impossible important sure clear certain free full empty
  open closed busy ready able alone together maybe probably perhaps actually exactly especially usually always never often
  sometimes already still yet ever just only even also too again soon now then today tonight tomorrow yesterday later
  without within during through across along against among toward towards upon onto into must might shall cannot can't
  won't aren't isn't they're we're you're i'm it's that's there's let's here's what's who's don't didn't doesn't
  wouldn't couldn't shouldn't haven't hasn't wasn't weren't i'll i'd i've you'll you've we'll`;
// Every form of the verbs above, base form first
function kbwEnForms() {
  const out = [];
  for (const v of KBW_EN_VERBS.split(/\s+/).filter(Boolean)) {
    const [head, past, pp] = v.split(":"), dbl = head.endsWith("+"), b = head.replace("+", "");
    const cy = /[^aeiou]y$/.test(b), stem = dbl ? b + b.at(-1) : b;
    const ing = /ie$/.test(b) ? b.slice(0, -2) + "ying" : /[^aeiouy]e$|ue$/.test(b) && b !== "be" ? b.slice(0, -1) + "ing" : stem + "ing";
    const third = { be: "is", have: "has", do: "does", go: "goes" }[b] || (/(s|x|z|ch|sh|o)$/.test(b) ? b + "es" : cy ? b.slice(0, -1) + "ies" : b + "s");
    const ed = past || (/e$/.test(b) ? b + "d" : cy ? b.slice(0, -1) + "ied" : stem + "ed");
    out.push(b, ing, third, ed);
    if (pp && pp !== ed) out.push(pp);
    if (b === "be") out.push("am", "are", "were", "being");
  }
  return out.join(" ");
}
const KBW_MAX = 5;                                    // Suggestions shown at once
const KBW_NOSPACE = { th: "th", ja: "ja", jk: "ja" };  // Languages written without spaces between words -> the word breaker's locale
const KBW_SCRIPT = { th: /\p{Script=Thai}/u, ja: /[\p{Script=Hiragana}\p{Script=Han}ー]/u, jk: /[\p{Script=Katakana}ー]/u, ko: /\p{Script=Hangul}/u,
  ru: /\p{Script=Cyrillic}/u, en: /[a-z]/i, vi: /\p{Script=Latin}/u, zh: /\p{Script=Latin}/u };
const KBW = { learned: { w: {}, p: {} }, lists: {}, grams: {} };  // learned: w word -> [times, last used (s)], p "a\tb" or "a\tb\tc" -> [times, last used]
const kbwKata = s => s.replace(/[ぁ-ゖ]/g, ch => String.fromCharCode(ch.charCodeAt(0) + 0x60));
// What two words are compared on: case and (Vietnamese / Pinyin) tone marks don't matter, Korean is compared letter by
// letter so a syllable still being typed (안녀) matches (안녕), and a lone consonant (안ㄴ) counts as the start of one
const KBW_JAMO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
function kbwKey(lang, s) {
  if (lang === "ko") s = s.replace(/[ㄱ-ㅎ]/g, ch => { const i = KBW_JAMO.indexOf(ch); return i < 0 ? ch : String.fromCharCode(0x1100 + i); });
  s = s.normalize("NFD").toLowerCase().replace(/['’]/g, "");
  return lang === "vi" || lang === "zh" ? s.replace(/\p{M}/gu, "").replace(/đ/g, "d") : s;
}
function kbwList(lang) {  // The built-in words: word -> rank (0 = most used)
  if (!KBW.lists[lang]) {
    const L = lang === "jk" ? "ja" : lang, src = `${KBW_BASE[L] || ""} ${KBW_MORE[L] || ""} ${KBW_PHRASES[L] || ""} ${L === "en" ? kbwEnForms() + " " + KBW_EN_WORDS : ""}`, list = new Map();
    for (let w of (lang === "jk" ? kbwKata(src) : src).split(/\s+/)) {
      w = w.replace(/[!?！？〜+]+$/u, "");
      if (w && !list.has(w)) list.set(w, list.size);
    }
    KBW.lists[lang] = list;
  }
  return KBW.lists[lang];
}
// The built-in sentences as "after these words, this one": key (one word, or two split by a tab) -> Map(next word -> times)
function kbwGrams(lang) {
  if (!KBW.grams[lang]) {
    const L = lang === "jk" ? "ja" : lang, g = new Map(), src = KBW_PHRASES[L] || "";
    const put = (k, w) => { const m = g.get(k) || g.set(k, new Map()).get(k); m.set(w, (m.get(w) || 0) + 1); };
    for (const line of (lang === "jk" ? kbwKata(src) : src).split("\n")) {
      const ws = line.trim().split(/\s+/).filter(Boolean), ks = ws.map(w => kbwKey(lang, w));
      ws.forEach((w, i) => { if (i) put(ks[i - 1], w); if (i > 1) put(ks[i - 2] + "\t" + ks[i - 1], w); });
    }
    KBW.grams[lang] = g;
  }
  return KBW.grams[lang];
}
function kbwSet(data) {
  KBW.learned = { w: data?.w && typeof data.w === "object" ? data.w : {}, p: data?.p && typeof data.p === "object" ? data.p : {} };
}
// Candidates for this language, scored: words you've sent count most (and more if recently), then how common the word is
function kbwPool(lang) {
  const base = kbwList(lang), now = Date.now() / 1000, scr = KBW_SCRIPT[lang], out = new Map();
  base.forEach((rank, w) => out.set(w, 2 * (1 - rank / (base.size + 1))));
  for (const [w, [n, at]] of Object.entries(KBW.learned.w)) {
    if (scr && !scr.test(w)) continue;
    out.set(w, (out.get(w) || 0) + 3 * n + (now - at < 7 * 86400 ? 2 : 0));
  }
  return out;
}
const kbwCap = (w, like) => /^\p{Lu}/u.test(like) && /^\p{Ll}/u.test(w) ? w[0].toUpperCase() + w.slice(1) : w;
// Suggestions for the text before the cursor: [{w: word to put in, del: text before the cursor it replaces, sp: add a space}]
function kbSuggest(before, lang) {
  if (!KBW_SCRIPT[lang]) return [];  // Emoji
  const pool = kbwPool(lang), out = [], seen = new Set();
  const add = (w, del, sp) => { if (out.length < KBW_MAX && !seen.has(w)) { seen.add(w); out.push({ w, del, sp }); } };
  const ranked = list => list.sort((a, b) => pool.get(b) - pool.get(a) || a.length - b.length);
  // Right after a space there's always something: what usually comes next, then the words you use most / the most common ones
  const fill = (sp, prev) => { if (out.length < KBW_MAX) ranked([...pool.keys()].filter(w => w !== prev && [...w].length > 1)).slice(0, KBW_MAX).forEach(w => add(w, "", sp)); };
  // What usually comes after the last one or two words (ctx): what you've sent after those two words counts most, then after
  // the last word; the built-in sentences count less than what you've sent
  const next = ctx => {
    const b = ctx.at(-1), a = ctx.length > 1 ? ctx.at(-2) : null;
    if (!b) return [];
    const scr = KBW_SCRIPT[lang], now = Date.now() / 1000, sc = new Map(), g = kbwGrams(lang);
    const put = (w, v) => { if (!scr || scr.test(w)) sc.set(w, (sc.get(w) || 0) + v); };
    const p1 = b + "\t", p2 = a == null ? null : a + "\t" + b + "\t";
    for (const [k, [n, at]] of Object.entries(KBW.learned.p)) {
      const rec = now - at < 7 * 86400;
      if (p2 && k.startsWith(p2) && !k.includes("\t", p2.length)) put(k.slice(p2.length), 8 * n + (rec ? 3 : 0));
      else if (k.startsWith(p1) && !k.includes("\t", p1.length)) put(k.slice(p1.length), 3 * n + (rec ? 1 : 0));
    }
    const kb = kbwKey(lang, b);
    if (a != null) g.get(kbwKey(lang, a) + "\t" + kb)?.forEach((n, w) => put(w, 4 + n));
    g.get(kb)?.forEach((n, w) => put(w, 1 + n / 2));
    return [...sc].sort((x, y) => y[1] - x[1]).map(([w]) => w);
  };
  const ctxOf = text => kbwWords(text.split(/[.!?。！？\n]/u).pop(), lang).slice(-2);
  if (KBW_NOSPACE[lang]) {
    const run = before.match(/[^\s\p{P}\p{S}\p{N}]*$/u)[0], chars = [...run];
    // Ends of the text that are the start of a word, longest first (a phrase, then the word inside it: "ไปกินข้" -> ไปกินข้าว,
    // ข้าว, ข้อความ). An end only counts where a word could start: the start of the text, or right after a known word (so
    // "สวั" doesn't offer words starting with "วั")
    const after = i => { for (let k = 1; k <= Math.min(i, 12); k++) if (pool.has(chars.slice(i - k, i).join(""))) return true; return !i; };
    // Words that usually come next after what's before that end are offered first
    const comp = [];
    let tail = "";
    for (let i = Math.max(0, chars.length - 16); i < chars.length && comp.length < KBW_MAX; i++) {
      if (/^\p{M}$/u.test(chars[i]) || !after(i)) continue;  // A vowel or tone mark doesn't start a word
      const s = chars.slice(i).join(""), hits = [...pool.keys()].filter(w => w.startsWith(s) && w !== s);
      if (!hits.length && !pool.has(s)) continue;
      tail ||= s;
      const likely = hits.length ? next(ctxOf(before.slice(0, before.length - s.length))).filter(w => w.startsWith(s) && w !== s) : [];
      [...likely.slice(0, 2), ...ranked(hits).slice(0, 3)].forEach(w => comp.push([w, s]));
    }
    // After a whole word (or a space): what usually comes next; up to 3 of those go before longer words that start the same
    const nx = run && !pool.has(tail) ? [] : next(ctxOf(before));
    const first = pool.has(tail) || !run ? nx.slice(0, 3) : [];
    first.forEach(w => add(w, "", false));
    comp.forEach(([w, s]) => add(w, s, false));
    nx.forEach(w => add(w, "", false));
    if (!run && /\S[^\S\n]+$/u.test(before)) fill(false, ctxOf(before).at(-1));
    return out;
  }
  const tok = before.match(/[\p{L}\p{M}'’]*$/u)[0];
  if (tok) {
    const k = kbwKey(lang, tok), starts = w => w !== tok && kbwKey(lang, w).startsWith(k);
    const likely = next(ctxOf(before.slice(0, before.length - tok.length))).filter(starts).slice(0, 3);  // Fits the sentence so far
    [...likely, ...ranked([...pool.keys()].filter(starts))].forEach(w => add(kbwCap(w, tok), tok, true));
    return out;
  }
  if (/\S[^\S\n]+$/u.test(before)) {  // After a space: what usually comes next
    const ctx = ctxOf(before);
    next(ctx).forEach(w => add(w, "", true));
    fill(true, ctx.at(-1));
  }
  return out;
}
// Learning: a word is kept lower case unless it has capitals inside (VRChat, iPhone)
const kbwNorm = w => /^.\P{Lu}*$/u.test(w) ? w.toLowerCase() : w;
function kbwWords(text, lang) {
  const thai = /\p{Script=Thai}/u.test(text), jp = /[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(text);
  const loc = thai ? "th" : jp ? "ja" : KBW_NOSPACE[lang] || "en";
  let segs;
  try { segs = [...new Intl.Segmenter(loc, { granularity: "word" }).segment(text)].filter(s => s.isWordLike).map(s => s.segment); }
  catch { segs = text.split(/[^\p{L}\p{M}'’]+/u); }
  return segs.filter(w => w && !/\p{N}/u.test(w) && [...w].length <= 24).map(kbwNorm);
}
// A message was sent: what to learn from it ({w: [words], p: [[word, next word], [word, word, next word]]}); counted in here straight away too
function kbLearn(text, lang) {
  if (/https?:|www\./i.test(text)) text = text.replace(/\S*(https?:|www\.)\S*/gi, " ");
  const words = kbwWords(text, lang).filter(w => [...w].length >= 2 || /\p{Script=Han}/u.test(w)), now = Math.floor(Date.now() / 1000);
  const pairs = [...words.slice(1).map((w, i) => [words[i], w]), ...words.slice(2).map((w, i) => [words[i], words[i + 1], w])];
  for (const w of words) { const e = KBW.learned.w[w] || [0, 0]; KBW.learned.w[w] = [e[0] + 1, now]; }
  for (const x of pairs) { const k = x.join("\t"), e = KBW.learned.p[k] || [0, 0]; KBW.learned.p[k] = [e[0] + 1, now]; }
  return { w: words, p: pairs };
}
