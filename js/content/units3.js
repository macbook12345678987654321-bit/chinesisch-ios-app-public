// HSK 3 (Lehrplan 2025/26), Einheiten 34 bis 61. Format wie in units.ts.
export const RAW_UNITS_3 = [
  {
    title: 'Leute um dich herum',
    goal: 'Du sprichst über Verwandte, Nachbarn und Kollegen.',
    words: `
阿姨|a1 yi2|Tante; Anrede für Frauen im Alter der Mutter
叔叔|shu1 shu5|Onkel; Anrede für Männer im Alter des Vaters
爱人|ai4 ren5|Ehepartner
夫妻|fu1 qi1|Ehepaar
姐妹|jie3 mei4|Schwestern
大人|da4 ren2|Erwachsener
男人|nan2 ren2|Mann
女人|nü3 ren2|Frau
男生|nan2 sheng1|Schüler, junger Mann
女生|nü3 sheng1|Schülerin, junge Frau
老人|lao3 ren2|alter Mensch
邻居|lin2 ju1|Nachbar, Nachbarin
同事|tong2 shi4|Kollege, Kollegin
客人|ke4 ren2|Gast
矮|ai3|klein (Körpergröße)
胖|pang4|dick
瘦|shou4|schlank, dünn
老|lao3|alt
年轻|nian2 qing1|jung`,
    grammar: [
      {
        title: '老 und 旧 sind nicht dasselbe',
        body: '老 sagst du bei Menschen, Tieren und Vertrautem: 老人, 老朋友. Für gebrauchte Dinge kommt später 旧.',
      },
      {
        title: '阿姨 und 叔叔 auch für Fremde',
        body: 'Kinder sprechen fremde Erwachsene so an. Mit Verwandtschaft hat das nichts zu tun.',
      },
    ],
    sentences: `
我 的 邻居 是 一 位 老人。|Mein Nachbar ist ein alter Mensch.
叔叔 比 爸爸 年轻。|Der Onkel ist jünger als Papa.
她 爱人 是 我 的 同事。|Ihr Mann ist mein Kollege.
他 有点儿 胖，他 弟弟 很 瘦。|Er ist etwas dick, sein Bruder ist schlank.
我们 班 有 十 个 男生 和 十 二 个 女生。|In unserer Klasse sind zehn Jungen und zwölf Mädchen.
今天 家 里 有 客人。|Heute haben wir Gäste zu Hause.
那 位 阿姨 是 谁？|Wer ist die Frau dort?
他们 夫妻 都 是 老师。|Beide Eheleute sind Lehrer.
我 比 姐姐 矮。|Ich bin kleiner als meine Schwester.`,
    dialog: `
安娜|你 旁边 那 个 男人 是 谁？|Wer ist der Mann neben dir?
李明|他 是 我 的 新 同事，也 是 我 的 邻居。|Mein neuer Kollege, und mein Nachbar.
安娜|他 真 年轻！那 个 女人 是 他 爱人 吗？|Er ist wirklich jung! Ist die Frau seine Ehefrau?
李明|不 是，她 是 他 妈妈。|Nein, das ist seine Mutter.
安娜|啊！别 告诉 他！|Oh! Sag ihm das nicht!`,
  },
  {
    title: 'Von Kopf bis Fuß',
    goal: 'Du beschreibst Gesichter und findest Ähnlichkeiten.',
    words: `
头发|tou2 fa5|Haare (auf dem Kopf)
脸|lian3|Gesicht
耳朵|er3 duo5|Ohr
嘴|zui3|Mund
牙|ya2|Zahn
脚|jiao3|Fuß
腿|tui3|Bein
身高|shen1 gao1|Körpergröße (als Maß)
米|mi3|Meter
短|duan3|kurz
可爱|ke3 ai4|niedlich
难看|nan2 kan4|hässlich
黄色|huang2 se4|Gelb
蓝|lan2|blau
像|xiang4|ähneln, aussehen wie
好像|hao3 xiang4|es scheint, als ob
一样|yi1 yang4|gleich`,
    grammar: [
      {
        title: 'Gleich mit 跟 … 一样',
        body: 'A 跟 B 一样 heißt „A ist gleich B“. Ein Adjektiv darf folgen: 我跟他一样高, ich bin so groß wie er.',
      },
      { title: 'Größe in Metern', body: '一米八 bedeutet 1,80 m. Die Null am Ende fällt weg.' },
    ],
    sentences: `
她 的 头发 很 长。|Sie hat lange Haare.
我 跟 哥哥 一样 高。|Ich bin so groß wie mein Bruder.
他 身高 一 米 八。|Er ist 1,80 m groß.
这 只 小 狗 真 可爱！|Dieser kleine Hund ist wirklich niedlich!
孩子 像 妈妈。|Das Kind sieht der Mutter ähnlich.
我 牙 疼。|Ich habe Zahnschmerzen.
他 好像 不 高兴。|Er scheint nicht froh zu sein.
那 只 猫 的 眼睛 是 蓝 的。|Die Augen der Katze sind blau.
走 了 一 天，我 的 脚 很 疼。|Nach einem Tag zu Fuß tun mir die Füße weh.`,
    dialog: `
奶奶|这 个 孩子 的 眼睛 像 爸爸。|Die Augen hat das Kind vom Papa.
妈妈|嘴 像 我！|Den Mund hat es von mir!
奶奶|耳朵 呢？耳朵 跟 爷爷 的 一样 大！|Und die Ohren? Die Ohren sind so groß wie die vom Opa!
爷爷|我 的 耳朵 不 大，是 我 的 脸 小。|Meine Ohren sind nicht groß, mein Gesicht ist klein.`,
  },
  {
    title: 'Kleidung anprobieren',
    goal: 'Du kaufst Kleidung, probierst an und tauschst um.',
    words: `
衬衫|chen4 shan1|Hemd, Bluse
裙子|qun2 zi5|Rock, Kleid
鞋|xie2|Schuh
大衣|da4 yi1|Mantel
上衣|shang4 yi1|Oberteil
短裤|duan3 ku4|kurze Hose
雨衣|yu3 yi1|Regenmantel
伞|san3|Regenschirm
双|shuang1|Zählwort für Paare
张|zhang1|Zählwort für Flaches (Papier, Tische, Betten)
合适|he2 shi4|passend
试|shi4|probieren
换|huan4|tauschen, wechseln
旧|jiu4|alt, gebraucht
大小|da4 xiao3|Größe (von Dingen)
比较|bi3 jiao4|ziemlich; vergleichen
更|geng4|noch (mehr)
挺|ting3|ganz, recht`,
    grammar: [
      {
        title: '更 steigert den Vergleich',
        body: '这双鞋更便宜: Diese Schuhe sind noch günstiger. Womit du vergleichst, muss klar sein. 比较贵 heißt dagegen nur „ziemlich teuer“.',
      },
      {
        title: 'Verben verdoppeln',
        body: '试试 klingt lockerer als 试: mal probieren. Das geht mit vielen kurzen Verben: 看看, 听听, 想想.',
      },
    ],
    sentences: `
我 可以 试 一下 吗？|Darf ich das anprobieren?
这 双 鞋 很 合适。|Diese Schuhe passen gut.
我 想 换 一 件 大 一点儿 的。|Ich möchte es gegen ein größeres tauschen.
这 条 裙子 挺 漂亮 的。|Dieser Rock ist recht hübsch.
这 件 衬衫 更 便宜。|Dieses Hemd ist noch günstiger.
我 的 大衣 太 旧 了。|Mein Mantel ist zu alt.
外面 下雨，别 忘 了 拿 伞！|Es regnet draußen, vergiss den Schirm nicht!
这 张 桌子 比较 贵。|Dieser Tisch ist ziemlich teuer.
天气 很 热，我 想 穿 短裤。|Es ist heiß, ich möchte eine kurze Hose tragen.`,
    dialog: `
安娜|这 双 鞋 多少 钱？|Was kosten diese Schuhe?
A|三 百 块。你 可以 试 试。|300 Yuan. Du kannst sie anprobieren.
安娜|有点儿 小，能 换 一 双 大 的 吗？|Etwas klein, kann ich ein größeres Paar haben?
A|这 双 大小 怎么样？|Wie ist die Größe von diesen?
安娜|很 合适！但是 …… 两 个 都 是 左 脚 的！|Passt gut! Aber … das sind zwei linke!`,
  },
  {
    title: 'Am Esstisch',
    goal: 'Du sagst, dass du Hunger hast, und lobst das Essen.',
    words: `
菜单|cai4 dan1|Speisekarte
筷子|kuai4 zi5|Essstäbchen
勺子|shao2 zi5|Löffel
盘子|pan2 zi5|Teller
碗|wan3|Schüssel, Schale
瓶子|ping2 zi5|Flasche
饱|bao3|satt
饿|e4|hungrig
渴|ke3|durstig
甜|tian2|süß
糖|tang2|Zucker, Bonbon
蛋糕|dan4 gao1|Kuchen
鸡|ji1|Huhn
冰|bing1|Eis
尝|chang2|kosten, probieren
新鲜|xin1 xian1|frisch
西瓜|xi1 gua1|Wassermelone
香蕉|xiang1 jiao1|Banane
把|ba3|Zählwort für Dinge mit Griff; stellt das Objekt vor das Verb`,
    grammar: [
      {
        title: 'Satt essen',
        body: '饱 ist ein Ergebnis und steht hinter dem Verb: 我吃饱了, ich bin satt. „Noch nicht satt“ heißt 我没有吃饱.',
      },
      {
        title: 'Behälter als Zählwort',
        body: '一碗米饭, eine Schale Reis. 两盘子饺子, zwei Teller Teigtaschen. 半瓶子水, eine halbe Flasche Wasser.',
      },
    ],
    sentences: `
请 给 我 菜单。|Bitte geben Sie mir die Speisekarte.
我 饿 了，想 吃 一 碗 面。|Ich habe Hunger und möchte eine Schale Nudeln.
你 会 拿 筷子 吗？|Kannst du mit Stäbchen umgehen?
我 吃 饱 了，谢谢！|Ich bin satt, danke!
这 个 西瓜 真 甜！|Diese Wassermelone ist wirklich süß!
你 尝 一下 这 个 蛋糕。|Probier mal diesen Kuchen.
这儿 的 鱼 很 新鲜。|Der Fisch hier ist frisch.
我 很 渴，有 水 吗？|Ich habe Durst, gibt es Wasser?
我 的 咖啡 不 要 糖。|Meinen Kaffee ohne Zucker, bitte.`,
    dialog: `
妈妈|安娜，再 吃 一 碗 吧！|Anna, iss noch eine Schale!
安娜|谢谢 阿姨，我 吃 饱 了。|Danke, ich bin satt.
妈妈|你 太 瘦 了！尝 一下 这 个 鸡。|Du bist zu dünn! Probier mal das Huhn.
安娜|真 好吃！…… 好，再 吃 一点儿。|Wirklich lecker! … Gut, noch ein bisschen.
妈妈|还 有 蛋糕 和 西瓜！|Es gibt noch Kuchen und Wassermelone!`,
  },
  {
    title: 'Einladen und eingeladen sein',
    goal: 'Du lädst ein, bringst ein Geschenk mit und bezahlst.',
    words: `
欢迎|huan1 ying2|willkommen heißen
做客|zuo4 ke4|zu Besuch sein
请客|qing3 ke4|einladen, die Rechnung übernehmen
礼物|li3 wu4|Geschenk
热情|re4 qing2|herzlich, gastfreundlich
带|dai4|mitbringen, mitnehmen
酒|jiu3|Alkohol, Wein
啤酒|pi2 jiu3|Bier
饮料|yin3 liao4|Getränk
矿泉水|kuang4 quan2 shui3|Mineralwasser
外卖|wai4 mai4|Essen zum Mitnehmen, Lieferessen
方便面|fang1 bian4 mian4|Instantnudeln
一共|yi1 gong4|insgesamt
一般|yi1 ban1|normalerweise; durchschnittlich
斤|jin1|halbes Kilo, Pfund
公斤|gong1 jin1|Kilogramm
角|jiao3|Zehntel eines Yuan; Ecke
加|jia1|hinzufügen, plus`,
    grammar: [
      {
        title: 'Wer 请客 sagt, zahlt',
        body: '我请客！ heißt: Ich zahle für alle. Getrennt zu zahlen ist unter Freunden eher selten, man wechselt sich ab.',
      },
      { title: 'Ein 斤 ist ein Pfund', body: 'Auf dem Markt gelten Preise fast immer pro 斤, also pro 500 Gramm. Zwei 斤 sind ein 公斤.' },
    ],
    sentences: `
欢迎 你 来 我 家 做客！|Willkommen, schön, dass du zu Besuch kommst!
今天 我 请客。|Heute lade ich ein.
他 带 了 一 个 礼物。|Er hat ein Geschenk mitgebracht.
你 想 喝 啤酒 还是 饮料？|Möchtest du Bier oder ein alkoholfreies Getränk?
一共 多少 钱？|Was macht das zusammen?
苹果 一 斤 八 块 五 角。|Äpfel kosten 8,50 Yuan pro Pfund.
我 一般 不 喝 酒。|Normalerweise trinke ich keinen Alkohol.
太 累 了，叫 外卖 吧！|Ich bin zu müde, bestellen wir etwas!
我 的 邻居 很 热情。|Meine Nachbarn sind herzlich.`,
    dialog: `
李明|欢迎，欢迎！请 进！|Willkommen! Komm herein!
安娜|这 是 给 你 的 礼物，德国 啤酒。|Das ist ein Geschenk für dich, deutsches Bier.
李明|谢谢！不好意思，我 不 会 做饭。|Danke! Tut mir leid, ich kann nicht kochen.
安娜|那 我们 吃 什么？|Was essen wir dann?
李明|方便面 加 鸡蛋，我 请客！|Instantnudeln mit Ei, ich lade dich ein!`,
  },
  {
    title: 'Wohnen',
    goal: 'Du beschreibst eine Wohnung und ihre Umgebung.',
    words: `
房子|fang2 zi5|Haus, Wohnung
屋子|wu1 zi5|Zimmer, Raum
小区|xiao3 qu1|Wohnanlage
层|ceng2|Etage; Schicht
楼梯|lou2 ti1|Treppe
电梯|dian4 ti1|Aufzug
卫生间|wei4 sheng1 jian1|Badezimmer
冰箱|bing1 xiang1|Kühlschrank
洗衣机|xi3 yi1 ji1|Waschmaschine
沙发|sha1 fa1|Sofa
空调|kong1 tiao2|Klimaanlage
灯|deng1|Lampe, Licht
关|guan1|schließen, ausschalten
室|shi4|Raum (in Zusammensetzungen)
搬|ban1|(Schweres) tragen, umräumen
搬家|ban1 jia1|umziehen
安静|an1 jing4|ruhig, still
环境|huan2 jing4|Umgebung, Umwelt`,
    grammar: [
      { title: '楼 oder 层', body: '三楼 ist eine Adresse im Haus. 三层 zählt eher: 这个楼有六层, das Haus hat sechs Etagen.' },
      { title: 'Es gibt etwas: Ort zuerst', body: '屋子里有一张沙发. Am Satzanfang steht der Ort ohne 在.' },
    ],
    sentences: `
我 下 周 搬家。|Ich ziehe nächste Woche um.
这 个 小区 的 环境 很 好。|Die Umgebung dieser Wohnanlage ist gut.
这 个 楼 一共 有 六 层。|Das Haus hat insgesamt sechs Etagen.
电梯 坏 了，我们 走 楼梯 吧！|Der Aufzug ist kaputt, nehmen wir die Treppe!
请 关 灯。|Bitte mach das Licht aus.
冰箱 里 有 牛奶。|Im Kühlschrank ist Milch.
这儿 晚上 很 安静。|Hier ist es abends ruhig.
能 帮 我 搬 一下 沙发 吗？|Kannst du mir kurz helfen, das Sofa zu tragen?
屋子 里 太 热 了，打开 空调 吧！|Im Zimmer ist es zu heiß, mach die Klimaanlage an!`,
    dialog: `
安娜|这 个 房子 真 不错，环境 也 很 安静。|Die Wohnung ist wirklich gut, die Umgebung auch ruhig.
A|有 空调、冰箱 和 洗衣机。|Es gibt Klimaanlage, Kühlschrank und Waschmaschine.
安娜|房子 在 几 层？|In welcher Etage liegt sie?
A|在 十 八 层。|In der achtzehnten.
安娜|有 电梯 吗？|Gibt es einen Aufzug?
A|有，但是 …… 经常 坏。|Ja, aber … er ist oft kaputt.`,
  },
  {
    title: 'Aufräumen mit 把',
    goal: 'Du sagst, was mit einem Gegenstand geschehen soll.',
    words: `
打扫|da3 sao3|putzen, sauber machen
扫|sao3|fegen
干净|gan1 jing4|sauber
脏|zang1|schmutzig
刷|shua1|bürsten, putzen
牙刷|ya2 shua1|Zahnbürste
洗澡|xi3 zao3|duschen, baden
放|fang4|stellen, legen
箱子|xiang1 zi5|Koffer, Kiste
干|gan4|tun, machen
别的|bie2 de5|anderes
电|dian4|Strom, Akku
丢|diu1|verlieren; wegwerfen
收|shou1|einsammeln, annehmen
不见|bu4 jian4|verschwunden sein
到处|dao4 chu4|überall
花园|hua1 yuan2|Garten`,
    grammar: [
      {
        title: 'Der 把-Satz',
        body: 'Wenn du mit etwas Bestimmtem etwas anstellst, rückt es vor das Verb: 把书放在桌子上, leg das Buch auf den Tisch. Nach dem Verb muss immer noch etwas folgen, zum Beispiel ein Ort oder ein Ergebnis.',
      },
      { title: 'Kein 把 ohne Handlung', body: 'Bei 有, 是, 喜欢 oder 知道 geht 把 nicht, denn da passiert mit dem Ding nichts.' },
    ],
    sentences: `
请 把 门 关 上。|Bitte mach die Tür zu.
把 书 放 在 桌子 上。|Leg das Buch auf den Tisch.
我 把 房间 打扫 干净 了。|Ich habe das Zimmer sauber gemacht.
他 把 手机 丢 了。|Er hat sein Handy verloren.
你 在 干 什么？|Was machst du gerade?
我 的 牙刷 不见 了。|Meine Zahnbürste ist weg.
手机 没有 电 了。|Der Handyakku ist leer.
他 每 天 早上 洗澡。|Er duscht jeden Morgen.
衣服 脏 了，把 它 洗 一下。|Die Kleidung ist schmutzig, wasch sie mal.
还 有 别的 事 吗？|Gibt es noch etwas anderes?`,
    dialog: `
妈妈|你 的 房间 太 脏 了！到处 都 是 衣服！|Dein Zimmer ist zu schmutzig! Überall Kleidung!
儿子|我 等 一会儿 打扫。|Ich mache gleich sauber.
妈妈|现在 就 把 书 放 好，把 衣服 洗 干净！|Räum jetzt gleich die Bücher weg und wasch die Kleidung!
儿子|好 了，妈妈，你 看，很 干净 吧？|Fertig, Mama, schau, sauber, oder?
妈妈|你 把 东西 都 放 在 哪儿 了？|Wo hast du denn alles hingetan?
儿子|都 在 床 下面 ……|Alles unters Bett …`,
  },
  {
    title: 'In der Stadt unterwegs',
    goal: 'Du beschreibst Orte und Wege genauer.',
    words: `
城市|cheng2 shi4|Stadt
市|shi4|Stadt (als Verwaltungseinheit)
地方|di4 fang5|Ort, Stelle
地点|di4 dian3|Treffpunkt, Standort
地图|di4 tu2|Landkarte, Stadtplan
附近|fu4 jin4|in der Nähe
路口|lu4 kou3|Kreuzung
路边|lu4 bian1|Straßenrand
马路|ma3 lu4|Straße, Fahrbahn
街|jie1|Einkaufsstraße, Straße
公园|gong1 yuan2|Park
银行|yin2 hang2|Bank (Geld)
宾馆|bin1 guan3|Hotel, Gästehaus
中间|zhong1 jian1|Mitte, zwischen
方向|fang1 xiang4|Richtung
向|xiang4|in Richtung, zu … hin
经过|jing1 guo4|vorbeikommen; durch`,
    grammar: [
      {
        title: '向 oder 往',
        body: 'Beide zeigen eine Richtung: 向前走, 往前走. Zu Personen hin geht nur 向: 向老师学习, vom Lehrer lernen.',
      },
      { title: 'Ortsangaben schachteln', body: 'Vom Großen zum Kleinen: 北京市中间的一个公园. Das Genaueste steht am Ende.' },
    ],
    sentences: `
附近 有 银行 吗？|Gibt es in der Nähe eine Bank?
到 路口 向 右 走。|Geh an der Kreuzung nach rechts.
你 最 喜欢 哪 个 城市？|Welche Stadt magst du am liebsten?
公园 在 宾馆 和 医院 中间。|Der Park liegt zwischen dem Hotel und dem Krankenhaus.
我 每 天 都 经过 这 个 公园。|Ich komme jeden Tag an diesem Park vorbei.
请 你 看 一下 地图。|Schau bitte mal auf die Karte.
车 就 在 路边。|Das Auto steht gleich am Straßenrand.
这 个 地方 很 漂亮。|Dieser Ort ist schön.
过 马路 时 别 看 手机！|Schau beim Überqueren der Straße nicht aufs Handy!`,
    dialog: `
安娜|请问，附近 有 公园 吗？|Entschuldigung, gibt es in der Nähe einen Park?
A|有，向 前 走，经过 银行 就 到 了。|Ja, geradeaus, gleich hinter der Bank.
安娜|我 从 那 个 方向 来，没有 看见 公园。|Aus der Richtung komme ich, da war kein Park.
A|你 看 地图 …… 啊，地图 拿 错 了，这 是 别的 城市 的！|Schau auf die Karte … oh, falsche Karte, das ist eine andere Stadt!`,
  },
  {
    title: 'Himmelsrichtungen und Landschaft',
    goal: 'Du sagst, wo in China etwas liegt.',
    words: `
东|dong1|Osten
南|nan2|Süden
西|xi1|Westen
北|bei3|Norden
东方|dong1 fang1|der Osten; Orient
南方|nan2 fang1|der Süden (eines Landes)
西方|xi1 fang1|der Westen; Abendland
北方|bei3 fang1|der Norden (eines Landes)
东北|dong1 bei3|Nordosten
东南|dong1 nan2|Südosten
西北|xi1 bei3|Nordwesten
西南|xi1 nan2|Südwesten
山|shan1|Berg
河|he2|Fluss
海|hai3|Meer
园|yuan2|Garten, Park (in Zusammensetzungen)`,
    grammar: [
      {
        title: 'Ost und West zuerst',
        body: 'Deutsch sagt Nordosten, Chinesisch 东北, also „Ostnord“. Osten und Westen stehen immer vorn.',
      },
      {
        title: 'In Peking gehört das zum Alltag',
        body: 'Wegbeschreibungen im Norden nutzen oft Himmelsrichtungen statt links und rechts: 往东走.',
      },
    ],
    sentences: `
北京 在 中国 的 北方。|Peking liegt im Norden Chinas.
南方 比 北方 热。|Im Süden ist es heißer als im Norden.
往 东 走 十 分钟 就 到 了。|Zehn Minuten nach Osten, dann bist du da.
我 想 去 看 海。|Ich möchte das Meer sehen.
山 上 有 很 多 花。|Auf dem Berg gibt es viele Blumen.
他 家 在 东北。|Er kommt aus dem Nordosten.
河 里 有 鱼。|Im Fluss gibt es Fische.
城市 的 西南 有 一 个 机场。|Im Südwesten der Stadt gibt es einen Flughafen.`,
    dialog: `
安娜|你 是 北方 人 还是 南方 人？|Kommst du aus dem Norden oder dem Süden?
李明|我 是 南方 人，我 家 在 海 边。|Aus dem Süden, ich komme vom Meer.
安娜|北方 人 爱 吃 面，南方 人 爱 吃 米饭，对 吗？|Im Norden mag man Nudeln, im Süden Reis, stimmt das?
李明|对。我 住 在 北京，所以 都 爱 吃！|Stimmt. Ich wohne in Peking, also mag ich beides!`,
  },
  {
    title: 'Verkehr und Pünktlichkeit',
    goal: 'Du kommst an, verspätest dich und holst jemanden ab.',
    words: `
汽车|qi4 che1|Auto
自行车|zi4 xing2 che1|Fahrrad
高铁|gao1 tie3|Hochgeschwindigkeitszug
船|chuan2|Schiff, Boot
辆|liang4|Zählwort für Fahrzeuge
骑|qi2|reiten; Rad fahren
司机|si1 ji1|Fahrer, Fahrerin
安全|an1 quan2|sicher; Sicherheit
小心|xiao3 xin1|vorsichtig, Achtung
方便|fang1 bian4|praktisch, bequem
马上|ma3 shang4|sofort
出发|chu1 fa1|aufbrechen, losfahren
离开|li2 kai1|verlassen, weggehen
起飞|qi3 fei1|abheben, starten
迟到|chi2 dao4|zu spät kommen
晚点|wan3 dian3|Verspätung haben (Zug, Flug)
接|jie1|abholen; annehmen`,
    grammar: [
      { title: '迟到 oder 晚点', body: 'Menschen kommen zu spät: 我迟到了. Züge und Flugzeuge haben Verspätung: 飞机晚点了.' },
      { title: '骑, 坐, 开', body: '骑 bei allem, worauf du rittlings sitzt: Fahrrad, Pferd. 坐 als Fahrgast, 开 am Steuer.' },
    ],
    sentences: `
我 骑 自行车 去 上班。|Ich fahre mit dem Rad zur Arbeit.
对不起，我 迟到 了。|Entschuldigung, ich bin zu spät.
飞机 晚点 了 一 个 小时。|Das Flugzeug hatte eine Stunde Verspätung.
我 去 机场 接 你。|Ich hole dich am Flughafen ab.
我们 几 点 出发？|Wann brechen wir auf?
坐 高铁 很 方便。|Mit dem Schnellzug zu fahren ist praktisch.
开车 要 小心！|Fahr vorsichtig!
飞机 马上 就 要 起飞 了。|Das Flugzeug startet gleich.
他 买 了 一 辆 新 汽车。|Er hat ein neues Auto gekauft.
他 昨天 离开 了 北京。|Er hat Peking gestern verlassen.`,
    dialog: `
安娜|李明，我 的 高铁 晚点 了。|Li Ming, mein Zug hat Verspätung.
李明|没关系，我 在 车站 等 你。|Macht nichts, ich warte am Bahnhof.
安娜|你 开车 来 接 我 吗？|Holst du mich mit dem Auto ab?
李明|不 是，我 骑 自行车 来 的。|Nein, ich bin mit dem Fahrrad da.
安娜|我 有 三 个 箱子！|Ich habe drei Koffer!`,
  },
  {
    title: 'Reiseerlebnisse mit 过',
    goal: 'Du erzählst, wo du schon einmal warst.',
    words: `
护照|hu4 zhao4|Reisepass
行李|xing2 li5|Gepäck
游客|you2 ke4|Tourist, Touristin
外地|wai4 di4|anderer Ort (im eigenen Land)
假期|jia4 qi1|Ferien, Urlaubszeit
放假|fang4 jia4|frei haben, Ferien haben
休假|xiu1 jia4|Urlaub nehmen
照片|zhao4 pian4|Foto
照|zhao4|fotografieren; leuchten
照相|zhao4 xiang4|Fotos machen
拍照|pai1 zhao4|ein Foto aufnehmen
相机|xiang4 ji1|Kamera
打算|da3 suan4|vorhaben, planen
决定|jue2 ding4|entscheiden, beschließen
有名|you3 ming2|berühmt
特别|te4 bie2|besonders`,
    grammar: [
      {
        title: 'Schon einmal: 过',
        body: 'Nach dem Verb steht 过 für eine Erfahrung und wird unbetont guo gesprochen: 我去过中国, ich war schon einmal in China. Verneint: 我没有去过.',
      },
      {
        title: '过 oder 了',
        body: '我去了中国: Die Reise hat stattgefunden. 我去过中国: Ich kenne es aus Erfahrung und bin wieder zurück.',
      },
    ],
    sentences: `
你 去 过 中国 吗？|Warst du schon einmal in China?
我 没有 吃 过 这 个 菜。|Dieses Gericht habe ich noch nie gegessen.
你 假期 打算 干 什么？|Was hast du in den Ferien vor?
我们 决定 去 海 边。|Wir haben beschlossen, ans Meer zu fahren.
请 帮 我们 拍照，好 吗？|Könntest du bitte ein Foto von uns machen?
别 忘 了 带 护照！|Vergiss deinen Pass nicht!
这 个 地方 特别 有名。|Dieser Ort ist besonders berühmt.
我们 七 月 放假。|Wir haben im Juli Ferien.
他 的 行李 不见 了。|Sein Gepäck ist verschwunden.`,
    dialog: `
李明|你 去 过 西北 吗？|Warst du schon einmal im Nordwesten?
安娜|没有 去 过。我 打算 假期 去。|Nein, noch nie. Ich will in den Ferien hin.
李明|那儿 特别 漂亮。你 看，这 是 我 照 的 照片。|Dort ist es besonders schön. Schau, diese Fotos habe ich gemacht.
安娜|为什么 照片 上 都 是 吃 的？|Warum ist auf den Fotos nur Essen?
李明|因为 吃 的 最 有名！|Weil das Essen am berühmtesten ist!`,
  },
  {
    title: 'Jahreszeiten: 越来越',
    goal: 'Du beschreibst, wie sich Wetter und Natur verändern.',
    words: `
季节|ji4 jie2|Jahreszeit
季|ji4|Jahreszeit (in Zusammensetzungen); Saison
四季|si4 ji4|die vier Jahreszeiten
春天|chun1 tian1|Frühling
夏天|xia4 tian1|Sommer
秋天|qiu1 tian1|Herbst
冬天|dong1 tian1|Winter
太阳|tai4 yang5|Sonne (am Himmel)
月亮|yue4 liang5|Mond (am Himmel)
风|feng1|Wind
刮|gua1|wehen
凉快|liang2 kuai5|angenehm kühl
变|bian4|sich verändern
变化|bian4 hua4|Veränderung
变成|bian4 cheng2|zu etwas werden
越|yue4|je … desto; immer mehr
开花|kai1 hua1|blühen
草|cao3|Gras
草地|cao3 di4|Wiese
树|shu4|Baum`,
    grammar: [
      {
        title: 'Immer mehr: 越来越',
        body: '天气越来越冷: Es wird immer kälter. Ein 很 passt nicht dazu, die Steigerung steckt schon drin.',
      },
      { title: 'Je … desto', body: '越 … 越 … verbindet zwei Dinge: 越吃越胖, je mehr man isst, desto dicker wird man.' },
    ],
    sentences: `
天气 越 来 越 冷 了。|Es wird immer kälter.
我 最 喜欢 秋天。|Den Herbst mag ich am liebsten.
春天 来 了，树 都 开花 了。|Der Frühling ist da, die Bäume blühen.
外面 刮 风 了。|Draußen ist Wind aufgekommen.
今天 的 月亮 很 大。|Der Mond ist heute groß.
夏天 这儿 很 凉快。|Im Sommer ist es hier angenehm kühl.
这 个 城市 的 变化 很 大。|Diese Stadt hat sich stark verändert.
孩子 们 在 草地 上 踢 足球。|Die Kinder spielen auf der Wiese Fußball.
北京 有 四 个 季节。|Peking hat vier Jahreszeiten.
水 变成 了 冰。|Das Wasser ist zu Eis geworden.`,
    dialog: `
安娜|北京 的 冬天 真 冷，风 也 很 大。|Der Winter in Peking ist wirklich kalt und windig.
李明|你 最 喜欢 哪 个 季节？|Welche Jahreszeit magst du am liebsten?
安娜|春天。花 都 开 了，天气 越 来 越 好。|Den Frühling. Alles blüht und das Wetter wird immer besser.
李明|我 喜欢 夏天，可以 吃 西瓜。|Ich mag den Sommer, da gibt es Wassermelone.
安娜|你 什么 时候 都 想 吃 的！|Du denkst auch immer ans Essen!`,
  },
  {
    title: 'Tiere',
    goal: 'Du sprichst über Tiere und darüber, was dir Angst macht.',
    words: `
动物|dong4 wu4|Tier
动物园|dong4 wu4 yuan2|Zoo
大熊猫|da4 xiong2 mao1|Großer Panda
马|ma3|Pferd
牛|niu2|Rind
羊|yang2|Schaf, Ziege
毛|mao2|Fell, Haar; Zehntel-Yuan (gesprochen)
养|yang3|halten, aufziehen
怕|pa4|fürchten
害怕|hai4 pa4|Angst haben
爬|pa2|klettern, kriechen
跳|tiao4|springen
聪明|cong1 ming5|klug
奇怪|qi2 guai4|seltsam
听说|ting1 shuo1|gehört haben, dass`,
    grammar: [
      {
        title: '听说 am Satzanfang',
        body: '听说你养了一只猫: Ich habe gehört, du hast eine Katze. Von wem, kann dazwischenstehen: 听老师说.',
      },
      {
        title: 'Fleisch benennen',
        body: 'Tier plus 肉 ergibt die Fleischsorte: 牛肉, 羊肉, 鸡肉. Ein eigenes Wort wie „Rindfleisch“ gibt es nicht.',
      },
    ],
    sentences: `
我 想 去 动物园 看 大熊猫。|Ich möchte im Zoo die Pandas sehen.
你 养 过 动物 吗？|Hattest du schon einmal ein Tier?
她 很 怕 狗。|Sie hat große Angst vor Hunden.
猫 爬 到 树 上 去 了。|Die Katze ist auf den Baum geklettert.
听说 你 会 骑 马。|Ich habe gehört, du kannst reiten.
这 只 狗 真 聪明！|Dieser Hund ist wirklich klug!
羊 在 山 上 吃 草。|Die Schafe fressen auf dem Berg Gras.
别 害怕，它 很 小。|Hab keine Angst, es ist klein.
真 奇怪，猫 不见 了。|Seltsam, die Katze ist weg.`,
    dialog: `
安娜|你 看，大熊猫！它 在 干 什么？|Schau, ein Panda! Was macht er?
李明|在 睡觉。|Er schläft.
安娜|那 只 呢？|Und der dort?
李明|也 在 睡觉。|Schläft auch.
安娜|真 奇怪，它们 白天 不 工作 吗？|Seltsam, arbeiten die tagsüber nicht?
李明|让 我们 高兴，就 是 它们 的 工作！|Uns froh zu machen, das ist ihre Arbeit!`,
  },
  {
    title: 'Zeit genauer: 就 und 才',
    goal: 'Du sagst, wann etwas war und ob das früh oder spät ist.',
    words: `
以前|yi3 qian2|früher; vor
以后|yi3 hou4|später; nach
刚|gang1|gerade eben (erst)
刚才|gang1 cai2|vorhin
刚刚|gang1 gang5|soeben
后天|hou4 tian1|übermorgen
前天|qian2 tian1|vorgestern
后年|hou4 nian2|übernächstes Jahr
前年|qian2 nian2|vorletztes Jahr
久|jiu3|lange
不久|bu4 jiu3|bald darauf, nicht lange
好久|hao3 jiu3|sehr lange
最近|zui4 jin4|in letzter Zeit
平时|ping2 shi2|normalerweise, im Alltag
周末|zhou1 mo4|Wochenende
工作日|gong1 zuo4 ri4|Werktag
才|cai2|erst
刻|ke4|Viertelstunde
半天|ban4 tian1|halber Tag; ewig lange`,
    grammar: [
      {
        title: '就 ist früh, 才 ist spät',
        body: '他六点就来了: Er kam schon um sechs. 他九点才来: Er kam erst um neun. Nach 才 steht am Ende kein 了.',
      },
      {
        title: 'Vor und nach stehen hinten',
        body: '吃饭以前, vor dem Essen. 下课以后, nach dem Unterricht. Im Deutschen steht es vorn, hier am Ende.',
      },
    ],
    sentences: `
他 九 点 才 来。|Er kam erst um neun.
我 六 点 就 起床 了。|Ich bin schon um sechs aufgestanden.
吃 饭 以前 要 洗 手。|Vor dem Essen wäscht man sich die Hände.
下课 以后 我们 去 打 球。|Nach dem Unterricht spielen wir Ball.
你 最近 忙 吗？|Hast du in letzter Zeit viel zu tun?
我 刚 到 家。|Ich bin gerade nach Hause gekommen.
刚才 谁 来 了？|Wer war vorhin da?
我 等 了 你 半天。|Ich habe ewig auf dich gewartet.
现在 三 点 一 刻。|Es ist Viertel nach drei.
你 周末 一般 干 什么？|Was machst du normalerweise am Wochenende?`,
    dialog: `
李明|好久 不见！你 最近 怎么样？|Lange nicht gesehen! Wie geht es dir in letzter Zeit?
安娜|很 忙。我 前天 才 从 南方 回来。|Viel zu tun. Ich bin erst vorgestern aus dem Süden zurückgekommen.
李明|周末 一起 吃 饭 吧！|Lass uns am Wochenende essen gehen!
安娜|好，星期 六 下班 以后？|Gut, Samstag nach der Arbeit?
李明|星期 六 你 也 上班？|Du arbeitest auch samstags?
安娜|对 啊，星期 六 我 教 德语！|Ja, samstags gebe ich Deutschunterricht!`,
  },
  {
    title: 'Schulalltag',
    goal: 'Du sprichst über Fächer, Noten und Hausaufgaben.',
    words: `
年级|nian2 ji2|Jahrgangsstufe
班级|ban1 ji2|Schulklasse
初中|chu1 zhong1|Mittelstufe
学期|xue2 qi1|Semester, Schulhalbjahr
校长|xiao4 zhang3|Schulleiter, Schulleiterin
校园|xiao4 yuan2|Schulgelände, Campus
黑板|hei1 ban3|Tafel
数学|shu4 xue2|Mathematik
体育|ti3 yu4|Sport (Fach)
历史|li4 shi3|Geschichte (Vergangenheit)
成绩|cheng2 ji4|Noten, Leistung
水平|shui3 ping2|Niveau
作业|zuo4 ye4|Hausaufgaben
放学|fang4 xue2|Schulschluss haben
课本|ke4 ben3|Lehrbuch
课文|ke4 wen2|Lektionstext
认真|ren4 zhen1|gewissenhaft, ernsthaft
努力|nu3 li4|fleißig, sich anstrengen`,
    grammar: [
      {
        title: 'Gewissenhaft lernen: mit oder ohne 地',
        body: 'Zweisilbige Adjektive verbinden sich mit 地 zum Verb: 认真地学习. Bei häufigen Paaren fällt 地 oft weg: 努力学习.',
      },
      { title: 'Klassenstufen', body: 'Bis Klasse sechs zählt die Grundschule: 小学三年级. Danach beginnt 初中 wieder bei eins.' },
    ],
    sentences: `
他 上 小学 三 年级。|Er geht in die dritte Klasse.
你 的 作业 做 完 了 吗？|Bist du mit den Hausaufgaben fertig?
她 的 数学 成绩 很 好。|Sie hat gute Noten in Mathe.
我们 四 点 放学。|Wir haben um vier Schule aus.
他 学习 很 努力。|Er lernt fleißig.
请 看 黑板。|Schaut bitte an die Tafel.
我 喜欢 历史 课。|Ich mag den Geschichtsunterricht.
这 个 学期 有 体育 课 吗？|Gibt es in diesem Halbjahr Sportunterricht?
我 的 汉语 水平 还 不 高。|Mein Chinesisch ist noch nicht auf hohem Niveau.`,
    dialog: `
妈妈|这 个 学期 你 的 成绩 怎么样？|Wie sind deine Noten in diesem Halbjahr?
儿子|体育 很 好，数学 …… 有 变化。|Sport ist gut, Mathe … hat sich verändert.
妈妈|什么 变化？|Wie verändert?
儿子|以前 不 好，现在 更 不 好。|Früher war es schlecht, jetzt ist es noch schlechter.
妈妈|从 今天 开始，要 认真 做 作业！|Ab heute machst du ordentlich Hausaufgaben!`,
  },
  {
    title: 'Lernen lernen',
    goal: 'Du sprichst über Lernmethoden und stellst Fragen.',
    words: `
词典|ci2 dian3|Wörterbuch
字典|zi4 dian3|Zeichenlexikon
笔记|bi3 ji4|Notizen
铅笔|qian1 bi3|Bleistift
纸|zhi3|Papier
句子|ju4 zi5|Satz
句|ju4|Zählwort für Sätze
页|ye4|Seite
对话|dui4 hua4|Dialog
复习|fu4 xi2|wiederholen (Lernstoff)
练习|lian4 xi2|üben; Übung
练|lian4|trainieren, üben
查|cha2|nachschlagen, prüfen
记|ji4|sich merken; notieren
回答|hui2 da2|antworten
明白|ming2 bai5|verstehen, klar sein
清楚|qing1 chu5|deutlich, klar
难|nan2|schwer, schwierig
容易|rong2 yi4|leicht (Aufgabe)
简单|jian3 dan1|einfach`,
    grammar: [
      {
        title: 'Ergebnis mit 清楚 und 明白',
        body: '听清楚, deutlich gehört. 听明白, verstanden. Ob es überhaupt gelingt, zeigt 得 oder 不 in der Mitte: 听得清楚, 听不清楚.',
      },
      { title: 'Schwer zu tun', body: '难 und 容易 stehen direkt vor dem Verb: 汉字很难写, Zeichen sind schwer zu schreiben.' },
    ],
    sentences: `
这 个 句子 是 什么 意思？|Was bedeutet dieser Satz?
请 打开 书，看 第 二 十 页。|Schlagt bitte Seite 20 auf.
我 每 天 练习 写 汉字。|Ich übe jeden Tag Schriftzeichen.
这 个 词 很 难 记。|Dieses Wort kann man sich schwer merken.
今天 的 作业 很 简单。|Die Hausaufgaben heute sind einfach.
你 可以 查 词典。|Du kannst im Wörterbuch nachschlagen.
我 听 不 清楚，请 再 说 一 次。|Ich verstehe es akustisch nicht, sag es bitte noch einmal.
老师，这 个 问题 我 不 明白。|Ich verstehe diese Frage nicht.
考试 以前 要 复习。|Vor der Prüfung muss man wiederholen.
请 回答 我 的 问题。|Bitte beantworte meine Frage.`,
    dialog: `
安娜|汉语 真 难！这些 字 我 记 不 住。|Chinesisch ist wirklich schwer! Ich kann mir diese Zeichen nicht merken.
李明|你 怎么 练习？|Wie übst du?
安娜|我 看 一 次，写 一 次。|Einmal lesen, einmal schreiben.
李明|一 次 太 少 了！要 每 天 复习 一点儿。|Einmal ist zu wenig! Wiederhole jeden Tag ein bisschen.
安娜|你 学 德语 时 也 这样 吗？|Hast du Deutsch auch so gelernt?
李明|德语 太 难 了，我 没有 学！|Deutsch ist zu schwer, das habe ich nicht gelernt!`,
  },
  {
    title: 'Sprachen verstehen',
    goal: 'Du sprichst über Auslandsstudium und Fortschritt.',
    words: `
语言|yu3 yan2|Sprache
外语|wai4 yu3|Fremdsprache
留学|liu2 xue2|im Ausland studieren
留学生|liu2 xue2 sheng1|Auslandsstudent, Auslandsstudentin
讲|jiang3|erzählen, erklären
声|sheng1|Laut, Ton (kurz)
声音|sheng1 yin1|Stimme, Geräusch
懂得|dong3 de5|begreifen, wissen (wie)
认得|ren4 de5|(wieder)erkennen
了解|liao3 jie3|sich auskennen, kennenlernen
遍|bian4|Mal (von Anfang bis Ende)
难题|nan2 ti2|schwierige Aufgabe
方法|fang1 fa3|Methode
办法|ban4 fa3|Lösung, Ausweg
提高|ti2 gao1|verbessern, erhöhen
必须|bi4 xu1|müssen, unbedingt
忘记|wang4 ji4|vergessen (etwas Gelerntes)
只要|zhi3 yao4|solange, wenn nur`,
    grammar: [
      { title: '次 oder 遍', body: '次 zählt, wie oft. 遍 zählt vollständige Durchgänge: 请再说一遍, sag es bitte noch einmal ganz.' },
      { title: 'Wenn nur … dann', body: '只要 … 就 … nennt eine Bedingung, die genügt: 只要努力，就能学好.' },
    ],
    sentences: `
请 再 说 一 遍。|Bitte wiederhole das noch einmal ganz.
他 是 德国 留学生。|Er ist Austauschstudent aus Deutschland.
我 想 提高 我 的 汉语 水平。|Ich möchte mein Chinesisch verbessern.
学 语言 必须 多 听 多 说。|Beim Sprachenlernen muss man viel hören und sprechen.
只要 努力，就 能 学 好。|Wenn man sich nur anstrengt, schafft man es.
你 有 什么 好 方法？|Hast du eine gute Methode?
我 听见 了 奇怪 的 声音。|Ich habe ein seltsames Geräusch gehört.
我 想 了解 中国 历史。|Ich möchte die Geschichte Chinas kennenlernen.
没有 别的 办法 了。|Es gibt keine andere Lösung mehr.
老师 讲 得 很 清楚。|Der Lehrer erklärt sehr klar.`,
    dialog: `
A|你 是 留学生 吗？汉语 说 得 真 好！|Studierst du hier? Dein Chinesisch ist wirklich gut!
安娜|谢谢！我 每 天 都 练习。|Danke! Ich übe jeden Tag.
A|你 有 什么 方法？我 想 学 外语。|Was ist deine Methode? Ich möchte eine Fremdsprache lernen.
安娜|只要 不 怕 说 错，就 能 提高。|Wenn man nur keine Angst vor Fehlern hat, wird man besser.
A|好！德语 我 会 说 一 句，是 “再见”。|Gut! Einen Satz kann ich auf Deutsch, nämlich „Auf Wiedersehen“.
安娜|你 已经 要 走 了 吗？|Willst du schon gehen?`,
  },
  {
    title: 'Im Büro',
    goal: 'Du nimmst an Besprechungen teil und bittest um freie Tage.',
    words: `
办公室|ban4 gong1 shi4|Büro
办|ban4|erledigen
经理|jing1 li3|Manager, Geschäftsführer
会议|hui4 yi4|Konferenz, Sitzung
开会|kai1 hui4|eine Besprechung haben
参加|can1 jia1|teilnehmen
完成|wan2 cheng2|fertigstellen, erfüllen
结束|jie2 shu4|enden, beenden
重要|zhong4 yao4|wichtig
需要|xu1 yao4|brauchen, nötig sein
应该|ying1 gai1|sollen, sollte
要求|yao1 qiu2|verlangen; Anforderung
同意|tong2 yi4|zustimmen, einverstanden sein
请假|qing3 jia4|um freie Tage bitten
帮助|bang1 zhu4|helfen; Hilfe
解决|jie3 jue2|lösen (Problem)
名单|ming2 dan1|Namensliste`,
    grammar: [
      { title: '应该, 要 und 必须', body: '应该 ist ein Rat: du solltest. 要 ist eine normale Pflicht. 必须 lässt keine Wahl.' },
      { title: '帮, 帮忙, 帮助', body: '帮 im Alltag mit Person, 帮忙 ohne Person, 帮助 förmlicher und auch als Nomen: 谢谢你的帮助.' },
    ],
    sentences: `
经理 正在 开会。|Der Chef ist gerade in einer Besprechung.
你 应该 早 一点儿 告诉 我。|Du hättest es mir früher sagen sollen.
我 想 请假 一 天。|Ich möchte einen Tag frei nehmen.
会议 几 点 结束？|Wann endet die Sitzung?
这 件 事 很 重要。|Diese Sache ist wichtig.
谢谢 你 的 帮助！|Danke für deine Hilfe!
我 不 同意。|Ich bin nicht einverstanden.
问题 已经 解决 了。|Das Problem ist schon gelöst.
你 参加 明天 的 会议 吗？|Nimmst du morgen an der Sitzung teil?
我们 需要 更 多 时间。|Wir brauchen mehr Zeit.`,
    dialog: `
李明|经理，我 明天 想 请假。|Chefin, ich möchte morgen freinehmen.
经理|明天 有 重要 的 会议，你 必须 参加。|Morgen ist eine wichtige Sitzung, da musst du dabei sein.
李明|会议 几 点 开始？|Wann fängt sie an?
经理|八 点 开始，八 点 半 结束。|Um acht, um halb neun ist sie zu Ende.
李明|那么，我 八 点 半 开始 休息，可以 吗？|Dann mache ich ab halb neun frei, geht das?`,
  },
  {
    title: 'Handy, Mail und Karte',
    goal: 'Du verschickst Nachrichten und bezahlst mit Karte.',
    words: `
用|yong4|benutzen; mit
发|fa1|senden
收到|shou1 dao4|erhalten
邮件|you2 jian4|E-Mail
邮箱|you2 xiang1|E-Mail-Postfach
信|xin4|Brief
号码|hao4 ma3|Nummer
笔记本|bi3 ji4 ben3|Notizbuch; Laptop
耳机|er3 ji1|Kopfhörer
开机|kai1 ji1|einschalten (Gerät)
关机|guan1 ji1|ausschalten (Gerät)
网站|wang3 zhan4|Website
关注|guan1 zhu4|folgen (online); aufmerksam verfolgen
新闻|xin1 wen2|Nachrichten
报纸|bao4 zhi3|Zeitung
卡|ka3|Karte
银行卡|yin2 hang2 ka3|Bankkarte
信用卡|xin4 yong4 ka3|Kreditkarte`,
    grammar: [
      { title: '用 nennt das Werkzeug', body: 'Das Mittel steht vor der Handlung: 用手机买票, mit dem Handy Karten kaufen.' },
      {
        title: 'Erreicht: 到 nach dem Verb',
        body: '收到, erhalten. 看到, gesehen. 找到, gefunden. 到 zeigt, dass es geklappt hat. Verneint: 没有收到.',
      },
    ],
    sentences: `
你 收到 我 的 邮件 了 吗？|Hast du meine E-Mail bekommen?
可以 用 信用卡 吗？|Kann ich mit Kreditkarte zahlen?
你 的 手机 号码 是 多少？|Wie ist deine Handynummer?
我 把 照片 发 给 你。|Ich schicke dir das Foto.
他 每 天 看 新闻。|Er schaut jeden Tag Nachrichten.
上课 时 请 关机。|Schaltet im Unterricht bitte die Handys aus.
我 找 到 耳机 了。|Ich habe die Kopfhörer gefunden.
爷爷 喜欢 看 报纸。|Großvater liest gern Zeitung.
我 用 手机 买 票。|Ich kaufe die Karten mit dem Handy.`,
    dialog: `
安娜|你 收到 我 的 邮件 了 吗？|Hast du meine E-Mail bekommen?
李明|没有。你 发 到 哪 个 邮箱 了？|Nein. An welches Postfach hast du sie geschickt?
安娜|这 个。|An dieses.
李明|这 是 我 奶奶 的 邮箱！|Das ist das Postfach meiner Oma!
安娜|啊！她 给 我 回 了 邮件：“欢迎 来 做客！”|Oh! Sie hat geantwortet: „Komm uns gern besuchen!“`,
  },
  {
    title: 'Krank und wieder gesund',
    goal: 'Du beruhigst jemanden und gibst Ratschläge.',
    words: `
病人|bing4 ren2|Patient, Patientin
感冒|gan3 mao4|Erkältung; erkältet sein
发烧|fa1 shao1|Fieber haben
检查|jian3 cha2|untersuchen, kontrollieren
住院|zhu4 yuan4|ins Krankenhaus kommen, dort liegen
出院|chu1 yuan4|aus dem Krankenhaus entlassen werden
健康|jian4 kang1|gesund; Gesundheit
锻炼|duan4 lian4|(den Körper) trainieren
照顾|zhao4 gu5|sich kümmern um
担心|dan1 xin1|sich Sorgen machen
放心|fang4 xin1|beruhigt sein
感到|gan3 dao4|fühlen, empfinden
急|ji2|eilig, dringend
着急|zhao2 ji2|nervös, in Sorge sein
身边|shen1 bian1|an jemandes Seite
差|cha4|schlecht; fehlen
注意|zhu4 yi4|achten auf
不用|bu4 yong4|nicht nötig
怎么办|zen3 me5 ban4|was tun?`,
    grammar: [
      {
        title: '不用 ist das Gegenteil von 要',
        body: 'Nicht nötig heißt 不用, nicht 不要. 不用谢, kein Dank nötig. 不要说话 wäre ein Verbot.',
      },
      { title: 'Es fehlt: 差', body: '差五分八点 ist fünf vor acht, wörtlich „es fehlen fünf Minuten an acht“.' },
    ],
    sentences: `
我 感冒 了，还 有点儿 发烧。|Ich bin erkältet und habe etwas Fieber.
别 担心，我 很 好。|Keine Sorge, mir geht es gut.
不用 着急，还 有 时间。|Kein Stress, wir haben noch Zeit.
医生 给 病人 检查 身体。|Der Arzt untersucht den Patienten.
你 要 注意 身体。|Pass auf deine Gesundheit auf.
奶奶 明天 出院。|Großmutter wird morgen entlassen.
我 每 天 锻炼 半 个 小时。|Ich trainiere jeden Tag eine halbe Stunde.
现在 差 五 分 八 点。|Es ist fünf vor acht.
谁 照顾 孩子？|Wer kümmert sich um das Kind?
护照 丢 了，怎么办？|Der Pass ist weg, was tun?`,
    dialog: `
妈妈|喂，你 的 声音 怎么 这么 奇怪？|Hallo, warum klingst du so seltsam?
李明|我 感冒 了，不用 担心。|Ich bin erkältet, mach dir keine Sorgen.
妈妈|发烧 吗？去 医院 检查 了 吗？|Hast du Fieber? Warst du im Krankenhaus zur Untersuchung?
李明|妈妈，我 很 好 ……|Mama, mir geht es gut …
妈妈|我 已经 在 高铁 上 了，三 个 小时 以后 到！|Ich sitze schon im Zug und bin in drei Stunden da!`,
  },
  {
    title: 'Wettkampf',
    goal: 'Du erzählst von einem Spiel und vom Durchhalten.',
    words: `
比赛|bi3 sai4|Wettkampf, Spiel
运动会|yun4 dong4 hui4|Sportfest
运动员|yun4 dong4 yuan2|Sportler, Sportlerin
网球|wang3 qiu2|Tennis
羽毛球|yu3 mao2 qiu2|Federball, Badminton
球场|qiu2 chang3|Spielfeld, Sportplatz
体育馆|ti3 yu4 guan3|Sporthalle
得分|de2 fen1|Punkte machen
得到|de2 dao4|bekommen, erlangen
坚持|jian1 chi2|durchhalten, dranbleiben
机会|ji1 hui4|Gelegenheit, Chance
最好|zui4 hao3|am besten
最后|zui4 hou4|zuletzt, letzter
终于|zhong1 yu2|endlich
分开|fen1 kai1|trennen`,
    grammar: [
      { title: 'Endlich: 终于 … 了', body: '终于 steht vor dem Verb, am Ende folgt meist 了: 我终于懂了, endlich habe ich es verstanden.' },
      { title: '最好 als Rat', body: '你最好早一点儿睡: Du solltest am besten früher schlafen. Klingt freundlicher als 应该.' },
    ],
    sentences: `
今天 晚上 有 足球 比赛。|Heute Abend ist ein Fußballspiel.
我 终于 找 到 了！|Endlich habe ich es gefunden!
你 最好 早 一点儿 出发。|Du brichst am besten etwas früher auf.
他 每 天 坚持 跑步。|Er bleibt dran und joggt jeden Tag.
这 是 最后 一 次 机会。|Das ist die letzte Chance.
你 想 打 网球 还是 羽毛球？|Möchtest du Tennis oder Badminton spielen?
她 是 有名 的 运动员。|Sie ist eine berühmte Sportlerin.
我们 在 体育馆 打 篮球。|Wir spielen in der Sporthalle Basketball.
她 得到 了 一 个 好 机会。|Sie hat eine gute Chance bekommen.`,
    dialog: `
李明|昨天 的 比赛 你 看 了 吗？|Hast du das Spiel gestern gesehen?
安娜|看 了 一半，太 晚 了，我 就 睡觉 了。|Die Hälfte, es war zu spät, da bin ich schlafen gegangen.
李明|最后 五 分钟 最 有意思！|Die letzten fünf Minuten waren am spannendsten!
安娜|他们 终于 得分 了 吗？|Haben sie endlich Punkte gemacht?
李明|没有，球场 的 灯 坏 了！|Nein, das Flutlicht ist ausgefallen!`,
  },
  {
    title: 'Kultur und Unterhaltung',
    goal: 'Du erzählst, wofür du dich interessierst.',
    words: `
音乐|yin1 yue4|Musik
节目|jie2 mu4|Sendung, Programmpunkt
表演|biao3 yan3|aufführen; Vorstellung
晚会|wan3 hui4|Abendveranstaltung, Gala
画家|hua4 jia1|Maler, Malerin
故事|gu4 shi5|Geschichte (Erzählung)
兴趣|xing4 qu4|Interesse
感兴趣|gan3 xing4 qu4|sich interessieren
文化|wen2 hua4|Kultur
游戏|you2 xi4|Spiel
图书馆|tu2 shu1 guan3|Bibliothek
名人|ming2 ren2|Berühmtheit
喜爱|xi3 ai4|gernhaben, schätzen
难听|nan2 ting1|hässlich klingend
国家|guo2 jia1|Land, Staat
世界|shi4 jie4|Welt
关于|guan1 yu2|über, betreffend
有关|you3 guan1|zusammenhängen mit`,
    grammar: [
      { title: 'Interesse mit 对', body: '我对历史感兴趣: Das, was dich interessiert, steht mit 对 davor. Verneint: 我对历史不感兴趣.' },
      { title: '故事 oder 历史', body: 'Im Deutschen heißt beides „Geschichte“. 故事 wird erzählt, 历史 ist wirklich passiert.' },
    ],
    sentences: `
我 对 中国 文化 很 感兴趣。|Ich interessiere mich sehr für chinesische Kultur.
奶奶 给 我 讲 了 一 个 故事。|Oma hat mir eine Geschichte erzählt.
你 喜欢 听 什么 音乐？|Welche Musik hörst du gern?
这 是 一 本 关于 动物 的 书。|Das ist ein Buch über Tiere.
晚会 的 节目 很 有意思。|Das Programm des Abends ist interessant.
他 玩 游戏 玩 到 很 晚。|Er spielt bis spät in die Nacht.
我 在 图书馆 看 书。|Ich lese in der Bibliothek.
世界 上 有 多少 个 国家？|Wie viele Länder gibt es auf der Welt?
他 唱 歌 很 难听。|Er singt schrecklich.`,
    dialog: `
安娜|明天 学校 有 晚会，你 表演 什么？|Morgen ist der Schulabend, was führst du auf?
李明|我 唱 歌。|Ich singe.
安娜|你 唱 得 怎么样？|Wie gut singst du?
李明|我 的 邻居 都 很 感兴趣，经常 来 我 家 门口。|Meine Nachbarn sind sehr interessiert, sie stehen oft vor meiner Tür.
安娜|他们 说 什么？|Was sagen sie?
李明|“请 安静！”|„Ruhe, bitte!“`,
  },
  {
    title: 'Gefühle und Irrtümer',
    goal: 'Du sagst, was du fühlst, denkst und fälschlich dachtest.',
    words: `
开心|kai1 xin1|fröhlich, glücklich
生气|sheng1 qi4|sich ärgern, wütend sein
难过|nan2 guo4|traurig
哭|ku1|weinen
满意|man3 yi4|zufrieden
心里|xin1 li5|im Herzen, innerlich
相信|xiang1 xin4|glauben, vertrauen
愿意|yuan4 yi4|bereit sein, gern wollen
习惯|xi2 guan4|gewöhnt sein; Gewohnheit
突然|tu1 ran2|plötzlich
发现|fa1 xian4|entdecken, bemerken
发生|fa1 sheng1|geschehen
以为|yi3 wei2|(fälschlich) gedacht haben
认为|ren4 wei2|der Meinung sein
其实|qi2 shi2|eigentlich, in Wirklichkeit
当然|dang1 ran2|natürlich
关心|guan1 xin1|Anteil nehmen, sich kümmern
关系|guan1 xi5|Beziehung, Verhältnis`,
    grammar: [
      {
        title: '以为 ist ein Irrtum',
        body: '我以为你是老师: Ich dachte, du wärst Lehrer (bist du aber nicht). Für eine echte Meinung nimmst du 认为 oder 觉得.',
      },
      {
        title: 'Sauer auf jemanden',
        body: 'Anders als im Deutschen kommt die Person dazwischen oder nach vorn: 生我的气, sauer auf mich sein.',
      },
    ],
    sentences: `
我 以为 你 是 中国 人。|Ich dachte, du wärst Chinese.
你 为什么 生气？|Warum bist du wütend?
孩子 突然 哭 了。|Das Kind fing plötzlich an zu weinen.
我 相信 你。|Ich glaube dir.
其实 我 不 喜欢 咖啡。|Eigentlich mag ich keinen Kaffee.
发生 了 什么 事？|Was ist passiert?
你 习惯 这儿 的 天气 了 吗？|Hast du dich an das Wetter hier gewöhnt?
我 发现 手机 不见 了。|Ich habe bemerkt, dass mein Handy weg ist.
你 愿意 帮 我 吗？|Bist du bereit, mir zu helfen?
当然 可以！|Natürlich geht das!`,
    dialog: `
李明|安娜，你 生气 了 吗？|Anna, bist du sauer?
安娜|没有，我 很 难过。我 以为 你 忘 了 我 的 生日。|Nein, ich bin traurig. Ich dachte, du hättest meinen Geburtstag vergessen.
李明|当然 没有 忘！其实 大家 都 在 外面 等 你。|Natürlich nicht! In Wirklichkeit warten alle draußen auf dich.
安娜|真 的 吗？我 太 开心 了！|Wirklich? Ich freue mich so!
李明|别 哭，快 来 吃 蛋糕！|Nicht weinen, komm schnell Kuchen essen!`,
  },
  {
    title: 'Feste feiern',
    goal: 'Du verabredest dich und erzählst von Feiertagen.',
    words: `
节|jie2|Fest; Unterrichtsstunde
节日|jie2 ri4|Feiertag
过节|guo4 jie2|einen Feiertag begehen
新年|xin1 nian2|Neujahr
结婚|jie2 hun1|heiraten
出生|chu1 sheng1|geboren werden
见面|jian4 mian4|sich treffen
聊|liao2|plaudern
聊天儿|liao2 tianr1|sich unterhalten
常|chang2|oft
常常|chang2 chang2|häufig
总|zong3|immer; insgesamt
总是|zong3 shi4|ständig, immer
一定|yi1 ding4|bestimmt, unbedingt
一块儿|yi1 kuair4|gemeinsam
咱们|zan2 men5|wir (du und ich)
好多|hao3 duo1|ziemlich viele
然后|ran2 hou4|danach, dann`,
    grammar: [
      { title: '咱们 schließt dich ein', body: '咱们 meint immer dich und mich. 我们 kann den Angesprochenen auch ausschließen.' },
      {
        title: 'Verben, die sich trennen lassen',
        body: '见面 und 结婚 enthalten schon ihr Objekt. „Ich treffe dich“ heißt deshalb 我跟你见面, nicht 我见面你. Dauer kommt in die Mitte: 聊了一会儿天儿.',
      },
    ],
    sentences: `
新年 快乐！|Frohes neues Jahr!
他们 明年 结婚。|Sie heiraten nächstes Jahr.
咱们 几 点 见面？|Wann treffen wir uns?
你 一定 要 来！|Du musst unbedingt kommen!
我 常常 跟 朋友 聊天儿。|Ich unterhalte mich oft mit Freunden.
他 总是 迟到。|Er kommt ständig zu spät.
我们 吃 饭，然后 去 看 电影。|Wir essen und gehen danach ins Kino.
中国 有 好多 节日。|China hat ziemlich viele Feiertage.
我 是 在 德国 出生 的。|Ich bin in Deutschland geboren.`,
    dialog: `
李明|新年 咱们 一块儿 过 吧！|Feiern wir Neujahr gemeinsam!
安娜|好 啊！我们 干 什么？|Gern! Was machen wir?
李明|吃 饺子，聊天儿，然后 看 晚会。|Teigtaschen essen, plaudern und danach die Gala schauen.
安娜|你 家人 会 问 我 什么 问题？|Was wird mich deine Familie fragen?
李明|他们 总是 问：“你 什么 时候 结婚？”|Sie fragen immer: „Wann heiratest du?“
安娜|那么，我 吃 饺子，不 说话！|Dann esse ich Teigtaschen und sage nichts!`,
  },
  {
    title: 'Sätze verbinden',
    goal: 'Du verknüpfst Gedanken: nicht nur, wenn, außer, oder.',
    words: `
不但|bu4 dan4|nicht nur
而且|er2 qie3|sondern auch, außerdem
如果|ru2 guo3|wenn, falls
的话|de5 hua4|falls (am Satzende)
除了|chu2 le5|außer, neben
以外|yi3 wai4|außer (am Ende)
可是|ke3 shi4|aber, jedoch
或|huo4|oder (schriftlich)
或者|huo4 zhe3|oder (in Aussagen)
为|wei4|für
为了|wei4 le5|um zu, damit
只有|zhi3 you3|nur, nur wenn
只能|zhi3 neng2|nur können
只是|zhi3 shi4|nur, bloß
先|xian1|zuerst
又|you4|schon wieder; und auch
一边|yi1 bian1|eine Seite; gleichzeitig`,
    grammar: [
      {
        title: 'Paare, die zusammengehören',
        body: '不但 … 而且 …, nicht nur … sondern auch. 如果 … 的话，就 …, falls … dann. 除了 … 以外，都 …, alle außer. 先 … 然后 …, zuerst … dann.',
      },
      { title: '或者 oder 还是', body: '还是 in Fragen, 或者 in Aussagen: 你喝茶还是咖啡？ 茶或者咖啡都可以.' },
      { title: 'Zwei Dinge gleichzeitig', body: '一边吃饭，一边看电视: beim Essen fernsehen. Beide Teile brauchen ein Verb.' },
    ],
    sentences: `
她 不但 聪明，而且 很 努力。|Sie ist nicht nur klug, sondern auch fleißig.
如果 下雨 的话，我们 就 不 去。|Falls es regnet, gehen wir nicht.
除了 他 以外，大家 都 来 了。|Alle außer ihm sind gekommen.
我 一边 吃 饭，一边 看 电视。|Ich esse und sehe dabei fern.
先 洗 手，然后 吃 饭。|Erst Hände waschen, dann essen.
茶 或者 咖啡 都 可以。|Tee oder Kaffee, beides ist recht.
他 又 迟到 了。|Er ist schon wieder zu spät.
为了 健康，他 每 天 跑步。|Für die Gesundheit joggt er jeden Tag.
我 只有 十 块 钱。|Ich habe nur zehn Yuan.
我 想 去，可是 没有 时间。|Ich möchte gehen, habe aber keine Zeit.`,
    dialog: `
安娜|如果 你 有 很 多 钱 的话，你 想 干 什么？|Was würdest du tun, wenn du viel Geld hättest?
李明|先 买 一 个 大 房子，然后 去 世界 旅游。|Erst ein großes Haus kaufen, dann um die Welt reisen.
安娜|除了 旅游 以外 呢？|Und außer Reisen?
李明|一边 旅游，一边 吃！|Beim Reisen essen!
安娜|你 不但 爱 玩，而且 更 爱 吃！|Du bist nicht nur gern unterwegs, du isst noch lieber!`,
  },
  {
    title: 'Vergleichen und einschätzen',
    goal: 'Du schätzt Mengen und beschreibst Unterschiede.',
    words: `
不同|bu4 tong2|verschieden; Unterschied
差不多|cha4 bu5 duo1|fast gleich, ungefähr
大概|da4 gai4|ungefähr, wahrscheinlich
几乎|ji1 hu1|beinahe
极|ji2|äußerst
常见|chang2 jian4|häufig vorkommend
常用|chang2 yong4|häufig benutzt
其他|qi2 ta1|andere, übrige
别人|bie2 ren5|andere Leute
种|zhong3|Art, Sorte
主要|zhu3 yao4|hauptsächlich
以上|yi3 shang4|über, mehr als
以下|yi3 xia4|unter, weniger als
子|zi5|Nachsilbe für Nomen
中|zhong1|Mitte; in, unter
员|yuan2|Mitglied (in Zusammensetzungen)
有用|you3 yong4|nützlich
比如|bi3 ru2|zum Beispiel
怎样|zen3 yang4|wie, auf welche Art`,
    grammar: [
      { title: 'Ungefähr sagen', body: '大概 steht vor der Zahl: 大概三十个人. 以上 und 以下 stehen dahinter: 十岁以上, ab zehn Jahren.' },
      { title: 'Äußerst … 极了', body: '极了 steht hinter dem Adjektiv: 好极了！ Großartig!' },
    ],
    sentences: `
大概 有 三 十 个 人。|Es sind ungefähr dreißig Leute.
好 极 了！|Großartig!
这 两 种 茶 有 什么 不同？|Was ist der Unterschied zwischen diesen zwei Teesorten?
他们 两 个 人 差不多 高。|Die beiden sind etwa gleich groß.
这 是 很 常用 的 词。|Das ist ein sehr gebräuchliches Wort.
我 几乎 每 天 都 喝 咖啡。|Ich trinke fast jeden Tag Kaffee.
不要 拿 别人 的 东西。|Nimm nicht die Sachen anderer Leute.
我 喜欢 水果，比如 苹果 和 香蕉。|Ich mag Obst, zum Beispiel Äpfel und Bananen.
这 本 词典 很 有用。|Dieses Wörterbuch ist nützlich.
六 岁 以下 的 孩子 不用 买 票。|Kinder unter sechs brauchen keine Karte.`,
    dialog: `
安娜|这 两 种 茶 有 什么 不同？|Was ist der Unterschied zwischen den zwei Tees?
A|这 种 一 斤 五 十 块，那 种 一 斤 五 百 块。|Der hier kostet 50 Yuan pro Pfund, der dort 500.
安娜|我 尝 一下 …… 差不多 啊！|Ich probiere mal … fast gleich!
A|当然 不同！比如，颜色 ……|Natürlich verschieden! Zum Beispiel die Farbe …
安娜|颜色 也 一样。我 买 五 十 块 的！|Die Farbe ist auch gleich. Ich nehme den für fünfzig!`,
  },
  {
    title: 'Passiv mit 被',
    goal: 'Du sagst, was jemandem passiert ist und was sich ergeben hat.',
    words: `
被|bei4|von (Passiv)
借|jie4|leihen, ausleihen
选|xuan3|wählen, aussuchen
选择|xuan3 ze2|auswählen; Wahl
该|gai1|sollte, an der Reihe sein
行|xing2|in Ordnung; geht
不行|bu4 xing2|geht nicht
可|ke3|aber; wirklich (betont)
直到|zhi2 dao4|bis
一直|yi1 zhi2|die ganze Zeit; geradeaus
遇到|yu4 dao4|(zufällig) treffen; auf etwas stoßen
遇见|yu4 jian4|jemandem begegnen
受|shou4|erleiden, erhalten
受到|shou4 dao4|erfahren, erhalten
起|qi3|aufstehen; beginnen
面前|mian4 qian2|vor (jemandem)
看来|kan4 lai2|es sieht so aus, als
封|feng1|Zählwort für Briefe`,
    grammar: [
      {
        title: 'Das Passiv mit 被',
        body: 'Wer etwas erleidet, steht vorn: 手机被他拿走了, das Handy wurde von ihm mitgenommen. Der Täter darf fehlen: 手机被拿走了. Oft geht es um etwas Unerfreuliches.',
      },
      {
        title: '把 und 被 sind Spiegelbilder',
        body: '他把蛋糕吃了, er hat den Kuchen gegessen. 蛋糕被他吃了, der Kuchen wurde von ihm gegessen.',
      },
    ],
    sentences: `
蛋糕 被 他 吃 完 了。|Der Kuchen wurde von ihm aufgegessen.
我 的 自行车 被 朋友 借 走 了。|Mein Fahrrad hat sich ein Freund ausgeliehen.
我 可以 借 你 的 笔 吗？|Darf ich mir deinen Stift leihen?
一直 往 前 走。|Geh immer geradeaus.
我 在 路上 遇见 了 老师。|Ich bin unterwegs dem Lehrer begegnet.
时间 不 早 了，该 睡觉 了。|Es ist spät, Zeit zu schlafen.
现在 走，行 吗？|Jetzt gehen, geht das?
你 选 哪 一 个？|Welches wählst du?
看来 要 下雨 了。|Es sieht nach Regen aus.
他 收到 了 一 封 信。|Er hat einen Brief erhalten.`,
    dialog: `
李明|我 的 蛋糕 呢？|Wo ist mein Kuchen?
安娜|可能 被 猫 吃 了。|Vielleicht hat ihn die Katze gefressen.
李明|猫 一直 在 我 身边 睡觉。|Die Katze hat die ganze Zeit neben mir geschlafen.
安娜|那么，可能 被 别人 拿 走 了。|Dann hat ihn vielleicht jemand mitgenommen.
李明|看来 是 的。你 嘴 边 是 什么？|Sieht so aus. Was hast du da am Mund?`,
  },
  {
    title: 'Leben in Bewegung',
    goal: 'Du verstehst einen zusammenhängenden Text über Annas Zeit in China.',
    words: `
生活|sheng1 huo2|Leben; leben
影响|ying3 xiang3|beeinflussen; Einfluss
发展|fa1 zhan3|sich entwickeln; Entwicklung
根据|gen1 ju4|gemäß, auf Grundlage von
来自|lai2 zi4|stammen aus
后来|hou4 lai2|später, danach (Vergangenheit)
服务|fu2 wu4|bedienen; Service
段|duan4|Abschnitt, Zeitspanne`,
    grammar: [
      {
        title: '后来 oder 然后',
        body: '后来 erzählt nur Vergangenes: 后来他走了, später ging er. 然后 reiht Schritte auf, auch in der Zukunft.',
      },
      {
        title: 'Dauer bis heute: zweimal 了',
        body: '我学了两年汉语: Ich habe zwei Jahre gelernt (abgeschlossen). 我学了两年汉语了: Ich lerne seit zwei Jahren und lerne weiter.',
      },
    ],
    sentences: `
我 学 了 两 年 汉语 了。|Ich lerne seit zwei Jahren Chinesisch.
我 来自 德国。|Ich stamme aus Deutschland.
这 个 城市 发展 得 很 快。|Diese Stadt entwickelt sich schnell.
这 本 书 对 我 影响 很 大。|Dieses Buch hat mich stark beeinflusst.
这儿 的 服务 不错。|Der Service hier ist gut.
后来 他们 结婚 了。|Später haben sie geheiratet.
我 很 喜欢 现在 的 生活。|Ich mag mein jetziges Leben sehr.`,
    dialog: `
安娜|我 来自 德国，在 中国 生活 了 两 年 了。|Ich komme aus Deutschland und lebe seit zwei Jahren in China.
安娜|刚 来 的 时候，我 几乎 听 不 懂，也 不 习惯 这儿 的 生活。|Als ich gerade angekommen war, verstand ich fast nichts und war das Leben hier nicht gewohnt.
安娜|后来 我 遇到 了 很 多 热情 的 人，他们 对 我 影响 很 大。|Später traf ich viele herzliche Menschen, die mich stark geprägt haben.
安娜|邻居 阿姨 教 我 做饭，同事 带 我 去 看 比赛。|Die Nachbarin brachte mir Kochen bei, Kollegen nahmen mich zu Wettkämpfen mit.
安娜|如果 没有 他们 的 帮助，我 的 汉语 不 会 提高 得 这么 快。|Ohne ihre Hilfe wäre mein Chinesisch nicht so schnell besser geworden.
安娜|有的 人 问 我：“汉语 难 吗？”我 总是 回答：“难，可是 越 学 越 有意思！”|Manche fragen mich: „Ist Chinesisch schwer?“ Ich antworte immer: „Schwer, aber je mehr man lernt, desto interessanter wird es!“`,
  },
]
