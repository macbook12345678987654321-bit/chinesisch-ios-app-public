// Kursinhalt HSK 1 (Lehrplan 2025/26). Handgeschrieben.
// words:     Hanzi|Pinyin mit Tonziffern (5 = neutral)|Deutsch   ("+" = Zusatzwort außerhalb der HSK-Liste)
// sentences: durch Leerzeichen in Wörter getrennt|Deutsch
// dialog:    Sprecher|Satz|Deutsch
// tests/content.test.ts prüft, dass Sätze nur bereits eingeführte Wörter benutzen.

/** Eigennamen: überall erlaubt, werden erklärt, aber nicht abgefragt. */
export const NAMES = `
安娜|an1 na4|Anna (Name)
李明|li3 ming2|Li Ming (Name)
李|li3|Li (Nachname)
王|wang2|Wang (Nachname)
北京|bei3 jing1|Peking`

export const RAW_UNITS = [
  {
    title: 'Hallo und Tschüss',
    goal: 'Du begrüßt jemanden, bedankst und entschuldigst dich.',
    words: `
你|ni3|du
好|hao3|gut
+你好|ni3 hao3|Hallo
您|nin2|Sie (höflich)
们|men5|Mehrzahl-Endung für Personen
你们|ni3 men5|ihr
谢谢|xie4 xie5|danke
不客气|bu4 ke4 qi5|gern geschehen
对不起|dui4 bu5 qi3|Entschuldigung
没关系|mei2 guan1 xi5|macht nichts
请|qing3|bitte
再|zai4|wieder, noch einmal
见|jian4|sehen, treffen
再见|zai4 jian4|auf Wiedersehen`,
    grammar: [
      {
        title: 'Vier Töne und ein neutraler',
        body: 'Jede Silbe hat eine feste Melodie. Ton 1 bleibt hoch (mā), Ton 2 steigt wie bei „Ja?“ (má), Ton 3 bleibt tief (mǎ), Ton 4 fällt wie bei „Nein!“ (mà). Der neutrale Ton ist kurz und unbetont (ma). Ein anderer Ton ist ein anderes Wort: 买 mǎi heißt kaufen, 卖 mài verkaufen.',
      },
      {
        title: 'Zwei dritte Töne hintereinander',
        body: 'Folgen zwei dritte Töne aufeinander, wird der erste wie Ton 2 gesprochen. Geschrieben nǐ hǎo, gesprochen ní hǎo. Das Pinyin ändert sich dabei nicht.',
      },
    ],
    sentences: `
你好！|Hallo!
您 好！|Guten Tag! (höflich)
你们 好！|Hallo zusammen!
谢谢 你！|Danke dir!
谢谢 您！|Ich danke Ihnen!`,
    dialog: `
A|你好！|Hallo!
B|您 好！|Guten Tag!
A|对不起！|Entschuldigung!
B|没关系。|Macht nichts.
A|谢谢 您！|Vielen Dank!
B|不客气。再见！|Gern geschehen. Auf Wiedersehen!`,
  },
  {
    title: 'Wer bist du?',
    goal: 'Du stellst dich vor und fragst nach Name und Herkunft.',
    words: `
我|wo3|ich
是|shi4|sein (bin, bist, ist …)
不|bu4|nicht, nein
叫|jiao4|heißen
什么|shen2 me5|was
名字|ming2 zi5|Name
吗|ma5|Fragewort am Satzende
呢|ne5|und …? (Rückfrage)
他|ta1|er
她|ta1|sie (Einzahl)
谁|shei2|wer
人|ren2|Mensch, Person
国|guo2|Land
中国|zhong1 guo2|China
+德国|de2 guo2|Deutschland
哪|na3|welcher, welche
也|ye3|auch`,
    grammar: [
      {
        title: 'Verben beugen sich nicht',
        body: '是 bleibt immer 是: 我是, 你是, 他是. Es gibt keine Endungen und keine Zeitformen am Verb.',
      },
      {
        title: 'Fragen mit 吗',
        body: 'Aus einer Aussage wird eine Ja-Nein-Frage, indem du 吗 anhängst. Anders als im Deutschen bleibt die Wortstellung gleich: 你是德国人。→ 你是德国人吗？',
      },
      {
        title: 'Fragewörter bleiben an ihrem Platz',
        body: 'Das Fragewort steht dort, wo die Antwort stehen würde. 我叫安娜 → 你叫什么？ Wörtlich: „Du heißt was?“ Ein 吗 kommt dann nicht dazu.',
      },
      { title: '不 wechselt den Ton', body: 'Vor einem vierten Ton wird 不 bù zu bú: 不是 klingt wie bú shì.' },
    ],
    sentences: `
我 是 德国 人。|Ich bin Deutsche(r).
你 叫 什么 名字？|Wie heißt du?
我 叫 安娜。|Ich heiße Anna.
他 是 谁？|Wer ist er?
她 不 是 中国 人。|Sie ist keine Chinesin.
你 是 德国 人 吗？|Bist du Deutsche(r)?
他 也 是 中国 人。|Er ist auch Chinese.
你 是 哪 国 人？|Aus welchem Land kommst du?`,
    dialog: `
李明|你好！你 叫 什么 名字？|Hallo! Wie heißt du?
安娜|我 叫 安娜。你 呢？|Ich heiße Anna. Und du?
李明|我 叫 李明。你 是 哪 国 人？|Ich heiße Li Ming. Aus welchem Land kommst du?
安娜|我 是 德国 人。你 是 中国 人 吗？|Ich bin Deutsche. Bist du Chinese?
李明|是，我 是 中国 人。|Ja, ich bin Chinese.`,
  },
  {
    title: 'Zahlen und Alter',
    goal: 'Du zählst bis 99 und sagst, wie alt du bist.',
    words: `
零|ling2|null
一|yi1|eins
二|er4|zwei
三|san1|drei
四|si4|vier
五|wu3|fünf
六|liu4|sechs
七|qi1|sieben
八|ba1|acht
九|jiu3|neun
十|shi2|zehn
两|liang3|zwei (beim Zählen von Dingen)
几|ji3|wie viele (bis etwa 10)
个|ge4|Zählwort (allgemein)
岁|sui4|Jahre alt
多|duo1|viel; mehr als`,
    grammar: [
      {
        title: 'Zahlen sind Baukästen',
        body: 'Bis 99 brauchst du nur zehn Wörter: 二十 ist zwei-zehn (20), 二十五 ist zwei-zehn-fünf (25). Anders als im Deutschen kommt der Zehner immer zuerst.',
      },
      {
        title: 'Zählwörter',
        body: 'Zwischen Zahl und Ding steht ein Zählwort, ähnlich wie „drei Blatt Papier“. 个 passt fast immer: 三个人, drei Personen.',
      },
      { title: '二 oder 两', body: 'Beim Abzählen und in Zahlen sagst du 二. Vor einem Zählwort sagst du 两: 两个人, zwei Personen.' },
      { title: 'Alter ohne „sein“', body: 'Beim Alter entfällt 是: 我十岁, wörtlich „ich zehn Jahre“.' },
    ],
    sentences: `
你 几 岁？|Wie alt bist du? (zu Kindern)
我 十 岁。|Ich bin zehn Jahre alt.
他 二 十 五 岁。|Er ist 25 Jahre alt.
两 个 人|zwei Personen
三 个 中国 人|drei Chinesen
他 九 岁，我 也 九 岁。|Er ist neun, ich bin auch neun.
她 三 十 多 岁。|Sie ist über dreißig.`,
    dialog: `
A|你 几 岁？|Wie alt bist du?
B|我 八 岁。你 呢？|Ich bin acht. Und du?
A|我 也 八 岁！他 呢？|Ich bin auch acht! Und er?
B|他 不 是 八 岁，他 十 二 岁。|Er ist nicht acht, er ist zwölf.`,
  },
  {
    title: 'Familie',
    goal: 'Du erzählst, wer zu deiner Familie gehört.',
    words: `
家|jia1|Familie, Zuhause
家人|jia1 ren2|Familienangehörige
爸爸|ba4 ba5|Papa
妈妈|ma1 ma5|Mama
哥哥|ge1 ge5|älterer Bruder
姐姐|jie3 jie5|ältere Schwester
弟弟|di4 di5|jüngerer Bruder
妹妹|mei4 mei5|jüngere Schwester
有|you3|haben; es gibt
没有|mei2 you3|nicht haben; es gibt nicht
的|de5|Partikel für Besitz
和|he2|und (zwischen Nomen)
孩子|hai2 zi5|Kind
儿子|er2 zi5|Sohn
女儿|nü3 er2|Tochter
口|kou3|Zählwort für Familienmitglieder; Mund`,
    grammar: [
      {
        title: 'Besitz mit 的',
        body: '我的 heißt mein, 他的 heißt sein. 的 verbindet Besitzer und Besitz: 李明的姐姐, die Schwester von Li Ming. Bei engen Beziehungen darf 的 wegfallen: 我妈妈.',
      },
      { title: '有 wird mit 没 verneint', body: '不有 gibt es nicht. Es heißt immer 没有: 我没有哥哥.' },
      {
        title: 'Älter oder jünger zählt',
        body: 'Für „Bruder“ allein gibt es kein einfaches Wort. Du musst dich entscheiden: 哥哥 ist älter, 弟弟 jünger als du.',
      },
      {
        title: '和 verbindet nur Nomen',
        body: '爸爸和妈妈 ist richtig. Ganze Sätze verbindest du nicht mit 和, sondern mit Komma oder 也.',
      },
    ],
    sentences: `
你 家 有 几 口 人？|Wie viele Personen seid ihr in der Familie?
我 家 有 四 口 人。|Wir sind vier in der Familie.
我 有 一 个 姐姐。|Ich habe eine ältere Schwester.
我 没有 哥哥。|Ich habe keinen älteren Bruder.
他 是 我 的 弟弟。|Er ist mein jüngerer Bruder.
你 有 孩子 吗？|Hast du Kinder?
我 有 两 个 儿子 和 一 个 女儿。|Ich habe zwei Söhne und eine Tochter.`,
    dialog: `
安娜|你 家 有 几 口 人？|Wie viele seid ihr in der Familie?
李明|我 家 有 五 口 人：爸爸、妈妈、哥哥、妹妹 和 我。你 呢？|Wir sind fünf: Papa, Mama, mein großer Bruder, meine kleine Schwester und ich. Und du?
安娜|我 家 有 三 口 人。|Wir sind drei.
李明|你 没有 弟弟 吗？|Hast du keinen kleinen Bruder?
安娜|没有。|Nein.`,
  },
  {
    title: 'Leute und Berufe',
    goal: 'Du stellst andere vor und sagst, was sie sind.',
    words: `
这|zhe4|dies, das hier
那|na4|das dort
老师|lao3 shi1|Lehrer, Lehrerin
学生|xue2 sheng5|Schüler, Student
医生|yi1 sheng1|Arzt, Ärztin
先生|xian1 sheng5|Herr
女士|nü3 shi4|Frau (Anrede), Dame
男|nan2|männlich
女|nü3|weiblich
朋友|peng2 you5|Freund, Freundin
男朋友|nan2 peng2 you5|fester Freund
女朋友|nü3 peng2 you5|feste Freundin
我们|wo3 men5|wir
他们|ta1 men5|sie (Mehrzahl)
她们|ta1 men5|sie (Mehrzahl, nur Frauen)`,
    grammar: [
      {
        title: '这 und 那',
        body: '这 zeigt auf etwas Nahes, 那 auf etwas Entferntes. 这是我的朋友: Das ist mein Freund. Mit Nomen kommt ein Zählwort dazwischen: 这个人, dieser Mensch.',
      },
      {
        title: 'Erst der Name, dann der Titel',
        body: 'Der Nachname steht vorn: 李先生 ist Herr Li, 王老师 ist Lehrerin oder Lehrer Wang.',
      },
    ],
    sentences: `
这 是 我 的 朋友。|Das ist mein Freund.
那 是 谁？|Wer ist das dort?
他 是 我们 的 老师。|Er ist unser Lehrer.
我 不 是 学生，我 是 医生。|Ich bin kein Student, ich bin Arzt.
她 有 男朋友 吗？|Hat sie einen Freund?
这 是 李 先生，那 是 王 女士。|Das ist Herr Li und das dort ist Frau Wang.
她们 是 老师 吗？|Sind sie Lehrerinnen?`,
    dialog: `
安娜|李明，那 个 人 是 谁？|Li Ming, wer ist die Person dort?
李明|他 是 我们 的 老师，王 先生。|Das ist unser Lehrer, Herr Wang.
安娜|这 个 女 学生 呢？|Und diese Studentin?
李明|她 是 我 女朋友。|Sie ist meine Freundin.
安娜|你好！我 叫 安娜。|Hallo! Ich heiße Anna.`,
  },
  {
    title: 'Essen und Trinken',
    goal: 'Du sagst, was du isst und trinkst.',
    words: `
吃|chi1|essen
喝|he1|trinken
饭|fan4|Essen, Mahlzeit; Reis
菜|cai4|Gericht; Gemüse
水|shui3|Wasser
茶|cha2|Tee
牛奶|niu2 nai3|Milch
米饭|mi3 fan4|gekochter Reis
面条儿|mian4 tiaor2|Nudeln
面包|mian4 bao1|Brot
饺子|jiao3 zi5|Teigtaschen
包子|bao1 zi5|gefüllte Dampfbrötchen
鸡蛋|ji1 dan4|Ei
水果|shui3 guo3|Obst
苹果|ping2 guo3|Apfel
很|hen3|sehr
好吃|hao3 chi1|lecker`,
    grammar: [
      {
        title: 'Adjektive ohne „ist“',
        body: 'Vor einem Adjektiv steht kein 是, sondern meist 很: 苹果很好吃. Das 很 wirkt hier schwächer als „sehr“, es hält den Satz zusammen.',
      },
      {
        title: 'Wortstellung',
        body: 'Wer – tut – was: 我喝茶. Im Hauptsatz ist das wie im Deutschen. Anders ist es bei Zeitangaben, dazu mehr in Einheit 11.',
      },
    ],
    sentences: `
你 吃 什么？|Was isst du?
我 喝 茶。|Ich trinke Tee.
他 不 吃 鸡蛋。|Er isst keine Eier.
这 个 苹果 很 好吃。|Dieser Apfel ist lecker.
你 喝 水 吗？|Trinkst du Wasser?
我们 吃 饺子 和 包子。|Wir essen Teigtaschen und Dampfbrötchen.
中国 人 吃 米饭，也 吃 面条儿。|Chinesen essen Reis und auch Nudeln.
孩子 喝 牛奶。|Das Kind trinkt Milch.`,
    dialog: `
妈妈|你 吃 什么？|Was isst du?
儿子|我 吃 面条儿。这 是 什么 菜？|Ich esse Nudeln. Was ist das für ein Gericht?
妈妈|这 是 鸡蛋，很 好吃。|Das ist Ei, sehr lecker.
儿子|我 不 吃 鸡蛋。有 水果 吗？|Ich esse kein Ei. Gibt es Obst?
妈妈|有，有 苹果。|Ja, es gibt Äpfel.`,
  },
  {
    title: 'Mögen und wollen',
    goal: 'Du bestellst und sagst, was du magst.',
    words: `
要|yao4|wollen, brauchen
不要|bu4 yao4|nicht wollen; tu nicht
想|xiang3|möchten; denken
喜欢|xi3 huan5|mögen, gern tun
爱|ai4|lieben
太|tai4|zu, allzu
了|le5|Partikel für Veränderung oder Abschluss
都|dou1|alle, beide
真|zhen1|wirklich
做|zuo4|machen, tun
做饭|zuo4 fan4|kochen
一点儿|yi1 dianr3|ein bisschen
一些|yi1 xie1|einige`,
    grammar: [
      {
        title: '想 ist höflicher als 要',
        body: '我要茶 klingt bestimmt, etwa beim Bestellen. 我想喝茶 heißt „ich möchte Tee trinken“. Nach 想 folgt hier immer ein Verb.',
      },
      { title: '太 … 了', body: 'Das Paar umschließt das Adjektiv: 太好了！ Super! 太多了！ Zu viel!' },
      {
        title: '都 steht vor dem Verb',
        body: '都 fasst zusammen, was davor steht: 我们都喜欢, wir alle mögen es. Es rückt nie an den Satzanfang.',
      },
      {
        title: '一 wechselt den Ton',
        body: 'Vor Ton 4 wird 一 zu yí, vor Ton 1, 2 und 3 zu yì. 一点儿 klingt also wie yì diǎnr. Beim reinen Zählen bleibt yī.',
      },
    ],
    sentences: `
我 想 喝 茶。|Ich möchte Tee trinken.
你 要 什么？|Was möchtest du?
我 要 两 个 包子。|Ich nehme zwei Dampfbrötchen.
我 不要 牛奶。|Ich möchte keine Milch.
我 很 喜欢 中国 菜。|Ich mag chinesisches Essen sehr.
太 好 了！|Super!
爸爸 喜欢 做饭。|Papa kocht gern.
我们 都 爱 吃 饺子。|Wir alle essen sehr gern Teigtaschen.
我 想 吃 一点儿 水果。|Ich möchte ein bisschen Obst essen.
你 做 的 菜 真 好吃！|Dein Essen schmeckt wirklich gut!`,
    dialog: `
A|您 好！您 想 吃 什么？|Guten Tag! Was möchten Sie essen?
B|我 要 米饭 和 一 个 菜。|Ich nehme Reis und ein Gericht.
A|您 喝 什么？喝 茶 吗？|Was trinken Sie? Tee?
B|不要 茶，我 想 喝 水。谢谢！|Keinen Tee, ich möchte Wasser. Danke!
A|不客气！|Gern!`,
  },
  {
    title: 'Einkaufen',
    goal: 'Du fragst nach Preisen und handelst ein wenig.',
    words: `
买|mai3|kaufen
卖|mai4|verkaufen
钱|qian2|Geld
元|yuan2|Yuan (Währung)
块|kuai4|Yuan (Umgangssprache); Stück
多少|duo1 shao5|wie viel
百|bai3|hundert
千|qian1|tausend
贵|gui4|teuer
便宜|pian2 yi5|billig, günstig
店|dian4|Laden
商店|shang1 dian4|Geschäft
超市|chao1 shi4|Supermarkt
东西|dong1 xi5|Ding, Sache
衣服|yi1 fu5|Kleidung
件|jian4|Zählwort für Kleidung und Angelegenheiten
怎么样|zen3 me5 yang4|wie ist …?`,
    grammar: [
      { title: '块 oder 元', body: 'Geschrieben steht 元 auf dem Preisschild, gesprochen sagt fast jeder 块: 五块钱, fünf Yuan.' },
      {
        title: '买 und 卖',
        body: 'Nur der Ton trennt kaufen (mǎi) und verkaufen (mài). Auch im Zeichen steckt ein Hinweis: 卖 ist 买 mit einem Aufsatz.',
      },
      {
        title: '几 oder 多少',
        body: '几 erwartet eine kleine Zahl und braucht ein Zählwort: 几个？ 多少 passt für jede Menge, auch ohne Zählwort: 多少钱？',
      },
    ],
    sentences: `
这 个 多少 钱？|Wie viel kostet das?
苹果 五 块 钱。|Die Äpfel kosten fünf Yuan.
太 贵 了！|Zu teuer!
便宜 一点儿，好 吗？|Etwas günstiger, ja?
我 想 买 衣服。|Ich möchte Kleidung kaufen.
这 件 衣服 怎么样？|Wie ist dieses Kleidungsstück?
这 件 衣服 一 百 八 十 块。|Dieses Kleidungsstück kostet 180 Yuan.
超市 的 东西 很 便宜。|Die Sachen im Supermarkt sind günstig.
这 个 商店 卖 水果。|Dieses Geschäft verkauft Obst.`,
    dialog: `
安娜|你好！这 件 衣服 多少 钱？|Hallo! Was kostet dieses Kleidungsstück?
A|三 百 块。|300 Yuan.
安娜|太 贵 了！便宜 一点儿，好 吗？|Zu teuer! Geht es etwas günstiger?
A|两 百 五 十 块，怎么样？|250 Yuan, wie wäre das?
安娜|两 百 块，我 买 两 件。|200 Yuan, dann kaufe ich zwei.
A|好，好！|Gut, gut!`,
  },
  {
    title: 'Dies und das',
    goal: 'Du beschreibst Dinge und Tiere mit dem richtigen Zählwort.',
    words: `
它|ta1|es (Tier, Ding)
它们|ta1 men5|sie (Tiere, Dinge)
书|shu1|Buch
本|ben3|Zählwort für Bücher
杯子|bei1 zi5|Tasse, Becher
桌子|zhuo1 zi5|Tisch
椅子|yi3 zi5|Stuhl
猫|mao1|Katze
狗|gou3|Hund
只|zhi1|Zählwort für Tiere
大|da4|groß
小|xiao3|klein
新|xin1|neu
些|xie1|einige (nach 这, 那, 哪)
这些|zhe4 xie1|diese (Mehrzahl)
那些|na4 xie1|jene (Mehrzahl)
哪些|na3 xie1|welche (Mehrzahl)`,
    grammar: [
      {
        title: 'Jedes Ding hat sein Zählwort',
        body: '三本书, drei Bücher. 两只猫, zwei Katzen. 一件衣服, ein Kleidungsstück. Wenn dir das richtige nicht einfällt, nimm 个. Man versteht dich.',
      },
      {
        title: 'Adjektiv vor dem Nomen',
        body: 'Kurze Adjektive stehen oft direkt davor: 新书, 小狗. Mit 很 brauchst du 的: 很大的狗, ein sehr großer Hund.',
      },
      { title: 'Mehrzahl', body: 'Nomen haben keine Mehrzahlform. 书 ist Buch und Bücher. 这些书 macht die Mehrzahl deutlich.' },
    ],
    sentences: `
这 是 谁 的 书？|Wessen Buch ist das?
我 有 三 本 书。|Ich habe drei Bücher.
这 只 猫 很 小。|Diese Katze ist klein.
你 喜欢 狗 吗？|Magst du Hunde?
这些 杯子 多少 钱？|Was kosten diese Tassen?
我 想 买 新 桌子 和 新 椅子。|Ich möchte einen neuen Tisch und neue Stühle kaufen.
那些 书 很 贵。|Die Bücher dort sind teuer.
哪 本 书 是 你 的？|Welches Buch gehört dir?
它 叫 什么 名字？|Wie heißt es? (das Tier)`,
    dialog: `
李明|这 是 你 的 狗 吗？|Ist das dein Hund?
安娜|是 我 的。它 叫 包子。|Ja, meiner. Er heißt Baozi.
李明|太 好 了！我 也 喜欢 狗。它 几 岁？|Toll! Ich mag Hunde auch. Wie alt ist er?
安娜|它 两 岁。你 有 狗 吗？|Er ist zwei. Hast du einen Hund?
李明|没有，我 有 两 只 猫，一 只 大，一 只 小。|Nein, ich habe zwei Katzen, eine große und eine kleine.`,
  },
  {
    title: 'Wo ist das?',
    goal: 'Du fragst, wo etwas ist, und beschreibst Orte.',
    words: `
在|zai4|sich befinden, in, an
哪儿|nar3|wo (Norden)
哪里|na3 li3|wo
这儿|zher4|hier (Norden)
这里|zhe4 li3|hier
那儿|nar4|dort (Norden)
那里|na4 li3|dort
里|li3|innen, in
上|shang4|oben, auf
下|xia4|unten, unter
前|qian2|vorn, vor
后|hou4|hinten, hinter
外|wai4|außen
边|bian1|Seite
外边|wai4 bian5|draußen
这边|zhe4 bian1|diese Seite, hier drüben
那边|na4 bian1|jene Seite, dort drüben`,
    grammar: [
      {
        title: 'Der Ort steht hinter dem Nomen',
        body: 'Was im Deutschen vorn steht, rückt nach hinten: 在桌子上, auf dem Tisch, wörtlich „befinden Tisch oben“. 在家 kommt ohne Zusatz aus: zu Hause.',
      },
      {
        title: '在 oder 有',
        body: '书在桌子上: Das Buch ist auf dem Tisch (bekanntes Ding, wo?). 桌子上有书: Auf dem Tisch liegt ein Buch (Ort, was gibt es dort?).',
      },
      {
        title: '哪儿 oder 哪里',
        body: 'Beides heißt „wo“. Im Norden hört man 哪儿 mit dem gerollten r, im Süden und auf Taiwan eher 哪里.',
      },
    ],
    sentences: `
你 在 哪儿？|Wo bist du?
我 在 家。|Ich bin zu Hause.
我 的 书 在 哪里？|Wo ist mein Buch?
猫 在 桌子 上。|Die Katze ist auf dem Tisch.
狗 在 椅子 下 边。|Der Hund ist unter dem Stuhl.
杯子 里 有 水。|In der Tasse ist Wasser.
他 在 外边。|Er ist draußen.
超市 在 那边。|Der Supermarkt ist dort drüben.
我 家 后 边 有 一 个 商店。|Hinter meinem Haus gibt es ein Geschäft.`,
    dialog: `
儿子|妈妈，我 的 书 在 哪儿？|Mama, wo ist mein Buch?
妈妈|在 桌子 上。|Auf dem Tisch.
儿子|桌子 上 没有 书，有 一 只 猫！|Auf dem Tisch ist kein Buch, da ist eine Katze!
妈妈|书 在 猫 的 下 边。|Das Buch ist unter der Katze.
儿子|在 这儿！谢谢 妈妈！|Hier ist es! Danke, Mama!`,
  },
  {
    title: 'Uhrzeit',
    goal: 'Du nennst Uhrzeiten und verabredest dich.',
    words: `
现在|xian4 zai4|jetzt
点|dian3|Uhr (volle Stunde)
分|fen1|Minute (Uhrzeit)
分钟|fen1 zhong1|Minute (Dauer)
半|ban4|halb
一半|yi1 ban4|die Hälfte
小时|xiao3 shi2|Stunde (Dauer)
时间|shi2 jian1|Zeit
时候|shi2 hou5|Zeitpunkt
早上|zao3 shang5|früher Morgen
上午|shang4 wu3|Vormittag
中午|zhong1 wu3|Mittag
下午|xia4 wu3|Nachmittag
晚上|wan3 shang5|Abend`,
    grammar: [
      {
        title: 'Die Zeit steht vor dem Verb',
        body: 'Das ist die häufigste Falle für Deutschsprachige. „Ich esse um acht“ wird zu 我八点吃饭, wörtlich „ich acht Uhr essen“. Die Zeit steht nie am Ende.',
      },
      { title: 'Vom Großen zum Kleinen', body: 'Erst der Tagesabschnitt, dann die Stunde, dann die Minute: 下午三点十分, 15:10 Uhr.' },
      { title: 'Achtung bei halb', body: '八点半 ist 8:30 Uhr, nicht 7:30. Das 半 kommt zur genannten Stunde dazu.' },
      { title: 'Zeitpunkt oder Dauer', body: '两点 ist zwei Uhr. 两个小时 sind zwei Stunden.' },
    ],
    sentences: `
现在 几 点？|Wie spät ist es?
现在 八 点 半。|Es ist halb neun.
现在 下午 三 点 十 分。|Es ist 15:10 Uhr.
我 早上 七 点 吃 饭。|Ich esse morgens um sieben.
你 什么 时候 在 家？|Wann bist du zu Hause?
我 没有 时间。|Ich habe keine Zeit.
做 饺子 要 两 个 小时。|Teigtaschen zu machen dauert zwei Stunden.
中午 十 二 点 怎么样？|Wie wäre es um zwölf Uhr mittags?
一半 是 你 的，一半 是 我 的。|Die eine Hälfte ist deine, die andere meine.`,
    dialog: `
李明|安娜，你 晚上 有 时间 吗？|Anna, hast du heute Abend Zeit?
安娜|有。什么 时候？|Ja. Wann?
李明|七 点 半，怎么样？|Halb acht, wie wäre das?
安娜|好！我们 吃 什么？|Gut! Was essen wir?
李明|我 做 饺子！|Ich mache Teigtaschen!
安娜|太 好 了！|Super!`,
  },
  {
    title: 'Datum und Kalender',
    goal: 'Du nennst Datum und Wochentag.',
    words: `
天|tian1|Tag; Himmel
今天|jin1 tian1|heute
明天|ming2 tian1|morgen
昨天|zuo2 tian1|gestern
年|nian2|Jahr
今年|jin1 nian2|dieses Jahr
明年|ming2 nian2|nächstes Jahr
去年|qu4 nian2|letztes Jahr
月|yue4|Monat; Mond
日|ri4|Tag (geschrieben); Sonne
号|hao4|Tag (gesprochen); Nummer
星期|xing1 qi1|Woche
星期日|xing1 qi1 ri4|Sonntag
星期天|xing1 qi1 tian1|Sonntag (gesprochen)
第|di4|macht Ordnungszahlen: der, die, das …te`,
    grammar: [
      {
        title: 'Monate und Wochentage sind nummeriert',
        body: '一月 ist Januar, 十二月 Dezember. 星期一 ist Montag, 星期六 Samstag. Nur der Sonntag tanzt aus der Reihe: 星期日 oder 星期天.',
      },
      { title: 'Jahr, Monat, Tag', body: 'Wieder vom Großen zum Kleinen: 八月十五号 ist der 15. August.' },
      {
        title: 'Ordnungszahlen',
        body: '第 macht aus einer Zahl eine Ordnungszahl: 第一 erster, 第二 zweiter. Hier sagst du 第二, nicht 第两.',
      },
    ],
    sentences: `
今天 几 月 几 号？|Welches Datum haben wir heute?
今天 八 月 十 五 号。|Heute ist der 15. August.
今天 星期 几？|Welcher Wochentag ist heute?
明天 是 星期日。|Morgen ist Sonntag.
我 今年 三 十 岁。|Ich bin dieses Jahr dreißig.
他 去年 在 中国。|Er war letztes Jahr in China.
一 年 有 十 二 个 月。|Ein Jahr hat zwölf Monate.
第 一 天 我们 在 北京。|Am ersten Tag sind wir in Peking.
你 星期天 有 时间 吗？|Hast du am Sonntag Zeit?`,
    dialog: `
安娜|今天 几 号？|Der Wievielte ist heute?
李明|今天 五 月 九 号，星期 六。|Heute ist Samstag, der 9. Mai.
安娜|昨天 是 八 号 吗？|War gestern der Achte?
李明|是，昨天 星期 五。你 明天 有 时间 吗？|Ja, gestern war Freitag. Hast du morgen Zeit?
安娜|明天 是 星期天，我 有 时间！|Morgen ist Sonntag, da habe ich Zeit!`,
  },
  {
    title: 'Mein Tag',
    goal: 'Du beschreibst deinen Tagesablauf.',
    words: `
早|zao3|früh; Morgen!
晚|wan3|spät
起床|qi3 chuang2|aufstehen
早饭|zao3 fan4|Frühstück
午饭|wu3 fan4|Mittagessen
晚饭|wan3 fan4|Abendessen
工作|gong1 zuo4|arbeiten; Arbeit
公司|gong1 si1|Firma
上班|shang4 ban1|zur Arbeit gehen, arbeiten
下班|xia4 ban1|Feierabend machen
忙|mang2|beschäftigt
回|hui2|zurückkehren
休息|xiu1 xi5|sich ausruhen, Pause machen
睡|shui4|schlafen
睡觉|shui4 jiao4|schlafen, ins Bett gehen
白天|bai2 tian1|tagsüber`,
    grammar: [
      {
        title: 'Zeit, Ort, Verb',
        body: 'Der Bauplan für den Alltag: wer – wann – wo – tut was. 我早上在家吃饭, wörtlich „ich morgens in Zuhause essen“.',
      },
      {
        title: '觉 hat zwei Lesungen',
        body: 'In 睡觉 liest man es jiào (Schlaf). In 觉得 (finden, meinen), das du in Einheit 18 lernst, liest man es jué.',
      },
    ],
    sentences: `
你 几 点 起床？|Um wie viel Uhr stehst du auf?
我 早上 六 点 半 起床。|Ich stehe morgens um halb sieben auf.
他 在 公司 工作。|Er arbeitet in einer Firma.
我 今天 很 忙。|Ich habe heute viel zu tun.
妈妈 几 点 下班？|Wann hat Mama Feierabend?
我 晚上 十 一 点 睡觉。|Ich gehe abends um elf schlafen.
星期天 我 休息。|Am Sonntag habe ich frei.
你 几 点 回 家？|Wann kommst du nach Hause?
他 白天 睡觉，晚上 工作。|Er schläft tagsüber und arbeitet nachts.`,
    dialog: `
安娜|早！你 今天 忙 吗？|Morgen! Hast du heute viel zu tun?
李明|很 忙。我 八 点 上班，晚上 九 点 下班。|Ja, viel. Ich fange um acht an und habe um neun Uhr abends Feierabend.
安娜|太 晚 了！你 几 点 吃 晚饭？|Das ist zu spät! Wann isst du zu Abend?
李明|我 在 公司 吃 晚饭。|Ich esse in der Firma zu Abend.
安娜|明天 呢？|Und morgen?
李明|明天 星期天，我 在 家 睡觉！|Morgen ist Sonntag, da schlafe ich zu Hause!`,
  },
  {
    title: 'Schule und Studium',
    goal: 'Du sprichst über Unterricht und Lernen.',
    words: `
学|xue2|lernen
学习|xue2 xi2|lernen, studieren
学校|xue2 xiao4|Schule
小学|xiao3 xue2|Grundschule
小学生|xiao3 xue2 sheng1|Grundschüler
中学|zhong1 xue2|weiterführende Schule
中学生|zhong1 xue2 sheng1|Schüler der weiterführenden Schule
大学|da4 xue2|Universität
大学生|da4 xue2 sheng1|Student, Studentin
同学|tong2 xue2|Mitschüler, Kommilitone
课|ke4|Unterricht, Lektion
上课|shang4 ke4|Unterricht haben
下课|xia4 ke4|Unterrichtsschluss haben
上学|shang4 xue2|zur Schule gehen
问题|wen4 ti2|Frage, Problem`,
    grammar: [
      {
        title: 'Wörter sind Baukästen',
        body: '小, 中 und 大 (klein, mittel, groß) plus 学 ergeben Grundschule, weiterführende Schule und Universität. Mit 生 wird daraus die Person.',
      },
      {
        title: '了 am Satzende',
        body: 'Ein 了 am Ende zeigt, dass etwas neu ist: 下课了！ Der Unterricht ist (jetzt) aus. 我三十岁了, ich bin jetzt dreißig.',
      },
    ],
    sentences: `
我 在 大学 学习。|Ich studiere an der Universität.
他 是 大学生。|Er ist Student.
我 儿子 是 小学生。|Mein Sohn ist Grundschüler.
我们 九 点 上课。|Wir haben um neun Unterricht.
下课 了！|Der Unterricht ist aus!
你 有 问题 吗？|Hast du eine Frage?
她 是 我 的 同学。|Sie ist meine Mitschülerin.
你们 学校 有 多少 学生？|Wie viele Schüler hat eure Schule?
今天 没有 课。|Heute ist kein Unterricht.`,
    dialog: `
老师|同学 们 好！|Hallo, liebe Schülerinnen und Schüler!
学生|老师 好！|Guten Tag!
老师|今天 我们 学习 第 八 课。你们 有 问题 吗？|Heute lernen wir Lektion acht. Habt ihr Fragen?
学生|有！我们 几 点 下课？|Ja! Wann ist Schluss?`,
  },
  {
    title: 'Sprachen und Zeichen',
    goal: 'Du sprichst über deine Chinesischkenntnisse und fragst nach.',
    words: `
说|shuo1|sagen, sprechen
说话|shuo1 hua4|sprechen, reden
汉语|han4 yu3|Chinesisch (Sprache)
中文|zhong1 wen2|Chinesisch (Sprache und Schrift)
+德语|de2 yu3|Deutsch (Sprache)
汉字|han4 zi4|chinesisches Schriftzeichen
字|zi4|Schriftzeichen
写|xie3|schreiben
读|du2|lesen, vorlesen
读书|du2 shu1|lesen; studieren
听|ting1|hören, zuhören
听见|ting1 jian4|hören (wahrnehmen)
会|hui4|können (gelernt)
能|neng2|können (imstande sein)
怎么|zen3 me5|wie, auf welche Weise
问|wen4|fragen
请问|qing3 wen4|Darf ich fragen …? Entschuldigung, …`,
    grammar: [
      {
        title: '会 oder 能',
        body: '会 ist gelernt: 我会说汉语, ich kann Chinesisch. 能 heißt, dass die Umstände es zulassen: 我今天不能来 wäre „ich kann heute nicht kommen“.',
      },
      {
        title: '怎么 vor dem Verb',
        body: '怎么读？ Wie liest man das? 怎么写？ Wie schreibt man das? Diese zwei Fragen helfen dir jeden Tag.',
      },
      { title: 'Ergebnis am Verb', body: '听 heißt hinhören, 听见 heißt tatsächlich hören. 见 zeigt, dass die Wahrnehmung gelungen ist.' },
    ],
    sentences: `
你 会 说 汉语 吗？|Sprichst du Chinesisch?
我 会 说 一点儿 汉语。|Ich spreche ein bisschen Chinesisch.
这 个 字 怎么 读？|Wie liest man dieses Zeichen?
请问，您 是 王 老师 吗？|Entschuldigung, sind Sie Lehrer Wang?
我 会 写 十 个 汉字。|Ich kann zehn Schriftzeichen schreiben.
你 能 听见 吗？|Kannst du mich hören?
我 喜欢 读书。|Ich lese gern.
老师 问 了 一 个 问题。|Der Lehrer hat eine Frage gestellt.
他们 在 家 说 德语。|Zu Hause sprechen sie Deutsch.`,
    dialog: `
A|请问，你 会 说 中文 吗？|Entschuldigung, sprichst du Chinesisch?
安娜|会 一点儿。|Ein bisschen.
A|你 的 中文 真 好！|Dein Chinesisch ist wirklich gut!
安娜|谢谢！请问，这 个 字 怎么 读？|Danke! Entschuldigung, wie liest man dieses Zeichen?
A|这 个 字 读 “家”。|Dieses Zeichen liest man „jiā“.`,
  },
  {
    title: 'Unterwegs',
    goal: 'Du sagst, wohin und womit du fährst.',
    words: `
去|qu4|gehen, hinfahren
来|lai2|kommen
到|dao4|ankommen; bis
坐|zuo4|sitzen; fahren mit
车|che1|Auto, Fahrzeug
开|kai1|öffnen; fahren (lenken)
开车|kai1 che1|Auto fahren
火车|huo3 che1|Zug
出租车|chu1 zu1 che1|Taxi
飞机|fei1 ji1|Flugzeug
饭店|fan4 dian4|Hotel; Restaurant
房间|fang2 jian1|Zimmer
住|zhu4|wohnen, übernachten`,
    grammar: [
      {
        title: 'Erst das Verkehrsmittel, dann das Ziel',
        body: 'Die Reihenfolge folgt dem Ablauf: 我坐火车去北京, wörtlich „ich sitze Zug, gehe Peking“.',
      },
      { title: 'Kein „nach“', body: 'Nach 去 und 来 steht das Ziel direkt: 去中国, nach China fahren.' },
      { title: '坐 oder 开', body: '坐车: Du fährst mit. 开车: Du sitzt am Steuer.' },
    ],
    sentences: `
你 去 哪儿？|Wohin gehst du?
我们 坐 火车 去 北京。|Wir fahren mit dem Zug nach Peking.
你 怎么 去 公司？|Wie kommst du zur Firma?
我 开车 去 上班。|Ich fahre mit dem Auto zur Arbeit.
他 明天 来 我 家。|Er kommt morgen zu mir.
我 到 家 了。|Ich bin zu Hause angekommen.
你 住 在 哪儿？|Wo wohnst du?
我 住 饭店，房间 很 大。|Ich wohne im Hotel, das Zimmer ist groß.
坐 飞机 去 中国 要 十 个 小时。|Der Flug nach China dauert zehn Stunden.`,
    dialog: `
A|您 好！您 去 哪儿？|Guten Tag! Wohin möchten Sie?
安娜|你好！我 去 北京 饭店。|Hallo! Zum Hotel Peking.
A|好。您 是 哪 国 人？|Gut. Woher kommen Sie?
安娜|德国 人。请问，要 多少 时间？|Aus Deutschland. Wie lange dauert es bitte?
A|二 十 分钟。…… 到 了！|Zwanzig Minuten. … Wir sind da!
安娜|多少 钱？|Was macht das?
A|四 十 五 块。|45 Yuan.`,
  },
  {
    title: 'Freizeit und Medien',
    goal: 'Du verabredest dich fürs Kino und telefonierst.',
    words: `
看|kan4|sehen, schauen, lesen
看见|kan4 jian4|sehen (wahrnehmen)
电影|dian4 ying3|Film
电影院|dian4 ying3 yuan4|Kino
电视|dian4 shi4|Fernsehen
电脑|dian4 nao3|Computer
电话|dian4 hua4|Telefon, Anruf
打电话|da3 dian4 hua4|telefonieren
手机|shou3 ji1|Handy
喂|wei2|Hallo? (am Telefon)
给|gei3|geben; für, an
玩|wan2|spielen, Spaß haben
好玩儿|hao3 wanr2|unterhaltsam, macht Spaß
好看|hao3 kan4|schön; gut (Film, Buch)
唱|chang4|singen
歌|ge1|Lied
好听|hao3 ting1|schön klingend`,
    grammar: [
      {
        title: '电 heißt Strom',
        body: '电 plus 影 (Schatten) ist ein Film, 电 plus 脑 (Gehirn) ein Computer, 电 plus 话 (Rede) ein Telefon. So merkst du dir ganze Wortfamilien.',
      },
      { title: 'Jemanden anrufen', body: '给 plus Person steht vor dem Verb: 我给你打电话, ich rufe dich an.' },
      { title: '好 plus Verb', body: '好吃 schmeckt gut, 好看 sieht gut aus, 好听 klingt gut, 好玩儿 macht Spaß.' },
    ],
    sentences: `
你 想 看 电影 吗？|Möchtest du einen Film sehen?
这 个 电影 很 好看。|Dieser Film ist gut.
我们 七 点 去 电影院。|Wir gehen um sieben ins Kino.
他 喜欢 玩 电脑。|Er spielt gern am Computer.
妈妈 爱 看 电视。|Mama sieht gern fern.
她 唱 歌 很 好听。|Sie singt schön.
我 晚上 给 你 打电话。|Ich rufe dich heute Abend an.
你 看见 我 的 手机 了 吗？|Hast du mein Handy gesehen?
北京 很 好玩儿。|In Peking kann man viel erleben.`,
    dialog: `
李明|喂，安娜，你 在 哪儿？|Hallo, Anna, wo bist du?
安娜|我 在 家 看 电视。|Ich bin zu Hause und sehe fern.
李明|想 去 看 电影 吗？|Möchtest du ins Kino gehen?
安娜|好！看 什么 电影？|Gern! Welchen Film?
李明|一 个 中国 电影，很 好看。|Einen chinesischen Film, der ist gut.
安娜|太 好 了！我们 什么 时候 去？|Super! Wann gehen wir?
李明|现在 去，我 在 你 家 外边！|Jetzt, ich stehe schon vor deiner Tür!`,
  },
  {
    title: 'Wetter und Gefühle',
    goal: 'Du redest über das Wetter und sagst deine Meinung.',
    words: `
天气|tian1 qi4|Wetter
冷|leng3|kalt
热|re4|heiß
雨|yu3|Regen
下雨|xia4 yu3|regnen
雪|xue3|Schnee
非常|fei1 chang2|außerordentlich, sehr
有点儿|you3 dianr3|ein bisschen (eher negativ)
穿|chuan1|anziehen, tragen
还|hai2|noch, außerdem
觉得|jue2 de5|finden, meinen
高兴|gao1 xing4|froh
漂亮|piao4 liang5|hübsch, schön`,
    grammar: [
      {
        title: '有点儿 oder 一点儿',
        body: '有点儿 steht vor dem Adjektiv und klingt leicht negativ: 有点儿冷, etwas (zu) kalt. 一点儿 steht dahinter oder vor dem Nomen: 便宜一点儿, etwas günstiger. 一点儿水, etwas Wasser.',
      },
      { title: 'Es regnet', body: '下雨 heißt wörtlich „herunterkommen Regen“. Ein „es“ brauchst du nicht. Genauso 下雪, schneien.' },
      { title: 'Meinung sagen', body: '我觉得 leitet deine Meinung ein. Verneint wird vorn: 我不觉得冷, mir ist nicht kalt.' },
    ],
    sentences: `
今天 天气 怎么样？|Wie ist das Wetter heute?
今天 非常 冷。|Heute ist es sehr kalt.
明天 下雨 吗？|Regnet es morgen?
我 有点儿 冷。|Mir ist ein bisschen kalt.
外边 下 雪 了！|Draußen schneit es!
天气 冷，要 多 穿 衣服。|Es ist kalt, zieh dich warm an.
我 觉得 北京 很 漂亮。|Ich finde Peking schön.
我 今天 很 高兴。|Ich bin heute froh.
我 还 想 吃 一 个 包子。|Ich möchte noch ein Dampfbrötchen.`,
    dialog: `
安娜|今天 真 冷！|Heute ist es wirklich kalt!
李明|我 觉得 不 冷。你 要 多 穿 一点儿。|Ich finde es nicht kalt. Du solltest dich wärmer anziehen.
安娜|德国 去年 没有 雪。你 看，下 雪 了！|In Deutschland gab es letztes Jahr keinen Schnee. Schau, es schneit!
李明|很 漂亮！你 高兴 吗？|Wie schön! Freust du dich?
安娜|非常 高兴！|Und wie!`,
  },
  {
    title: 'Hilfe und Gesundheit',
    goal: 'Du sagst, dass dir etwas fehlt, und bittest um Hilfe.',
    words: `
病|bing4|Krankheit; krank sein
生病|sheng1 bing4|krank werden
看病|kan4 bing4|zum Arzt gehen
医院|yi1 yuan4|Krankenhaus
少|shao3|wenig
找|zhao3|suchen
可以|ke3 yi3|dürfen, können
事|shi4|Angelegenheit, Sache
知道|zhi1 dao4|wissen
认识|ren4 shi5|kennen, kennenlernen
对|dui4|richtig; gegenüber, für`,
    grammar: [
      {
        title: '可以 für Erlaubnis',
        body: '我可以坐这儿吗？ Darf ich hier sitzen? Zusammen mit 会 (gelernt) und 能 (imstande) hast du damit alle drei Wörter für „können“.',
      },
      { title: '知道 oder 认识', body: '知道 ist Wissen: 我知道, ich weiß es. 认识 ist Kennen: Menschen, Wege, Schriftzeichen.' },
      { title: 'Mehr oder weniger tun', body: '多 und 少 stehen vor dem Verb: 多喝水, trink viel Wasser. 少吃一点儿, iss etwas weniger.' },
    ],
    sentences: `
你 怎么 了？|Was ist mit dir?
我 生病 了。|Ich bin krank geworden.
你 要 去 医院 看病。|Du solltest ins Krankenhaus zum Arzt gehen.
多 喝 水，多 休息。|Trink viel Wasser und ruh dich viel aus.
我 可以 坐 这儿 吗？|Darf ich hier sitzen?
你 找 谁？|Wen suchst du?
对不起，我 不 知道。|Tut mir leid, das weiß ich nicht.
你 认识 他 吗？|Kennst du ihn?
认识 你 很 高兴。|Freut mich, dich kennenzulernen.`,
    dialog: `
医生|你 怎么 了？|Was fehlt dir?
安娜|医生，我 觉得 很 冷，不 想 吃 东西。|Mir ist sehr kalt und ich mag nichts essen.
医生|你 昨天 吃 了 什么？|Was hast du gestern gegessen?
安娜|我 吃 了 四 十 个 饺子。|Ich habe vierzig Teigtaschen gegessen.
医生|我 知道 了。少 吃 一点儿，多 喝 水！|Verstehe. Iss etwas weniger und trink viel Wasser!`,
  },
  {
    title: 'Alles zusammen',
    goal: 'Du machst Vorschläge und verstehst einen kleinen Text.',
    words: `
正在|zheng4 zai4|gerade dabei sein
吧|ba5|Partikel für Vorschläge und Vermutungen
大家|da4 jia1|alle, ihr alle
小朋友|xiao3 peng2 you3|Kind (freundliche Anrede)
有的|you3 de5|manche
有些|you3 xie1|einige, manche
书店|shu1 dian4|Buchhandlung`,
    grammar: [
      { title: 'Gerade jetzt', body: '正在 oder nur 在 vor dem Verb zeigt, dass etwas gerade läuft: 他正在打电话, er telefoniert gerade.' },
      {
        title: 'Vorschläge mit 吧',
        body: '我们去吧！ Lass uns gehen! Bei Vermutungen heißt 吧 so viel wie „wohl“ oder „oder?“: 你是德国人吧？',
      },
    ],
    sentences: `
他 正在 打电话。|Er telefoniert gerade.
我们 去 吃 饭 吧！|Lass uns essen gehen!
大家 好！|Hallo zusammen!
有的 人 爱 喝 茶，有的 人 爱 喝 牛奶。|Manche trinken gern Tee, manche gern Milch.
小朋友 们 在 外边 玩。|Die Kinder spielen draußen.
有些 汉字 我 不 会 写。|Einige Schriftzeichen kann ich nicht schreiben.
书店 里 有 很 多 新 书。|In der Buchhandlung gibt es viele neue Bücher.`,
    dialog: `
安娜|大家 好！我 叫 安娜，是 德国 人。|Hallo zusammen! Ich heiße Anna und komme aus Deutschland.
安娜|我 去年 来 北京 学习 汉语，现在 住 在 学校 里。|Ich bin letztes Jahr nach Peking gekommen, um Chinesisch zu lernen, und wohne jetzt in der Schule.
安娜|我 白天 上课，晚上 和 朋友 们 去 吃 饭。|Tagsüber habe ich Unterricht, abends gehe ich mit Freunden essen.
安娜|有的 时候 我们 也 去 看 电影。|Manchmal gehen wir auch ins Kino.
安娜|我 觉得 北京 非常 好玩儿，认识 大家 很 高兴！|Ich finde, in Peking kann man viel erleben. Freut mich, euch alle kennenzulernen!`,
  },
]
