// HSK 2 (Lehrplan 2025/26), Einheiten 21 bis 33. Format wie in units.ts.
export const RAW_UNITS_2 = [
  {
    title: 'Menschen beschreiben',
    goal: 'Du stellst deine Familie vor und beschreibst, wie jemand aussieht.',
    words: `
爷爷|ye2 ye5|Großvater (väterlich)
奶奶|nai3 nai5|Großmutter (väterlich)
丈夫|zhang4 fu5|Ehemann
妻子|qi1 zi5|Ehefrau
小孩儿|xiao3 hair2|kleines Kind
男孩儿|nan2 hair2|Junge
女孩儿|nü3 hair2|Mädchen
姓|xing4|mit Nachnamen heißen; Nachname
名|ming2|Zählwort für Personen; Name
姓名|xing4 ming2|vollständiger Name
位|wei4|höfliches Zählwort für Personen
介绍|jie4 shao4|vorstellen
+一下|yi1 xia4|mal kurz (nach dem Verb)
高|gao1|hoch, groß (Körper)
个子|ge4 zi5|Körpergröße
长|chang2|lang
眼睛|yan3 jing5|Auge`,
    grammar: [
      {
        title: 'Zwei Themen in einem Satz',
        body: 'Chinesisch nennt erst die Person, dann das Merkmal: 他个子很高, wörtlich „er Körpergröße sehr hoch“. Ein „hat“ oder „ist“ brauchst du nicht.',
      },
      {
        title: 'Höflich mit 位 und 一下',
        body: '这位老师 klingt respektvoller als 这个老师. Ein 一下 nach dem Verb macht eine Bitte leichter: 介绍一下, kurz vorstellen.',
      },
    ],
    sentences: `
我 爷爷 个子 很 高。|Mein Großvater ist groß.
她 的 眼睛 很 大。|Sie hat große Augen.
那 个 男孩儿 是 谁？|Wer ist der Junge dort?
这 位 是 王 老师。|Das ist Lehrer Wang.
请问，您 姓 什么？|Darf ich nach Ihrem Nachnamen fragen?
请 写 你 的 姓名。|Bitte schreib deinen vollständigen Namen.
我 介绍 一下，这 是 我 妻子。|Darf ich vorstellen, das ist meine Frau.
她 丈夫 是 医生。|Ihr Mann ist Arzt.`,
    dialog: `
安娜|李明，这 位 是 谁？|Li Ming, wer ist das?
李明|我 介绍 一下，这 是 我 奶奶。|Darf ich vorstellen, das ist meine Großmutter.
安娜|奶奶，您 好！我 叫 安娜。|Guten Tag, Großmutter! Ich heiße Anna.
奶奶|你 好，你 好！这 个 女孩儿 真 高！|Hallo, hallo! Dieses Mädchen ist aber groß!
李明|她 是 德国 人，她 家人 个子 都 很 高。|Sie ist Deutsche, in ihrer Familie sind alle groß.
奶奶|你 的 眼睛 很 漂亮。来，吃 饺子！|Du hast schöne Augen. Komm, iss Teigtaschen!`,
  },
  {
    title: 'Farben und Vergleiche',
    goal: 'Du suchst Kleidung aus und vergleichst.',
    words: `
颜色|yan2 se4|Farbe
红色|hong2 se4|Rot
白色|bai2 se4|Weiß
黑色|hei1 se4|Schwarz
绿色|lü4 se4|Grün
裤子|ku4 zi5|Hose
条|tiao2|Zählwort für Langes (Hosen, Fische, Wege)
手表|shou3 biao3|Armbanduhr
包|bao1|Tasche; Paket
书包|shu1 bao1|Schultasche
花|hua1|Blume; ausgeben
比|bi3|verglichen mit, als
最|zui4|am meisten
这么|zhe4 me5|so (wie hier)
那么|na4 me5|so (wie dort); also dann`,
    grammar: [
      {
        title: 'Vergleichen mit 比',
        body: 'A 比 B plus Eigenschaft: 我比他高, ich bin größer als er. Zwischen 比 und Eigenschaft steht nie 很. Das Adjektiv selbst ändert sich nicht.',
      },
      { title: 'Der Superlativ', body: '最 steht vor Adjektiv oder Verb: 最贵, am teuersten. 我最喜欢红色, Rot mag ich am liebsten.' },
      { title: 'Farben als Beschreibung', body: 'Vor dem Nomen steht 的: 红色的包. Am Satzende auch: 这个包是红色的.' },
    ],
    sentences: `
你 喜欢 什么 颜色？|Welche Farbe magst du?
我 最 喜欢 红色。|Rot mag ich am liebsten.
这 条 裤子 太 长 了。|Diese Hose ist zu lang.
我 比 弟弟 高。|Ich bin größer als mein Bruder.
这 个 手表 怎么 这么 贵？|Warum ist diese Uhr so teuer?
那 个 黑色 的 包 是 谁 的？|Wem gehört die schwarze Tasche?
今天 比 昨天 冷。|Heute ist es kälter als gestern.
这些 花 真 漂亮！|Diese Blumen sind wirklich schön!
孩子 的 书包 是 绿色 的。|Die Schultasche des Kindes ist grün.`,
    dialog: `
安娜|你 觉得 这 条 裤子 怎么样？|Wie findest du diese Hose?
李明|白色 的 比 黑色 的 好看。|Die weiße ist schöner als die schwarze.
安娜|白色 的 贵 吗？|Ist die weiße teuer?
李明|白色 的 两 百 块，黑色 的 一 百 五 十 块。|Die weiße kostet 200 Yuan, die schwarze 150.
安娜|那么，我 买 黑色 的！|Also dann nehme ich die schwarze!`,
  },
  {
    title: 'Im Café und Restaurant',
    goal: 'Du bestellst, wählst aus und lädst jemanden ein.',
    words: `
咖啡|ka1 fei1|Kaffee
红茶|hong2 cha2|schwarzer Tee
绿茶|lü4 cha2|grüner Tee
奶茶|nai3 cha2|Milchtee
肉|rou4|Fleisch
鱼|yu2|Fisch
面|mian4|Nudeln; Mehl
饭馆|fan4 guan3|Restaurant
酒店|jiu3 dian4|Hotel
还是|hai2 shi5|oder (in Fragen)
不错|bu4 cuo4|nicht schlecht, gut
拿|na2|nehmen, holen
送|song4|schenken; bringen
跟|gen1|mit; folgen
一起|yi1 qi3|zusammen`,
    grammar: [
      {
        title: '还是 nur in Fragen',
        body: '你喝茶还是咖啡？ Tee oder Kaffee? In Aussagen passt dieses „oder“ nicht. Ein 吗 kommt nicht dazu.',
      },
      { title: 'Schwarz ist rot', body: 'Was wir schwarzen Tee nennen, heißt 红茶, „roter Tee“. Gemeint ist die Farbe des Aufgusses.' },
      { title: 'Zusammen etwas tun', body: '我跟朋友一起吃饭: erst mit wem, dann 一起, dann das Verb.' },
    ],
    sentences: `
你 喝 咖啡 还是 喝 茶？|Trinkst du Kaffee oder Tee?
这 个 饭馆 很 不错。|Dieses Restaurant ist ziemlich gut.
我 跟 朋友 一起 吃 饭。|Ich esse mit Freunden.
他 不 吃 肉，也 不 吃 鱼。|Er isst weder Fleisch noch Fisch.
我 想 送 她 一 本 书。|Ich möchte ihr ein Buch schenken.
请 给 我 拿 一 个 杯子。|Bring mir bitte eine Tasse.
绿茶 比 奶茶 便宜。|Grüner Tee ist billiger als Milchtee.
这 个 酒店 的 房间 很 大。|Die Zimmer dieses Hotels sind groß.`,
    dialog: `
A|你们 好！两 位 想 喝 什么？|Hallo! Was möchten Sie beide trinken?
安娜|我 要 咖啡。李明，你 喝 红茶 还是 绿茶？|Ich nehme Kaffee. Li Ming, schwarzen oder grünen Tee?
李明|我 喝 奶茶。这儿 的 鱼 怎么样？|Ich trinke Milchtee. Wie ist der Fisch hier?
A|我们 的 鱼 很 不错，大家 都 喜欢。|Unser Fisch ist sehr gut, alle mögen ihn.
安娜|好，我们 要 一 条 鱼，一起 吃。|Gut, wir nehmen einen Fisch und teilen ihn.`,
  },
  {
    title: 'Der Weg',
    goal: 'Du fragst nach dem Weg und verstehst die Antwort.',
    words: `
路|lu4|Straße, Weg
走|zou3|gehen, weggehen
走路|zou3 lu4|zu Fuß gehen
往|wang3|in Richtung
左|zuo3|links
左边|zuo3 bian5|linke Seite
右|you4|rechts
右边|you4 bian5|rechte Seite
前面|qian2 mian4|vorn
后面|hou4 mian5|hinten
里面|li3 mian4|drinnen
外面|wai4 mian4|draußen
上面|shang4 mian4|oben, auf
下面|xia4 mian4|unten, unter
旁边|pang2 bian1|neben, daneben`,
    grammar: [
      { title: 'Richtung mit 往', body: '往 plus Richtung steht vor dem Verb: 往左走, nach links gehen. 往前走 heißt geradeaus.' },
      { title: '面 und 边', body: '前面 und 前边 bedeuten dasselbe. Nur bei 旁边 gibt es keine Form mit 面.' },
    ],
    sentences: `
请问，去 医院 怎么 走？|Entschuldigung, wie komme ich zum Krankenhaus?
往 左 走。|Geh nach links.
前面 有 一 个 超市。|Dort vorn ist ein Supermarkt.
商店 在 饭馆 旁边。|Das Geschäft ist neben dem Restaurant.
学校 在 路 的 右边。|Die Schule ist auf der rechten Straßenseite.
包 里面 有 手机 和 钱。|In der Tasche sind Handy und Geld.
外面 很 冷。|Draußen ist es kalt.
我 走路 去 上班。|Ich gehe zu Fuß zur Arbeit.
手机 在 书 下面。|Das Handy liegt unter dem Buch.`,
    dialog: `
安娜|请问，北京 饭店 怎么 走？|Entschuldigung, wie komme ich zum Hotel Peking?
A|往 前 走，到 书店 往 右 走。|Geradeaus und an der Buchhandlung nach rechts.
安娜|饭店 在 路 的 左边 还是 右边？|Ist das Hotel links oder rechts der Straße?
A|左边，在 医院 旁边。|Links, neben dem Krankenhaus.
安娜|走路 要 多少 时间？|Wie lange dauert es zu Fuß?
A|十 分钟。|Zehn Minuten.`,
  },
  {
    title: 'Bahn, Bus und Flug',
    goal: 'Du planst eine Fahrt und sprichst über Entfernungen.',
    words: `
地铁|di4 tie3|U-Bahn
公交车|gong1 jiao1 che1|Bus
打车|da3 che1|ein Taxi nehmen
站|zhan4|Haltestelle; stehen
车站|che1 zhan4|Bahnhof, Haltestelle
机场|ji1 chang3|Flughafen
票|piao4|Fahrkarte, Eintrittskarte
机票|ji1 piao4|Flugticket
从|cong2|von, ab
离|li2|entfernt von
远|yuan3|weit
近|jin4|nah
快|kuai4|schnell
慢|man4|langsam
路上|lu4 shang5|unterwegs`,
    grammar: [
      { title: 'Von … bis mit 从 … 到', body: 'Das geht für Orte und Zeiten: 从北京到德国, 从八点到十点.' },
      {
        title: 'Entfernung mit 离',
        body: 'A 离 B 很远: 我家离公司很远, meine Wohnung ist weit von der Firma. Bei 远 und 近 steht 离, nicht 从.',
      },
    ],
    sentences: `
我 坐 地铁 去 上班。|Ich fahre mit der U-Bahn zur Arbeit.
从 这儿 到 车站 要 十 分钟。|Von hier zum Bahnhof dauert es zehn Minuten.
我 家 离 公司 很 近。|Meine Wohnung ist nah an der Firma.
机场 离 这儿 很 远。|Der Flughafen ist weit von hier.
地铁 比 公交车 快。|Die U-Bahn ist schneller als der Bus.
请 说 慢 一点儿。|Sprich bitte etwas langsamer.
我 想 买 去 北京 的 机票。|Ich möchte ein Flugticket nach Peking kaufen.
太 晚 了，我们 打车 吧！|Es ist zu spät, nehmen wir ein Taxi!
我 在 路上。|Ich bin unterwegs.`,
    dialog: `
李明|喂，安娜，你 到 哪儿 了？|Hallo, Anna, wo bist du gerade?
安娜|我 在 公交车 上，车 很 慢。|Ich bin im Bus, er ist langsam.
李明|电影 七 点 半！你 离 电影院 远 吗？|Der Film ist um halb acht! Bist du weit vom Kino?
安娜|不 远，还 有 三 站。|Nicht weit, noch drei Haltestellen.
李明|好，票 我 买 了，我 在 外面。你 快 来！|Gut, die Karten habe ich gekauft, ich bin draußen. Komm schnell!`,
  },
  {
    title: 'Haus und Dinge',
    goal: 'Du findest dich in einem Gebäude zurecht.',
    words: `
楼|lou2|Gebäude; Stockwerk
门|men2|Tür, Tor
门口|men2 kou3|Eingang
间|jian1|Zählwort für Zimmer
床|chuang2|Bett
洗|xi3|waschen
洗手间|xi3 shou3 jian1|Toilette
打开|da3 kai1|aufmachen, einschalten
商场|shang1 chang3|Einkaufszentrum
本子|ben3 zi5|Heft
笔|bi3|Stift
出|chu1|hinausgehen
进|jin4|eintreten
进来|jin4 lai2|hereinkommen
进去|jin4 qu4|hineingehen`,
    grammar: [
      {
        title: 'Stockwerke',
        body: '一楼 ist das Erdgeschoss, 二楼 also unser erster Stock. Beim Verabreden macht das genau eine Etage Unterschied.',
      },
      { title: '来 oder 去', body: '来 zeigt zum Sprecher hin, 去 von ihm weg. Wer drinnen ist, sagt 进来. Wer draußen steht, sagt 进去.' },
    ],
    sentences: `
请问，洗手间 在 哪儿？|Entschuldigung, wo ist die Toilette?
洗手间 在 二 楼。|Die Toilette ist im ersten Stock.
请 进！|Bitte herein!
请 打开 书。|Bitte schlagt das Buch auf.
他 在 学校 门口。|Er ist am Schuleingang.
我 想 买 笔 和 本子。|Ich möchte Stifte und Hefte kaufen.
商场 几 点 开 门？|Wann öffnet das Einkaufszentrum?
老师 进来 了。|Der Lehrer ist hereingekommen.
这 间 房间 的 床 很 大。|Das Bett in diesem Zimmer ist groß.
你们 进去 吧，我 在 门口。|Geht ihr rein, ich bin am Eingang.`,
    dialog: `
A|您 好，请 进！您 住 三 楼。|Guten Tag, kommen Sie herein! Sie wohnen im zweiten Stock.
安娜|谢谢。这 间 房间 有 洗手间 吗？|Danke. Hat das Zimmer ein Bad?
A|有，在 门 的 旁边。|Ja, neben der Tür.
安娜|门 打开 了，里面 有 人！|Die Tür ist offen, da ist jemand drin!
A|对不起，那 间 房间 是 您 的。这 间 是 我 的！|Entschuldigung, das Zimmer dort ist Ihres. Dieses ist meins!`,
  },
  {
    title: 'Kommen und gehen',
    goal: 'Du sagst genau, wohin sich jemand bewegt.',
    words: `
出来|chu1 lai2|herauskommen
出去|chu1 qu4|hinausgehen
上来|shang4 lai2|heraufkommen
上去|shang4 qu4|hinaufgehen
下来|xia4 lai5|herunterkommen
下去|xia4 qu4|hinuntergehen
回来|hui2 lai5|zurückkommen
回去|hui2 qu5|zurückgehen
过|guo4|überqueren; verbringen; nach dem Verb: schon einmal
过来|guo4 lai2|herüberkommen
过去|guo4 qu4|hinübergehen; früher
起来|qi3 lai5|aufstehen
出门|chu1 men2|aus dem Haus gehen
等|deng3|warten
一会儿|yi1 huir4|ein Weilchen`,
    grammar: [
      {
        title: 'Ein Baukasten für Bewegung',
        body: '上, 下, 进, 出, 回 und 过 verbinden sich mit 来 (zu mir) und 去 (weg von mir). Aus acht Teilen entstehen zwölf Verben.',
      },
      {
        title: 'Dauer nach dem Verb',
        body: 'Ein Zeitpunkt steht vor dem Verb, eine Dauer dahinter: 我八点来, ich komme um acht. 等一会儿, warte ein Weilchen.',
      },
    ],
    sentences: `
他 出去 了。|Er ist hinausgegangen.
你 什么 时候 回来？|Wann kommst du zurück?
请 等 一会儿。|Bitte warte ein Weilchen.
你 过来 看 一下！|Komm mal her und schau!
孩子 起来 了 吗？|Ist das Kind aufgestanden?
他 从 楼 上 下来 了。|Er ist von oben heruntergekommen.
奶奶 在 三 楼，我们 上去 吧！|Großmutter ist im zweiten Stock, gehen wir hinauf!
妈妈 早上 八 点 出门。|Mama geht morgens um acht aus dem Haus.
我 明天 回去。|Ich gehe morgen zurück.`,
    dialog: `
李明|安娜，我 在 你 家 楼 下，你 下来 吧！|Anna, ich bin unten vor deinem Haus, komm runter!
安娜|等 一会儿，我 在 找 我 的 手机。|Moment, ich suche mein Handy.
李明|你 现在 正在 给 我 打电话！|Du telefonierst doch gerade mit mir!
安娜|对 了！我 现在 下去！|Stimmt! Ich komme runter!`,
  },
  {
    title: 'Sport und Hobbys',
    goal: 'Du erzählst, was du gern machst und wie gut.',
    words: `
爱好|ai4 hao4|Hobby
运动|yun4 dong4|Sport; Sport treiben
跑|pao3|rennen
跑步|pao3 bu4|joggen
游|you2|schwimmen (mit Angabe)
游泳|you2 yong3|schwimmen
球|qiu2|Ball
足球|zu2 qiu2|Fußball
篮球|lan2 qiu2|Basketball
踢|ti1|treten; Fußball spielen
打|da3|schlagen; Ballsport mit der Hand spielen
跳舞|tiao4 wu3|tanzen
画|hua4|malen; Bild
得|de5|Partikel: verbindet Verb und Bewertung
每|mei3|jeder, jede, jedes
经常|jing1 chang2|oft
有时|you3 shi2|manchmal`,
    grammar: [
      {
        title: 'Wie gut? Mit 得',
        body: 'Verb plus 得 plus Bewertung: 他跑得很快, er läuft schnell. Im Deutschen reicht „läuft schnell“, im Chinesischen braucht es das 得 dazwischen.',
      },
      { title: '踢 oder 打', body: 'Mit dem Fuß: 踢足球. Mit der Hand oder dem Schläger: 打篮球.' },
      { title: 'Häufigkeit vor dem Verb', body: '我经常运动. 每 braucht ein Zählwort, außer vor 天 und 年: 每天, 每个人.' },
    ],
    sentences: `
你 的 爱好 是 什么？|Was ist dein Hobby?
我 每 天 早上 跑步。|Ich jogge jeden Morgen.
他 跑 得 很 快。|Er rennt schnell.
我 不 会 游泳。|Ich kann nicht schwimmen.
你 会 踢 足球 吗？|Kannst du Fußball spielen?
我们 下午 打 篮球。|Wir spielen am Nachmittag Basketball.
她 画 得 很 好。|Sie malt gut.
有时 我 跟 朋友 去 跳舞。|Manchmal gehe ich mit Freunden tanzen.
他 游 得 比 我 快。|Er schwimmt schneller als ich.`,
    dialog: `
李明|安娜，你 有 什么 爱好？|Anna, was hast du für Hobbys?
安娜|我 喜欢 踢 足球，也 经常 游泳。你 呢？|Ich spiele gern Fußball und schwimme oft. Und du?
李明|我 每 天 打 篮球。|Ich spiele jeden Tag Basketball.
安娜|你 打 得 怎么样？|Wie gut spielst du?
李明|不错！…… 在 电脑 上 打 得 很 好。|Nicht schlecht! … Am Computer spiele ich sehr gut.`,
  },
  {
    title: 'Lernen und Prüfungen',
    goal: 'Du sprichst über Unterricht, Fehler und Fortschritte.',
    words: `
教室|jiao4 shi4|Klassenzimmer
班|ban1|Klasse, Kurs
高中|gao1 zhong1|Oberstufe
教|jiao1|unterrichten
考|kao3|geprüft werden, prüfen
考试|kao3 shi4|Prüfung
题|ti2|Aufgabe, Frage
词|ci2|Wort
懂|dong3|verstehen
错|cuo4|falsch
开始|kai1 shi3|anfangen
开学|kai1 xue2|Schuljahr beginnt
准备|zhun3 bei4|vorbereiten, vorhaben
记得|ji4 de5|sich erinnern
忘|wang4|vergessen
完|wan2|fertig (nach dem Verb)
次|ci4|Mal`,
    grammar: [
      {
        title: 'Ergebnis nach dem Verb',
        body: 'Ein zweites Wort zeigt, was herauskam: 看完, zu Ende lesen. 写错, falsch schreiben. 听懂, beim Hören verstehen.',
      },
      {
        title: 'Verneinung in der Vergangenheit',
        body: 'Etwas ist nicht geschehen: 没有, nicht 不. 我没有看完, ich habe es nicht zu Ende gelesen. Das 了 fällt dann weg.',
      },
    ],
    sentences: `
我 明天 有 考试。|Ich habe morgen eine Prüfung.
你 准备 好 了 吗？|Bist du fertig vorbereitet?
这 个 题 我 不 懂。|Diese Aufgabe verstehe ich nicht.
我 忘 了 这 个 词。|Ich habe dieses Wort vergessen.
你 写 错 了。|Du hast es falsch geschrieben.
我 看 完 了 这 本 书。|Ich habe dieses Buch zu Ende gelesen.
电影 几 点 开始？|Wann fängt der Film an?
请 再 说 一 次。|Sag es bitte noch einmal.
你 还 记得 我 吗？|Erinnerst du dich noch an mich?
她 教 我们 汉语。|Sie bringt uns Chinesisch bei.
我们 班 有 二 十 个 学生。|Unsere Klasse hat zwanzig Schüler.`,
    dialog: `
李明|今天 的 考试 怎么样？|Wie war die Prüfung heute?
安娜|有 一 个 题 我 没有 做 完。|Eine Aufgabe habe ich nicht fertig bekommen.
李明|哪 个 题？|Welche?
安娜|老师 问：“卖” 怎么 写？我 写 的 是 “买”。|Der Lehrer fragte: Wie schreibt man „verkaufen“? Ich habe „kaufen“ geschrieben.
李明|你 写 错 了！|Das ist falsch!
安娜|我 知道。这 个 词 我 不 会 再 忘 了！|Ich weiß. Dieses Wort vergesse ich nie wieder!`,
  },
  {
    title: 'Körper und Befinden',
    goal: 'Du beschreibst Beschwerden und nennst Gründe.',
    words: `
身体|shen1 ti3|Körper, Gesundheit
头|tou2|Kopf
手|shou3|Hand
疼|teng2|wehtun
药|yao4|Medikament
药店|yao4 dian4|Apotheke
累|lei4|müde, erschöpft
舒服|shu1 fu5|angenehm, wohl
坏|huai4|kaputt, schlecht
已经|yi3 jing1|schon
就|jiu4|gleich, genau, dann
别|bie2|tu nicht
让|rang4|lassen, jemanden etwas tun lassen
为什么|wei4 shen2 me5|warum
因为|yin1 wei4|weil
所以|suo3 yi3|deshalb`,
    grammar: [
      {
        title: 'Weil … deshalb',
        body: 'Chinesisch nennt gern beide Teile: 因为我病了，所以没有去上班. Im Deutschen wäre „weil … deshalb“ doppelt, hier ist es normal.',
      },
      { title: 'Nicht! Mit 别', body: '别 plus Verb ist ein Verbot oder ein guter Rat: 别说话！ Sei still! 别忘了！ Vergiss es nicht!' },
      { title: 'Es tut weh', body: 'Der Körperteil steht vorn, ein „mir“ gibt es nicht: 我头疼, wörtlich „ich Kopf wehtun“.' },
    ],
    sentences: `
你 哪儿 不 舒服？|Was fehlt dir?
我 头 疼。|Ich habe Kopfschmerzen.
你 昨天 为什么 没有 来？|Warum bist du gestern nicht gekommen?
因为 我 病 了，所以 没有 去 上班。|Weil ich krank war, bin ich nicht zur Arbeit gegangen.
我 很 累，想 休息 一会儿。|Ich bin müde und möchte mich kurz ausruhen.
上课 了，别 说话！|Der Unterricht beginnt, seid still!
医生 让 我 多 喝 水。|Der Arzt sagt, ich soll viel Wasser trinken.
他 已经 睡觉 了。|Er schläft schon.
我 的 手机 坏 了。|Mein Handy ist kaputt.
药店 就 在 前面。|Die Apotheke ist gleich da vorn.
吃 饭 前 要 洗 手。|Vor dem Essen wäscht man sich die Hände.`,
    dialog: `
医生|你 哪儿 不 舒服？|Was fehlt dir?
安娜|我 头 疼，也 很 累。|Ich habe Kopfschmerzen und bin sehr müde.
医生|你 昨天 几 点 睡觉？|Wann bist du gestern schlafen gegangen?
安娜|三 点。因为 我 在 学习 汉语。|Um drei. Weil ich Chinesisch gelernt habe.
医生|你 不要 吃 药，回去 睡觉 吧！|Du brauchst keine Medizin, geh nach Hause und schlaf!`,
  },
  {
    title: 'Feste und Geschichten',
    goal: 'Du gratulierst, entschuldigst dich und erzählst.',
    words: `
生日|sheng1 ri4|Geburtstag
快乐|kuai4 le4|fröhlich
过年|guo4 nian2|Neujahr feiern
快要|kuai4 yao4|bald, gleich
周|zhou1|Woche
时|shi2|als, während; Zeit
希望|xi1 wang4|hoffen; Hoffnung
告诉|gao4 su5|jemandem sagen, mitteilen
事情|shi4 qing5|Angelegenheit, Sache
意思|yi4 si5|Bedeutung
有意思|you3 yi4 si5|interessant
没意思|mei2 yi4 si5|langweilig
不好意思|bu4 hao3 yi4 si5|Verzeihung, wie unangenehm
笑|xiao4|lachen
万|wan4|zehntausend`,
    grammar: [
      {
        title: 'Zehntausend ist die Grenze',
        body: 'Chinesisch zählt in Zehntausendern. 一万 ist 10 000, 十万 ist 100 000. Teile große Zahlen also nach vier Stellen statt nach drei.',
      },
      { title: 'Gleich ist es so weit', body: '快要 … 了 kündigt etwas an: 快要下雨了, es regnet gleich.' },
      { title: 'Zwei Arten Entschuldigung', body: '不好意思 passt bei Kleinigkeiten, etwa wenn du zu spät kommst. 对不起 ist ernster.' },
    ],
    sentences: `
生日 快乐！|Alles Gute zum Geburtstag!
快要 过年 了！|Bald ist Neujahr!
这 个 词 是 什么 意思？|Was bedeutet dieses Wort?
这 本 书 很 有意思。|Dieses Buch ist interessant.
我 觉得 这 个 电影 没意思。|Ich finde diesen Film langweilig.
不好意思，我 来 晚 了。|Verzeihung, ich bin zu spät.
我 希望 明天 不 下雨。|Ich hoffe, dass es morgen nicht regnet.
我 告诉 你 一 件 事情。|Ich erzähle dir etwas.
这 个 手表 一 万 块。|Diese Uhr kostet 10 000 Yuan.
上课 时 不要 说话。|Sprich nicht während des Unterrichts.
我 下 周 很 忙。|Ich habe nächste Woche viel zu tun.`,
    dialog: `
李明|安娜，生日 快乐！这 是 送 你 的。|Anna, alles Gute zum Geburtstag! Das ist für dich.
安娜|谢谢！是 什么？|Danke! Was ist es?
李明|一 本 书，叫 “有意思 的 汉字”。|Ein Buch, es heißt „Interessante Schriftzeichen“.
安娜|太 好 了！不好意思，我 告诉 你 一 件 事情 ……|Super! Verzeih, ich muss dir etwas sagen …
李明|什么 事情？|Was denn?
安娜|我 的 生日 是 下 周！|Mein Geburtstag ist nächste Woche!`,
  },
  {
    title: 'Reisen und Wetter',
    goal: 'Du erzählst von Reisen, früher und heute.',
    words: `
旅游|lü3 you2|reisen
出国|chu1 guo2|ins Ausland gehen
外国|wai4 guo2|Ausland
门票|men2 piao4|Eintrittskarte
飞|fei1|fliegen
鸟|niao3|Vogel
晴|qing2|sonnig, klar
阴|yin1|bewölkt
从小|cong2 xiao3|von klein auf
小时候|xiao3 shi2 hou5|in der Kindheit
可能|ke3 neng2|vielleicht, möglich
虽然|sui1 ran2|obwohl
但是|dan4 shi4|aber
但|dan4|aber (kürzer)
自己|zi4 ji3|selbst`,
    grammar: [
      { title: 'Obwohl … aber', body: 'Wie bei 因为 … 所以 stehen beide Teile: 虽然很贵，但是很好. Im Deutschen fällt das „aber“ weg.' },
      { title: 'Vielleicht vor dem Verb', body: '明天可能下雨. 可能 steht vor dem, was unsicher ist.' },
    ],
    sentences: `
很 多 外国 人 来 北京 旅游。|Viele Ausländer reisen nach Peking.
虽然 天气 很 冷，但是 我们 很 高兴。|Obwohl es kalt ist, sind wir froh.
明天 可能 下雨。|Morgen regnet es vielleicht.
今天 是 晴 天，昨天 是 阴 天。|Heute ist es sonnig, gestern war es bewölkt.
我 从小 就 喜欢 鸟。|Ich mag Vögel seit meiner Kindheit.
我 小时候 住 在 德国。|Als Kind habe ich in Deutschland gelebt.
门票 多少 钱？|Was kostet der Eintritt?
他 想 出国 学习。|Er möchte im Ausland studieren.
我 喜欢 自己 做饭。|Ich koche gern selbst.
这儿 的 东西 不错，但 很 贵。|Die Sachen hier sind gut, aber teuer.
飞机 晚上 八 点 飞。|Das Flugzeug fliegt um acht Uhr abends.`,
    dialog: `
安娜|我 小时候 经常 跟 爸爸 妈妈 去 旅游。|Als Kind bin ich oft mit meinen Eltern verreist.
安娜|有 一 次，我们 去 看 鸟。|Einmal fuhren wir Vögel beobachten.
安娜|虽然 天气 不 好，但是 我 很 高兴。|Obwohl das Wetter schlecht war, war ich froh.
安娜|我 问 爸爸：“鸟 能 飞，我 为什么 不 能 飞？”|Ich fragte Papa: „Vögel können fliegen, warum kann ich nicht fliegen?“
安娜|爸爸 笑 了，说：“你 能！我们 去 买 机票 吧。”|Papa lachte und sagte: „Kannst du! Lass uns Flugtickets kaufen.“`,
  },
  {
    title: 'Online und füreinander da',
    goal: 'Du bittest um Hilfe und verstehst einen längeren Text.',
    words: `
上网|shang4 wang3|ins Internet gehen
网上|wang3 shang4|im Internet
帮|bang1|helfen
帮忙|bang1 mang2|helfen, einen Gefallen tun
动|dong4|sich bewegen, anfassen
这样|zhe4 yang4|so, auf diese Weise
那样|na4 yang4|so, auf jene Weise
正|zheng4|gerade, genau
着|zhe5|Partikel für einen andauernden Zustand
地|de5|Partikel: macht aus Adjektiven Umstände
啊|a5|Ausruf am Satzende`,
    grammar: [
      {
        title: 'Dreimal de',
        body: '的 vor Nomen: 我的书. 得 nach Verben mit Bewertung: 跑得快. 地 vor Verben: 高兴地笑, fröhlich lachen. Alle drei klingen gleich.',
      },
      { title: 'Zustand mit 着', body: 'Verb plus 着 beschreibt, was gerade so ist: 门开着, die Tür steht offen.' },
      { title: '帮 oder 帮忙', body: 'Mit Person sagst du 帮: 我帮你. Ohne Person 帮忙: 你能帮忙吗？ Nicht 帮忙你.' },
    ],
    sentences: `
我 帮 你 拿 包。|Ich nehme dir die Tasche ab.
你 能 帮忙 吗？|Kannst du helfen?
我 经常 在 网上 买 东西。|Ich kaufe oft im Internet ein.
他 每 天 上网 三 个 小时。|Er ist jeden Tag drei Stunden im Internet.
别 动！|Nicht bewegen!
这 个 字 这样 写，对 吗？|Schreibt man dieses Zeichen so, ja?
你 别 那样 说。|Sag das nicht so.
他 高兴 地 笑 了。|Er lachte fröhlich.
门 开 着，请 进！|Die Tür ist offen, komm herein!
我 正 想 给 你 打电话。|Ich wollte dich gerade anrufen.
好 啊，一起 去！|Au ja, gehen wir zusammen!`,
    dialog: `
安娜|我 来 中国 已经 一 年 了。|Ich bin jetzt schon ein Jahr in China.
安娜|开始 的 时候，我 听 不 懂，也 不 会 写 汉字。|Am Anfang verstand ich nichts und konnte keine Schriftzeichen schreiben.
安娜|因为 朋友 们 经常 帮 我，所以 我 现在 说 得 不错。|Weil mir Freunde oft geholfen haben, spreche ich jetzt ganz gut.
安娜|虽然 有时 我 还 说 错，但是 大家 都 能 听 懂。|Obwohl ich manchmal noch Fehler mache, verstehen mich alle.
安娜|明年 我 可能 回 德国，但 我 不 会 忘 了 北京。|Nächstes Jahr gehe ich vielleicht nach Deutschland zurück, aber Peking vergesse ich nicht.
安娜|你 也 想 学 汉语 吗？那么，我们 一起 开始 吧！|Willst du auch Chinesisch lernen? Dann fangen wir zusammen an!`,
  },
]
