// Aufbau aller Kurszeichen. Je Zeile: Zeichen | Teile mit Rolle | Erklärung
// Rollen: s = Bedeutung, k = Klang, b = beides, f = nur Form (vereinfacht oder ohne heutige Bedeutung)
// Ohne Teile: Bild oder Symbol. Beginnt die Erklärung mit *, ist sie eine Merkhilfe und nicht die Herkunft.
// Fehlt die Erklärung, bildet die App sie aus Bedeutungs- und Klangteil.
export const CHARS = `
你|亻s 尔b|尔 hieß früher schon „du“. Mit dem Menschen davor: du.
好|女s 子s|Frau und Kind zusammen: gut.
您|你b 心s|„Du“ mit Herz darunter: das höfliche Sie.
们|亻s 门k|Der Mensch zeigt: Es geht um mehrere Personen.
谢|讠s 射k|Danken tut man mit Worten.
不||Bild einer Pflanze unter der Erde, wohl nur wegen des Klangs für „nicht“ geliehen.
客|宀s 各k|Wer unter ein fremdes Dach kommt: Gast.
气||Bild von aufsteigendem Dampf: Luft.
对|又f 寸s|*Hand trifft Maß: Es passt, richtig.
起|走s 己k|Laufen beginnt mit Aufstehen.
没|氵s 殳f|Ursprünglich „im Wasser versinken“: weg, nicht da.
关|丷f 天f|Stark vereinfacht. Früher stand hier ein Tor mit Riegel: schließen.
系|丿f 糸s|Ein Faden, an dem etwas hängt: verbinden.
请|讠s 青k|Bitten tut man mit Worten.
再||Bild eines Geräts, geliehen für „noch einmal“.
见|目s 儿s|Vereinfacht aus 見: ein großes Auge auf Beinen, sehen.
我|扌f 戈f|Bild einer gezackten Waffe, wegen des Klangs für „ich“ geliehen.
是|日s 疋s|*Unter der Sonne auf dem richtigen Fuß: so ist es.
叫|口s 丩k|Rufen tut man mit dem Mund.
什|亻s 十k|Mensch und zehn, früher eine Zehnergruppe. Heute nur noch in 什么.
么|丿f 厶f|Vereinfacht aus 麼. Nur noch eine Endung.
名|夕s 口s|Am dunklen Abend ruft der Mund seinen Namen.
字|宀s 子b|Ein Kind unter dem Dach: Zeichen „vermehren“ sich wie eine Familie.
吗|口s 马k|Der Mund zeigt: ein Laut am Satzende.
呢|口s 尼k|Der Mund zeigt: ein Laut am Satzende.
他|亻s 也k|Ein anderer Mensch: er. 也 gab früher den Klang.
她|女s 也k|Wie 他, nur mit Frau: sie.
谁|讠s 隹k|Mit Worten fragt man: Wer?
人||Bild eines gehenden Menschen von der Seite.
国|囗s 玉s|Ein Schatz (Jade) innerhalb der Grenzen: Land.
中|口s 丨s|Ein Strich genau durch die Mitte.
德|彳s 直f 心s|Den geraden Weg gehen, mit Herz: Tugend. Für Deutschland nur wegen des Klangs.
哪|口s 那k|Der Mund fragt: Welches „Das da“?
也||Bild eines Gefäßes, wegen des Klangs für „auch“ geliehen.
零|雨s 令k|Früher „tröpfeln“: einzelne Regentropfen, dann fast nichts, null.
一||Ein Strich: eins.
二||Zwei Striche: zwei.
三||Drei Striche: drei.
四|囗f 儿f|Früher vier Striche. Die heutige Form ist geliehen.
五||Früher ein Kreuz zwischen zwei Linien. Als Zahl geliehen.
六||Bild einer Hütte, als Zahl geliehen.
七||Ein durchgeschnittener Strich, als Zahl geliehen.
八||Zwei Striche, die auseinandergehen: teilen. Als Zahl geliehen.
九||Bild eines gebogenen Arms, als Zahl geliehen.
十||Ein Kreuz: voll, zehn.
两||Vereinfacht aus 兩: ein Joch mit zwei gleichen Seiten, ein Paar.
几||Bild eines kleinen Tisches. Als „wie viele“ die Kurzform von 幾.
个|人f 丨f|*Ein Mensch auf einem Strich: ein Stück. Vereinfacht aus 個.
岁|山f 夕f|*Berge und Abende ziehen vorbei: ein Jahr mehr. Vereinfacht aus 歲.
多|夕s 夕s|Eins und noch eins davon: viel.
家|宀s 豕s|Ein Schwein unter dem Dach: So sah früher ein Zuhause aus.
爸|父s 巴k|Vater, gesprochen wie ba.
妈|女s 马k|Eine Frau, gesprochen wie ma.
哥|可k 可k|Zweimal der Klang 可. Früher „singen“, heute großer Bruder.
姐|女s 且k|Eine weibliche Verwandte. 且 gab früher den Klang.
弟||Ein Seil, der Reihe nach um eine Waffe gewickelt: Reihenfolge, der jüngere Bruder.
妹|女s 未k|Eine weibliche Verwandte. 未 gibt den ungefähren Klang.
有|𠂇b ⺼s|Eine Hand hält ein Stück Fleisch: haben. Das 月 ist hier kein Mond.
的|白s 勺k|Früher „hell, deutlich“. Als Partikel nur wegen des Klangs.
和|禾k 口s|Stimmen, die zusammenpassen: Harmonie, und.
孩|子s 亥k|Das Kind zeigt die Bedeutung.
子||Bild eines Babys mit großem Kopf und Armen.
儿||Vereinfacht aus 兒, einem Kind mit offenem Kopf. Als Bauteil stehen hier zwei Beine.
女||Bild einer knienden Frau.
口||Bild eines offenen Mundes.
这|文f 辶s|Vereinfacht aus 這. Der Weg blieb übrig: hierher, dieses.
那|冄f 阝s|Früher ein Ortsname, daher der Ort rechts. Heute „jenes“.
老|耂s 匕f|Bild eines alten Menschen mit langem Haar und Stock.
师|丨f 帀f|Vereinfacht aus 師, früher eine Truppe. Dann: wer viele anleitet, Meister.
学|⺍f 冖s 子s|Ein Kind unter einem Dach bekommt etwas beigebracht: lernen.
生||Eine Pflanze wächst aus der Erde: entstehen, leben.
医|匚s 矢s|Ein Pfeil in einem Kasten: Wer Pfeile entfernt und wegräumt, heilt.
先|⺧f 儿s|Ein Fuß vor einem Menschen: vorangehen, zuerst.
士||Bild einer Axt, Zeichen des Kriegers. Später: Gebildeter, Fachmann.
男|田s 力s|Kraft auf dem Feld: Mann.
朋|月f 月f|Zwei gleiche Ketten aus Muschelgeld nebeneinander: Gefährten.
友|𠂇s 又s|Zwei Hände, die einander helfen: Freund.
吃|口s 乞k|Essen tut man mit dem Mund.
喝|口s 曷k|Trinken tut man mit dem Mund.
饭|饣s 反k|Es geht ums Essen.
菜|艹s 采k|Pflanzen, die man pflückt: Gemüse, Gericht.
水||Bild eines fließenden Baches. Als Bauteil links wird daraus 氵.
茶|艹s 人f 木s|Blätter oben, Baum unten: der Teestrauch. *Der Mensch dazwischen pflückt sie.
牛||Bild eines Rinderkopfs mit Hörnern.
奶|女s 乃k|Milch kommt von der Mutter.
米||Bild einer Rispe mit Reiskörnern.
面||Bild eines Gesichts. Für „Nudeln“ die Kurzform von 麵.
条|夂f 木s|Ein Zweig vom Baum: etwas Langes, Schmales.
包|勹b 巳s|Ein ungeborenes Kind, ganz umhüllt: einwickeln.
饺|饣s 交k|Essen. 交 (kreuzen) passt auch zum gefalteten Rand.
鸡|又f 鸟s|Ein Vogel. Der linke Teil ist eine Vereinfachung.
蛋|疋f 虫s|Was Tiere legen: Ei. 虫 steht hier für Kleingetier.
果|田f 木s|Ein Baum mit etwas Rundem obendrauf: Frucht. Kein echtes Feld.
苹|艹s 平k|Eine Pflanze, gesprochen wie 平.
很|彳f 艮k|Früher „widerspenstig gehen“. Heute nur „sehr“, 艮 gibt den Klang.
要|覀f 女f|Bild einer Frau, die die Hände in die Taille stützt. Heute „wollen“.
想|相k 心s|Denken und vermissen geschieht im Herzen.
喜|壴s 口s|Eine Trommel und ein lachender Mund: Freude.
欢|又f 欠s|Ein weit offener Mund: jubeln. Links vereinfacht.
爱|爫f 冖f 友f|In 愛 steckte ein Herz. In der Kurzform steht dafür ein Freund.
太|大b 丶f|Groß, und noch ein Tupfer dazu: zu sehr.
了||Bild eines gewickelten Kindes ohne Arme. Als Partikel nur geliehen.
都|者k 阝s|Rechts der Ort: eine große Stadt. „Alle“ kam später dazu.
真|直f 八f|*Gerade und aufrecht auf festen Beinen: wahr.
做|亻s 故f|Ein Mensch ist die Ursache: etwas tun.
点|占k 灬f|Kleine Tupfer. In 點 stand links Schwarz: Punkt.
些|此k 二s|Zwei oder mehr davon: einige.
买|乛f 头f|Vereinfacht aus 買: Netz und Muschelgeld, also einkaufen.
卖|十f 买b|Kaufen mit etwas obendrauf: verkaufen.
钱|钅s 戋k|Geld war aus Metall.
元|二f 儿s|Betont den Kopf über den Beinen: Anfang. Auch die Währung Yuan.
块|土s 夬k|Ein Klumpen Erde: Stück.
少|小b 丿f|Klein, noch ein Strich weg: wenig.
百|一s 白k|Einmal hundert, gesprochen fast wie 白.
千|丿f 十s|*Zehn mit einem Dach darauf: tausend.
贵|中f 一f 贝s|Muscheln waren Geld: teuer, wertvoll.
便|亻s 更s|Was unpassend ist, ändert der Mensch: bequem. In 便宜 spricht man pián.
宜|宀s 且f|Etwas liegt richtig unter dem Dach: passend.
店|广s 占k|Ein Gebäude, das einen Platz einnimmt: Laden.
商|亠f 丷f 冏f|Früher der Name der Shang-Dynastie. Ihre Leute galten als Händler.
超|走s 召k|Schneller laufen: überholen, super.
市|亠f 巾f|Ein Platz, an dem gehandelt wird: Markt, Stadt.
东||Vereinfacht aus 東, dem Bild eines geschnürten Sacks. Für „Osten“ geliehen.
西||Bild eines Nests oder Korbs. Für „Westen“ geliehen.
衣||Bild eines Gewands mit Kragen und Ärmeln. Als Bauteil links wird daraus 衤.
服|月f 𠬝k|Eine Hand bringt jemanden in Ordnung: sich fügen, dienen, Kleidung.
件|亻s 牛s|*Mensch und Rind, jedes ein Stück für sich: ein Stück.
怎|乍k 心s|Das Herz fragt sich: wie?
样|木s 羊k|Früher ein Baum, heute Form und Muster.
它|宀f 匕f|Früher das Bild einer Schlange. Heute „es“ für Dinge und Tiere.
书||Vereinfacht aus 書: eine Hand mit Pinsel. Geschriebenes, Buch.
本|木s 一s|Ein Strich markiert die Wurzel des Baums: Ursprung, Heft.
杯|木s 不k|Becher waren früher aus Holz.
桌|卓k 木s|Ein Tisch ist aus Holz.
椅|木s 奇k|Ein Stuhl ist aus Holz.
猫|犭s 苗k|Ein Tier, dessen Name wie „miau“ klingt.
狗|犭s 句k|Ein Tier. 句 gab früher den Klang gou.
只|口f 八f|Als Zählwort für Tiere die Kurzform von 隻, einem Vogel auf der Hand.
大||Bild eines Menschen, der Arme und Beine ausbreitet: groß.
小||Drei kleine Tupfer: klein.
新|亲k 斤s|Mit der Axt frisch geschlagenes Holz: neu.
在|才k 土s|An einer Stelle auf der Erde: sich befinden.
里|田s 土s|Feld und Erde: das Dorf. Für „innen“ die Kurzform von 裡.
上||Ein Strich über der Linie: oben.
下||Ein Strich unter der Linie: unten.
前|丷f 月f 刂f|Früher ein Fuß auf einem Boot: vorwärts. Die Teile sind heute nur Form.
后|𠂋f 口f|Früher „Herrscherin“. Für „hinten“ die Kurzform von 後.
外|夕s 卜s|Orakel am Abend waren die Ausnahme: außen.
边|力f 辶s|Dort, wo der Weg endet: Rand, Seite. Vereinfacht aus 邊.
现|王s 见b|Jade glänzt und wird sichtbar: erscheinen, jetzt.
分|八s 刀s|Mit dem Messer in zwei Hälften: teilen, Minute.
钟|钅s 中k|Eine Glocke ist aus Metall: Uhr.
半|丷s 牛f|Ein Rind in zwei Hälften geteilt: halb.
时|日s 寸f|Am Stand der Sonne liest man die Zeit.
间|门s 日s|Die Sonne scheint durch den Türspalt: Zwischenraum.
候|亻s 矦k|Ein Mensch, der wartet und beobachtet.
早|日s 十f|*Die Sonne steigt über den Halm: früh.
午||Bild eines Stößels. Für die Mittagszeit geliehen.
晚|日s 免k|Die Sonne ist weg: Abend.
天|一s 大s|Das Weite über dem großen Menschen: Himmel, Tag.
今||Früher ein umgedrehter Mund. Für „jetzt, heute“ geliehen.
明|日s 月s|Sonne und Mond zusammen: hell.
昨|日s 乍k|Ein anderer Tag: gestern.
年||Früher ein Mensch, der Getreide trägt: einmal Ernte, ein Jahr.
去|土f 厶f|Früher ein Mensch über einer Öffnung: weggehen.
月||Bild der Mondsichel: Mond, Monat.
日||Bild der Sonne: Sonne, Tag.
号|口s 丂k|Laut rufen: Signal, dann Nummer.
星|日s 生k|Früher drei Sonnen: leuchtende Punkte am Himmel.
期|其k 月s|Der Mond misst einen Zeitraum.
第|⺮s 弟k|Beschriftete Bambusstreifen der Reihe nach: der wievielte.
床|广s 木s|Holz im Haus: Bett.
工||Bild eines Werkzeugs: Arbeit.
作|亻s 乍k|Ein Mensch schafft etwas: machen.
公|八s 厶s|Privates aufteilen: öffentlich, allen gehörend.
司|𠃌f 口s|Ein Mund, der Anweisungen gibt: leiten.
班|王s 刂s 王s|Ein Messer teilt Jade in zwei Teile: Gruppen, Klasse, Schicht.
忙|忄s 亡b|Das Herz ist verloren (亡): Man hat keinen Kopf frei.
回||Eine Drehung, wie ein Strudel: zurückkehren.
休|亻s 木s|Ein Mensch lehnt am Baum: ausruhen.
息|自s 心s|Nase (自) und Herz: atmen, ausruhen.
睡|目s 垂b|Die Augenlider hängen herunter: schlafen.
觉|⺍f 冖f 见s|Sehen und merken: fühlen. In 睡觉 spricht man jiào.
白||Herkunft umstritten. Merkhilfe: die Sonne 日 mit einem Lichtstrahl, hell, weiß.
习||Vereinfacht aus 習: ein Flügel. Der junge Vogel übt das Fliegen.
校|木s 交k|Früher ein Holzgestell. Heute Schule.
同|冂f 一f 口s|Alle unter einem Dach sprechen mit einem Mund: gleich.
课|讠s 果k|Unterricht geschieht mit Worten.
问|门k 口s|Ein Mund an der Tür: fragen.
题|是k 页s|页 steht für den Kopf: die Stirn, das Oberste, also Titel und Thema.
说|讠s 兑k|Sprechen tut man mit Worten.
话|讠s 舌s|Worte und Zunge: gesprochene Sprache.
汉|氵s 又f|Früher der Fluss Han. Danach heißen Dynastie und Volk.
语|讠s 吾k|Es geht um Sprache.
文||Bild eines Menschen mit Zeichen auf der Brust: Schrift, Kultur.
写|冖f 与f|Vereinfacht aus 寫: etwas an seinen Platz setzen, also aufschreiben.
读|讠s 卖f|Worte laut lesen. Der rechte Teil ist vereinfacht und hat nichts mit Verkaufen zu tun.
听|口f 斤k|Vereinfacht aus 聽, dort stand ein Ohr. Heute hilft nur der Klang, und auch der wenig.
会|人s 云f|Menschen kommen zusammen: treffen, können.
能||Bild eines Bären: stark, also fähig. „Bär“ schreibt man heute 熊.
来||Bild einer Weizenähre, für „kommen“ geliehen.
到|至s 刂k|Ankommen (至), gesprochen wie Messer (刀 dāo).
坐|人s 人s 土s|Zwei Menschen auf der Erde: sitzen.
车||Bild eines Wagens von oben, stark vereinfacht.
开|一f 廾s|Zwei Hände schieben den Riegel weg: öffnen.
火||Bild einer Flamme. Unten im Zeichen wird daraus oft 灬.
出||Ein Fuß tritt aus einer Grube: hinausgehen.
租|禾s 且k|Pacht zahlte man mit Getreide: mieten.
飞||Vereinfacht aus 飛, dem Bild eines fliegenden Vogels.
机|木s 几k|Früher ein Gerät aus Holz: Maschine.
房|户s 方k|Hinter der Tür: Haus, Zimmer.
住|亻s 主k|Ein Mensch bleibt an einem Ort: wohnen.
看|手s 目s|Eine Hand über dem Auge: schauen.
电||Vereinfacht aus 電: ein Blitz unter dem Regen. Strom.
影|景k 彡s|Drei Striche für Licht und Schatten: Schatten, Bild.
院|阝s 完k|Links der Erdwall: ein Hof mit Mauer.
视|礻k 见s|Es geht ums Sehen. Hier gibt 礻 (shì) ausnahmsweise den Klang.
脑|⺼s 㐫f|Ein Körperteil: Gehirn.
打|扌s 丁k|Schlagen tut man mit der Hand. 丁 gab früher den Klang.
手||Bild einer Hand mit fünf Fingern. Links im Zeichen wird daraus 扌.
喂|口s 畏k|Ein Ruf mit dem Mund: Hallo!
给|纟s 合f|Ein Faden, der anschließt: weiterreichen, geben.
玩|王s 元k|Mit Jade spielen. 王 steht links meist für Jade.
唱|口s 昌k|Singen tut man mit dem Mund.
歌|哥k 欠s|欠 ist ein weit offener Mund: Lied.
冷|冫s 令k|Eis macht kalt.
热|执f 灬s|Unten brennt Feuer: heiß.
雨||Bild von Tropfen, die aus einer Wolke fallen.
雪|雨s 彐f|Regen, den man mit der Hand auffangen kann: Schnee.
非||Bild zweier Flügel, die auseinanderzeigen: nicht so.
常|尚k 巾s|Früher ein Rock aus Stoff, den man ständig trug: immer, oft.
穿|穴s 牙s|Zähne nagen ein Loch: hindurch, dann anziehen.
还|不f 辶s|Den Weg zurückgehen: zurückgeben, noch.
得|彳s 旦f 寸s|Unterwegs mit der Hand etwas finden: bekommen.
高||Bild eines Turms auf einem Tor: hoch.
兴||Vereinfacht aus 興: viele Hände heben gemeinsam etwas hoch. Aufschwung, Freude.
漂|氵s 票k|Auf dem Wasser treiben. In 漂亮 „hübsch“.
亮|亠f 口f 冖f 几f|Wie ein Turm (高), hoch und hell: leuchtend.
病|疒s 丙k|Es geht um Krankheit.
找|扌s 戈f|*Die Hand sucht nach der Waffe: suchen.
可|丁f 口s|Der Mund stimmt zu: können, dürfen.
以||Früher ein Mensch, der etwas trägt: mit etwas, dadurch.
事||Eine Hand hält ein Amtszeichen: Aufgabe, Sache.
知|矢k 口s|Wissen, das schnell wie ein Pfeil aus dem Mund kommt.
道|辶s 首s|Der Kopf zeigt, wohin der Weg geht: Weg.
认|讠s 人k|Mit Worten benennen, was man erkennt.
识|讠s 只k|Etwas mit Worten kennen: Wissen.
正|一s 止s|Der Fuß hält genau an der Linie: richtig, gerade.
吧|口s 巴k|Der Mund zeigt: ein Laut am Satzende.
爷|父s 卩f|Der Vater des Vaters: Opa.
丈||Eine Hand hält einen Messstab: ein Längenmaß, dann ein erwachsener Mann.
夫|一s 大s|Ein erwachsener Mann (大) mit Haarnadel (一): Ehemann.
妻|十f 彐s 女s|Eine Frau mit einer Hand am Haar: Ehefrau.
姓|女s 生b|Von der Mutter geboren: der Familienname kam einst von ihr.
位|亻s 立s|Wo ein Mensch steht: Platz, höfliches Zählwort.
介|人s 丨f|Ein Mensch zwischen zwei Seiten: vermitteln.
绍|纟s 召k|Ein Faden, der verbindet: fortsetzen.
长||Bild eines Menschen mit langem Haar: lang. Als zhǎng: wachsen.
眼|目s 艮k|Es geht ums Auge.
睛|目s 青k|Es geht ums Auge: die Pupille.
颜|彦k 页s|页 ist der Kopf: Gesicht, Gesichtsfarbe.
色|⺈f 巴f|Früher der Gesichtsausdruck: Farbe, Aussehen.
红|纟s 工k|Gefärbte Seide: rot.
黑||Ein Gesicht voll Ruß über dem Feuer: schwarz.
绿|纟s 录k|Gefärbte Seide: grün.
裤|衤s 库k|Ein Kleidungsstück: Hose.
表|毛s 衣s|Die Fellseite des Gewands zeigt nach außen: Oberfläche, zeigen. Auch Uhr.
花|艹s 化k|Eine Pflanze: Blume.
比||Zwei Menschen nebeneinander: vergleichen.
最|日f 取s|Alles auf einmal nehmen: am meisten.
咖|口s 加k|Nur Klang: Der Mund zeigt ein Fremdwort (Kaffee).
啡|口s 非k|Nur Klang: Der Mund zeigt ein Fremdwort (Kaffee).
肉||Bild eines Stücks Fleisch mit Fasern. Als Bauteil sieht es wie 月 aus.
鱼||Bild eines Fischs mit Kopf, Schuppen und Schwanz.
馆|饣s 官b|Ein Haus, in dem man Gäste bewirtet.
酒|氵s 酉b|Flüssigkeit aus dem Krug: Alkohol.
错|钅s 昔k|Früher Metall einlegen, kreuz und quer: durcheinander, falsch.
拿|合s 手s|Die Hand schließt sich (合): nehmen.
送|关f 辶s|Auf den Weg bringen: schicken, begleiten.
跟|足s 艮k|Die Ferse: jemandem auf den Fersen, folgen, mit.
路|足s 各k|Wo Füße gehen: Straße.
走|土f 止s|Oben ein Mensch, unten ein Fuß: gehen.
往|彳s 主k|Unterwegs in eine Richtung: nach.
左|𠂇s 工s|Die Hand, die das Werkzeug hält: links.
右|𠂇b 口s|Die Hand, die zum Mund führt: rechts.
旁|立f 方k|An der Seite. 方 gibt den ungefähren Klang.
地|土s 也k|Es geht um Erde: Boden. 也 gab früher den Klang.
铁|钅s 失k|Ein Metall: Eisen. 失 ist Vereinfachung.
交||Bild eines Menschen mit gekreuzten Beinen: kreuzen, übergeben.
站|立s 占k|Stehen, dann Haltestelle.
场|土s 昜k|Ein Stück freier Boden: Platz.
票|覀f 示f|Früher auffliegende Funken, etwas Leichtes: ein Zettel, Ticket.
从|人s 人s|Ein Mensch folgt dem anderen: von … her.
离|亠f 凶f 禸f|Früher ein Vogel im Fangnetz: sich trennen, entfernt.
远|元k 辶s|Ein langer Weg: weit.
近|斤k 辶s|Ein kurzer Weg: nah.
快|忄s 夬k|Ein leichtes Herz: froh, dann schnell.
慢|忄s 曼b|Das Herz lässt sich Zeit (曼 heißt gedehnt): langsam.
楼|木s 娄b|Holz, Stockwerk auf Stockwerk: mehrstöckiges Haus.
门||Bild eines Tors.
洗|氵s 先k|Waschen tut man mit Wasser.
笔|⺮s 毛s|Bambusrohr mit Haaren: ein Pinsel, heute jeder Stift.
进|井k 辶s|Den Weg hineingehen: eintreten.
过|寸f 辶s|Einen Weg zurücklegen: vorbeigehen.
等|⺮s 寺f|Bambusstreifen ordnen, gleich zu gleich: gleichrangig. Auch „warten“.
运|云k 辶s|Auf den Weg bringen: transportieren, sich bewegen.
动|云f 力s|Mit Kraft: bewegen.
跑|足s 包k|Mit den Füßen: rennen.
步||Zwei Füße hintereinander: Schritt.
游|氵s 斿b|Im Wasser treiben (斿: wehende Fahne): schwimmen, umherziehen.
泳|氵s 永k|Es geht um Wasser: schwimmen.
球|王s 求k|Früher eine runde Jade: Ball.
足||Bild eines Beins mit Fuß. Links im Zeichen wird es schmaler.
篮|⺮s 监k|Aus Bambus geflochten: Korb.
踢|足s 易k|Mit dem Fuß: treten.
跳|足s 兆k|Mit den Füßen: springen.
舞|無k 舛s|Unten zwei Füße in Bewegung: tanzen.
画|一f 田s 凵s|Ein Feld wird mit Linien umrandet: zeichnen, Bild.
每|𠂉f 母k|Eine Frau mit Haarschmuck, geliehen für „jeder“.
经|纟s 𢀖k|Der Längsfaden im Webstuhl: durchlaufen, erleben.
教|孝f 攵s|Mit dem Stock in der Hand (攵): unterrichten.
室|宀s 至b|Unter dem Dach ankommen: Raum.
考|耂s 丂k|Früher „alt“. Heute prüfen, Prüfung.
试|讠s 式k|Mit Worten prüfen: versuchen.
词|讠s 司k|Es geht um Sprache: Wort.
懂|忄s 董k|Im Herzen begreifen: verstehen.
始|女s 台k|Anfang des Lebens bei der Frau: beginnen.
准|冫f 隹k|Kurzform von 準. Genau, erlaubt.
备|夂f 田f|Vereinfacht aus 備: bereithalten.
记|讠s 己k|Worte festhalten: merken, notieren.
忘|亡b 心s|Dem Herzen verloren gegangen (亡): vergessen. 忙 hat dieselben Teile.
完|宀s 元k|Das Haus ist fertig, samt Dach: vollständig.
次|冫f 欠s|Früher ein Mensch, der beim Rasten schnauft: der Nächste, Mal.
身||Bild eines Menschen mit Bauch: Körper.
体|亻s 本s|Die Wurzel (本) des Menschen: Körper.
头||Vereinfacht aus 頭, dort stand rechts der Kopf 頁.
疼|疒s 冬k|Es geht um Krankheit: weh tun.
药|艹s 约k|Heilpflanzen: Medizin.
累|田f 糸s|Fäden türmen sich auf: anhäufen, müde.
舒|舍s 予k|Loslassen (舍) und geben: ausbreiten, bequem.
坏|土s 不k|Mauerwerk zerfällt: kaputt, schlecht.
已||Fast wie 己, aber halb geschlossen. Schon.
就|京s 尤k|京 ist ein hohes Gebäude: hinaufgelangen, dann, sofort.
别|另f 刂s|Mit dem Messer trennen: anders, nicht!
让|讠s 上k|Mit Worten Platz machen: lassen, bitten.
为||Früher eine Hand, die einen Elefanten führt: tun, für.
因|囗s 大s|Ein Mensch auf einer Matte: worauf etwas beruht, Grund.
所|户k 斤s|Früher das Geräusch beim Holzhacken. Heute Ort und „was“.
乐||Vereinfacht aus 樂, einem Saiteninstrument: Musik (yuè) und Freude (lè).
周|冂f 土f 口f|Früher ein dicht bepflanztes Feld: ringsum, Woche.
希|乂s 布f|Locker gewebter Stoff: selten, darum erhofft.
望|亡k 月s 王f|Ein Mensch schaut zum Mond: in die Ferne blicken, hoffen.
告|牛f 口s|Mit dem Mund mitteilen.
诉|讠s 斥k|Mit Worten: erzählen, klagen.
情|忄s 青k|Es geht ums Herz: Gefühl.
意|音s 心s|Der Klang des Herzens: Gedanke, Bedeutung.
思|田f 心s|Oben stand früher das Gehirn, nicht ein Feld. Kopf und Herz: denken.
笑|⺮f 夭k|*Bambus biegt sich im Wind wie jemand, der lacht.
万||Eine alte Kurzform für 萬 (Skorpion), als Zahl geliehen: zehntausend.
旅|方f 𠂉f 氏f|Menschen, die einer Fahne folgen: Reisegruppe.
鸟||Bild eines Vogels mit Schopf und Auge.
晴|日s 青k|Die Sonne scheint, der Himmel ist blau: klares Wetter.
阴|阝s 月s|Die Mondseite des Hügels: Schatten, bewölkt.
虽|口f 虫f|Früher eine Eidechse. Für „obwohl“ geliehen.
然|肰k 灬s|Früher „verbrennen“ (heute 燃). Für „so“ geliehen.
但|亻f 旦k|Für „aber“ geliehen, 旦 gibt den Klang.
自||Bild einer Nase. In China zeigt man auf die Nase, wenn man sich selbst meint.
己||Ein aufgewickelter Faden, für „selbst“ geliehen.
网||Bild eines Netzes. Heute auch das Internet.
帮|邦k 巾s|Früher der Rand eines Stoffschuhs, der ihn stützt: helfen.
着|羊f 目f|Eine Variante von 著: anhaften, dabei sein.
啊|口s 阿k|Der Mund zeigt: ein Ausruf.
阿|阝s 可k|Früher ein Hügel. Heute eine vertraute Vorsilbe für Verwandte.
姨|女s 夷k|Eine weibliche Verwandte: Tante.
叔|上f 小f 又s|Früher eine Hand, die Bohnen sammelt. Für „Onkel“ geliehen.
邻|令k 阝s|Rechts der Ort: die Leute nebenan.
居|尸s 古k|尸 ist ein sitzender Mensch: sich niederlassen, wohnen.
矮|矢s 委k|Ein Pfeil als kurzes Maß: klein von Wuchs.
胖|⺼s 半k|Es geht um den Körper: dick.
瘦|疒s 叟k|Kranke werden mager: dünn.
轻|车s 𢀖k|Ein leichter Wagen: leicht.
发|𠂇f 又f 丶f|Vereinfacht aus 發 (losschicken) und 髮 (Haar). Daher zwei Lesungen, fā und fà.
脸|⺼s 佥k|Ein Körperteil: Gesicht.
耳||Bild eines Ohrs.
朵|几f 木s|Eine Blüte hängt am Baum: Zählwort für Blumen.
嘴|口s 觜k|Es geht um den Mund.
牙||Bild ineinandergreifender Zähne.
脚|⺼s 却k|Ein Körperteil: Fuß.
腿|⺼s 退k|Ein Körperteil: Bein.
短|矢s 豆k|Ein Pfeil als kurzes Maß: kurz.
难|又f 隹s|Früher ein Vogelname. Für „schwierig“ geliehen.
黄||Bild eines Menschen mit Jadeschmuck am Gürtel. Für „gelb“ geliehen.
蓝|艹s 监k|Aus der Indigopflanze gewinnt man Blau.
像|亻s 象b|Ein Abbild des Menschen: ähneln.
衬|衤s 寸k|Kleidung: das Unterfutter. In 衬衫 Hemd.
衫|衤s 彡k|Ein Kleidungsstück: Hemd, Oberteil.
裙|衤s 君k|Ein Kleidungsstück: Rock.
鞋|革s 圭k|Aus Leder: Schuh. 圭 gab früher den Klang.
伞||Bild eines aufgespannten Schirms.
双|又s 又s|Zwei Hände: ein Paar.
张|弓s 长k|Den Bogen spannen: ausbreiten. Zählwort für Flaches.
合|亼s 口s|Ein Deckel passt auf die Öffnung: zusammenpassen.
适|舌f 辶s|Den passenden Weg gehen: geeignet. 舌 ist hier Vereinfachung.
换|扌s 奂k|Mit den Händen tauschen: wechseln.
旧|丨f 日f|*Tag um Tag hinter dem Strich: alt. Vereinfacht aus 舊.
较|车s 交k|Früher ein Teil am Wagen. Heute vergleichen.
更||Früher das Schlagen der Nachtwache: wechseln, noch mehr.
挺|扌s 廷k|Mit der Hand aufrichten: gerade, ziemlich.
单||Bild einer alten Jagdwaffe. Für „einzeln, einfach“ geliehen.
筷|⺮s 快k|Aus Bambus: Essstäbchen.
勺|勹s 丶s|Ein Löffel mit etwas darin.
盘|舟f 皿s|Es geht um Geschirr: Teller.
碗|石s 宛k|Geschirr aus Stein oder Ton: Schale.
瓶|并k 瓦s|瓦 ist gebrannter Ton: Flasche.
饱|饣s 包k|Vom Essen satt. *Und kugelrund wie eingepackt (包).
饿|饣s 我k|Es fehlt Essen: hungrig.
渴|氵s 曷k|Es fehlt Wasser: durstig. 喝 (trinken) hat denselben Klangteil.
甜|舌s 甘s|Die Zunge schmeckt Süßes (甘).
糖|米s 唐k|Aus Getreide gewonnen: Zucker.
糕|米s 羔k|Aus Reismehl: Kuchen.
冰|冫s 水s|Gefrorenes Wasser: Eis.
尝|⺌f 冖f 云f|Vereinfacht aus 嘗: probieren.
鲜|鱼s 羊s|Fisch und Lamm: frisch, köstlich.
瓜||Bild einer Melone an der Ranke.
香|禾s 日f|Duftendes Getreide. Unten stand früher „süß“ (甘).
蕉|艹s 焦k|Eine Pflanze: Banane.
把|扌s 巴k|Mit der Hand greifen.
迎|卬k 辶s|Jemandem auf dem Weg entgegengehen: empfangen.
礼|礻s 乚f|Links der Altar: Ritual, Höflichkeit, Geschenk.
物|牛s 勿k|Das Rind war wertvoller Besitz: Ding.
带|卅f 冖f 巾s|Ein Gürtel aus Stoff: mitbringen, bei sich tragen.
啤|口s 卑k|Nur Klang: Der Mund zeigt ein Fremdwort (Bier).
饮|饣s 欠s|Offener Mund (欠) beim Essen: trinken.
料|米s 斗s|Reis mit der Kelle abmessen: einschätzen, Material.
矿|石s 广k|Aus Stein: Erz, Mineral.
泉|白f 水s|Wasser tritt hervor: Quelle.
方||Bild eines Pflugs oder zweier Boote. Heute Seite, Quadrat, Richtung.
共|廿f 八f|Früher zwei Hände, die gemeinsam etwas halten: zusammen.
般|舟s 殳s|Ein Boot mit der Stange drehen. Heute „Art, Sorte“.
斤||Bild einer Axt. Heute ein Pfund, das wohl nach dem Klang so heißt.
角||Bild eines Horns: Horn, Ecke.
加|力s 口s|Kraft und Mund dazu: hinzufügen.
屋|尸s 至s|Wo man ankommt (至) und sich hinsetzt (尸): Haus.
区|匚s 乂f|Etwas in einem abgeteilten Fach: Bezirk.
层|尸s 云f|Übereinander liegende Dächer: Schicht, Stockwerk.
梯|木s 弟b|Holz, Stufe für Stufe der Reihe nach (弟): Leiter, Treppe.
卫||Vereinfacht aus 衛: rundherum Wache halten, schützen.
箱|⺮s 相k|Aus Bambus: Kiste.
沙|氵s 少s|Wo wenig Wasser ist, sieht man Sand.
空|穴s 工k|Ein Hohlraum: leer.
调|讠s 周k|Worte abstimmen: Melodie, Tonfall.
灯|火s 丁k|Früher brannte darin Feuer: Lampe.
搬|扌s 般k|Mit den Händen: tragen, umziehen.
安|宀s 女s|Eine Frau unter dem Dach: friedlich, sicher.
静|青k 争f|Ruhig. 青 gibt den Klang.
环|王s 不f|Ein Ring aus Jade: Ring, umgeben.
境|土s 竟k|Wo das Land aufhört: Grenze, Gebiet.
扫|扌s 彐s|Hand und Besen: fegen.
干||Bild eines Schilds oder Stocks. Steht heute für „trocken“ (gān) und „tun“ (gàn).
净|冫s 争k|Klar wie Eis: sauber.
脏|⺼s 庄k|Als Körperteil zàng: Organ. Als zāng die Kurzform für „schmutzig“.
刷|尸f 巾s 刂s|Mit Tuch und Klinge abwischen: bürsten.
澡|氵s 喿k|Es geht um Wasser: baden.
放|方k 攵s|Mit der Hand wegtreiben: loslassen, stellen.
丢|丿f 去s|Weggehen (去) lassen: verlieren, wegwerfen.
收|丩k 攵s|Mit der Hand: einsammeln, bekommen.
处|夂s 卜f|Ein Fuß bleibt stehen: Ort.
园|囗s 元k|Etwas mit Zaun drumherum: Garten, Park.
城|土s 成k|Ein Wall aus Erde: Stadt.
图|囗s 冬f|In einem Rahmen: Bild, Karte.
附|阝s 付k|Ein kleiner Hügel neben dem großen: angrenzend.
马||Bild eines Pferds mit Mähne und Beinen, vereinfacht.
街|行s 圭k|行 ist eine Kreuzung: Straße. 圭 steht mittendrin und gab den Klang.
银|钅s 艮k|Ein Metall: Silber.
行||Bild einer Kreuzung: gehen (xíng), Reihe und Geschäft (háng).
宾|宀s 兵f|Wer unter das Dach kommt: Gast.
向||Bild eines Fensters in einer Hauswand: Richtung.
南||Bild einer Glocke oder Trommel, für „Süden“ geliehen.
北||Zwei Menschen Rücken an Rücken. Man wandte dem Norden den Rücken zu.
山||Bild von drei Gipfeln.
河|氵s 可k|Es geht um Wasser: Fluss.
海|氵s 每k|Es geht um Wasser: Meer. 每 gab früher den Klang.
汽|氵s 气b|Wasser und Luft: Dampf.
船|舟s 㕣k|Ein Boot: Schiff.
辆|车s 两b|Zählwort für Wagen. 两 steht für die zwei Räder.
骑|马s 奇k|Auf dem Pferd: reiten.
全|人f 王s|Reine Jade ohne Fehler: ganz, vollständig.
心||Bild eines Herzens. Links im Zeichen wird daraus 忄.
迟|尺k 辶s|Langsam auf dem Weg: zu spät.
接|扌s 妾k|Mit der Hand annehmen: empfangen, abholen.
护|扌s 户k|Die Hand davorhalten: schützen.
照|昭b 灬s|Hell (昭) wie Feuer: leuchten, Foto.
李|木s 子b|Ein Baum mit Früchten: Pflaume. Auch der Name Li.
假|亻s 叚k|Vom Menschen gemacht: falsch (jiǎ). Als jià: Urlaub.
片||Ein halbierter Baumstamm: Scheibe, flaches Stück.
相|木s 目s|Das Auge prüft den Baum: genau ansehen, einander.
拍|扌s 白k|Mit der Hand: klatschen, ein Foto schießen.
算|⺮s 目f 廾s|Zwei Hände mit Bambusstäbchen: rechnen.
决|冫f 夬k|Früher Wasser, das den Damm durchbricht: entscheiden.
定|宀s 疋s|Unter dem Dach den Fuß abstellen: fest, bestimmt.
特|牛s 寺k|Früher ein Zuchtbulle, der hervorsticht: besonders.
季|禾s 子s|Junges Getreide: Jahreszeit.
节|艹s 卩k|Die Knoten im Bambus: Abschnitt, Fest.
春|𡗗f 日s|Sprossen in der Sonne: Frühling.
夏|一f 自f 夂f|Früher ein großer Mensch. Für „Sommer“ gebraucht.
秋|禾s 火s|Reifes Getreide, rotgelb wie Feuer: Herbst.
冬|夂f ⺀s|Unten zwei Tupfer Eis: Winter.
阳|阝s 日s|Die Sonnenseite des Hügels: Sonne, hell. Gegenstück zu 阴.
风|几f 乂f|Vereinfacht aus 風: Wind.
刮|舌f 刂s|Mit dem Messer schaben. Auch vom Wind: wehen.
凉|冫s 京k|Eis macht kühl.
变|亦f 又s|Eine Hand greift ein: verändern.
化|亻s 匕s|Ein Mensch und einer auf dem Kopf: Verwandlung.
成|戊f 丁k|Mit dem Werkzeug vollenden: werden, gelingen.
越|走s 戉k|Hinüberlaufen: überqueren, je mehr.
草|艹s 早k|Es geht um Pflanzen: Gras.
树|木s 对k|Es geht um Holz: Baum.
熊|能b 灬f|能 war das Bild eines Bären. Die vier Punkte sind hier wohl nur Form.
羊||Bild eines Schafkopfs mit Hörnern.
毛||Bild von Haaren oder einer Feder.
养|羊b 介f|Schafe versorgen: aufziehen, halten.
怕|忄s 白k|Es geht ums Gefühl: Angst haben. *Man wird weiß vor Schreck.
害|宀s 丰f 口s|Unter dem Dach fällt ein böses Wort: Schaden.
爬|爪s 巴k|Mit Krallen: klettern, kriechen.
聪|耳s 总k|Wer gut hört, ist klug.
奇|大s 可k|Groß und auffällig: seltsam.
怪|忄s 圣f|Ein Gefühl: Das ist sonderbar.
刚|冈k 刂s|Hart wie eine Klinge: fest. Dann: gerade eben.
才||Ein Keimling, der gerade durchbricht: erst, eben erst. Auch Talent.
久||Ein Mensch, der von hinten festgehalten wird: lange.
平||Eine Waage im Gleichgewicht: eben, flach.
末|木s 一s|Ein Strich markiert die Spitze des Baums: Ende. Gegenstück zu 本.
刻|亥k 刂s|Mit dem Messer einritzen. Eine Kerbe der Wasseruhr: Viertelstunde.
级|纟s 及k|Fäden der Reihe nach: Stufe, Klasse.
初|衤s 刀s|Der erste Schnitt in den Stoff: Anfang.
板|木s 反k|Aus Holz: Brett.
数|娄k 攵s|Mit der Hand abzählen: zählen, Zahl.
育|𠫓s ⺼s|Oben ein Kind bei der Geburt: aufziehen.
历|厂f 力k|Hindurchgehen: erleben, Geschichte. 力 gibt den Klang.
史|口f 又s|Eine Hand hält die Schreibtafel: Geschichte.
绩|纟s 责k|Gesponnene Fäden: geleistete Arbeit.
业||Vereinfacht aus 業, einem Gestell für Glocken: Beruf, Gewerbe.
努|奴k 力s|Mit Kraft: sich anstrengen.
力||Bild eines Pflugs, für den man Kraft braucht.
典|册s 八f|Schriftrollen, mit Händen gehalten: Standardwerk.
铅|钅s 㕣k|Ein Metall: Blei.
纸|纟s 氏k|Papier entstand aus Fasern.
句|勹f 口s|Worte, die eine Einheit bilden: Satz.
页||Bild eines Menschen mit großem Kopf. Als Bauteil: Kopf. Allein: Buchseite.
复|𠂉f 日f 夂s|Unten ein Fuß: zurückkehren, noch einmal.
练|纟s 柬k|Seide immer wieder kochen: üben.
查|木s 旦f|Früher ein Holzfloß. Heute nachprüfen.
答|⺮f 合s|Es passt zusammen (合): antworten.
清|氵s 青b|Wasser, so klar, dass es blaugrün schimmert: klar.
楚|林s 疋k|Früher ein Dornstrauch. In 清楚 „deutlich“.
容|宀s 谷s|Haus und Tal haben Platz: enthalten.
易||Früher Flüssigkeit, die umgegossen wird: wechseln, leicht.
简|⺮s 间k|Ein schmaler Bambusstreifen zum Schreiben: kurz, einfach.
言||Ein Mund, aus dem etwas herauskommt: Worte. Links im Zeichen wird daraus 讠.
留|卯k 田s|Beim Feld bleiben: zurückbleiben.
讲|讠s 井f|Mit Worten: erklären, erzählen.
声|士f 𠃜f|Vereinfacht aus 聲, dort stand unten ein Ohr: Geräusch, Stimme.
音|立f 日f|Früher ein Mund mit Zunge und einem Strich darin: Ton.
解|角s 刀s 牛s|Mit dem Messer das Horn vom Rind lösen: lösen, erklären.
遍|扁k 辶s|Den ganzen Weg ab: überall, einmal ganz durch.
法|氵s 去s|Wasser fließt (去) und findet seinen Pegel: Regel, Gesetz.
办|力s 八f|Mit Kraft: erledigen.
提|扌s 是k|Mit der Hand hochheben: ansprechen.
必|心f 丿f|Früher der Griff einer Waffe, hat mit Herz nichts zu tun. Unbedingt.
须|彡s 页s|Haare (彡) am Kopf (页): früher „Bart“. Für „müssen“ geliehen.
理|王s 里k|Jade nach ihrer Maserung schleifen: ordnen, Vernunft.
议|讠s 义k|Mit Worten: beraten.
参|厶f 大f 彡f|Früher drei Sterne über einem Menschen: teilnehmen.
结|纟s 吉k|Einen Faden knoten: verbinden.
束|木s 口s|Eine Schnur um Holz: Bündel.
重||Ein Mensch mit einer schweren Last: schwer (zhòng). Als chóng: noch einmal.
需|雨s 而f|Im Regen warten müssen: brauchen.
应|广f ⺍f 一f|In 應 steckte ein Herz: innerlich zustimmen, sollen.
该|讠s 亥k|Mit Worten vereinbart: sollen.
求||Bild eines Pelzes, den jeder haben wollte: bitten, suchen.
助|且k 力s|Kraft dazugeben: helfen.
用||Bild eines Eimers: benutzen.
邮|由k 阝s|Rechts der Ort: eine Poststation.
信|亻s 言s|Der Mensch steht zu seinem Wort: glauben, Brief.
码|石s 马k|Früher Zählsteine: Nummer.
注|氵s 主k|Wasser eingießen: sich auf etwas richten.
闻|门k 耳s|Das Ohr an der Tür: hören. Heute auch riechen.
报|扌s 𠬝k|Etwas überbringen: melden, Zeitung.
卡|上s 下s|Weder rauf noch runter: feststecken. Karte (car-d) nur nach dem Klang.
感|咸k 心s|Es geht ums Herz: fühlen.
冒|冃b 目s|Eine Mütze über den Augen: vorwagen, aufsteigen.
烧|火s 尧k|Mit Feuer: brennen, Fieber.
检|木s 佥k|Früher ein hölzernes Siegel: prüfen.
健|亻s 建k|Ein Mensch, der aufrecht steht: gesund, kräftig.
康|广f 隶f|Es geht einem gut: gesund.
锻|钅s 段b|Metall mit Schlägen (段): schmieden.
炼|火s 柬k|Metall im Feuer läutern: trainieren.
顾|厄f 页s|Den Kopf umdrehen: zurückblicken, sich kümmern.
担|扌s 旦k|Mit der Hand auf die Schulter nehmen: tragen, übernehmen.
急|刍f 心s|Das Herz drängt: eilig.
差|⺶f 工f|Nicht gleichmäßig: Unterschied, schlecht.
赛|宀f 贝s|Muschelgeld als Preis: Wettkampf.
员|口f 贝f|Früher ein runder Kessel. Heute: Mitglied, Person mit einer Aufgabe.
羽||Bild von zwei Federn.
坚|刂f 又f 土s|Harte Erde: fest.
持|扌s 寺k|Mit der Hand festhalten.
终|纟s 冬b|Das Ende des Fadens, wie der Winter (冬) das Ende des Jahres.
于||Ein altes Zeichen für „in, an“, nur Form.
目||Bild eines Auges, aufrecht gestellt.
演|氵s 寅k|Früher weit fließendes Wasser: ausbreiten, vorführen.
故|古b 攵s|Was früher (古) geschah und wirkt: Ursache, alt.
趣|走s 取b|Dorthin laufen, wo man etwas haben will (取): Interesse.
戏|又f 戈s|Ein Tanz mit Waffen: Spiel, Schauspiel.
世||Dreimal zehn: dreißig Jahre, eine Generation. Dann: Welt.
界|田s 介b|Was zwischen (介) Feldern liegt: Grenze, Bereich.
哭|口s 口s 犬f|Zwei laute Münder: weinen. *Der Hund heult mit.
满|氵s 㒼k|Voll Wasser: voll.
愿|原k 心s|Vom Herzen: Wunsch.
惯|忄s 贯b|Was das Herz immer wieder durchläuft (贯): gewohnt sein.
突|穴s 犬s|Ein Hund springt aus dem Loch: plötzlich.
其||Bild eines Korbs. Geliehen für „sein, jenes“.
实|宀s 头f|In 實 waren Schätze unter dem Dach: voll, echt.
当||Vereinfacht aus 當: einander entsprechen, gerade dann.
婚|女s 昏b|Die Braut wurde in der Dämmerung (昏) geholt: heiraten.
聊|耳s 卯k|Mit den Ohren dabei: plaudern.
总|丷f 口f 心s|Alles im Herzen beisammen: insgesamt, immer.
咱|口s 自k|So sagt man mit dem Mund: wir.
而||Bild eines Bartes. Geliehen für „und, aber“.
且||Bild eines Altars oder Gestells. Geliehen für „außerdem“.
如|女k 口s|Dem Wort folgen: so wie, falls.
除|阝s 余k|Früher eine Treppe am Hang: wegnehmen.
或|戈s 口s 一s|Mit Waffen einen Ort schützen: ein Gebiet. Für „oder“ geliehen.
者|耂f 日f|Heute eine Endung: jemand, der etwas tut.
又||Bild einer rechten Hand. Allein heißt es „wieder“.
概|木s 既k|Ein Holz zum Glattstreichen des Kornmaßes: im Großen und Ganzen.
乎||Ein Laut, der aufsteigt: alte Fragepartikel.
极|木s 及k|Der höchste Balken im Dach: äußerst.
种|禾s 中k|Es geht um Getreide: Samen, Sorte.
主||Bild einer Lampe mit Flamme: das Wichtigste, Herr.
被|衤s 皮k|Aus Stoff: Decke. Heute auch „wird (von)“.
借|亻s 昔k|Unter Menschen: leihen.
选|先k 辶s|Losschicken, wen man will: auswählen.
择|扌s 𠬤k|Mit der Hand: auswählen.
直|十s 目s 一f|Das Auge schaut geradeaus: gerade.
遇|禺k 辶s|Auf dem Weg: begegnen.
受|爫s 冖f 又s|Eine Hand gibt, eine nimmt: empfangen.
封|圭s 寸s|Eine Hand pflanzt einen Baum als Grenze: verschließen. Zählwort für Briefe.
活|氵s 舌f|Sprudelndes Wasser: lebendig.
响|口s 向k|Ein lauter Mund: klingen.
展|尸s 㠭f|Sich ausstrecken: entfalten, zeigen.
根|木s 艮k|Es geht um den Baum: Wurzel.
据|扌s 居k|Mit der Hand festhalten: sich stützen auf.
务|夂f 力s|Mit Kraft: sich um etwas bemühen, Aufgabe.
段||Mit dem Werkzeug Stücke vom Fels schlagen: Abschnitt.
`

// Bauteile, die kein Kurszeichen sind: Teil | Pinyin | Bedeutung | Vollform oder Hinweis | Teile mit Rolle | Erklärung
export const PARTS = `
亻|rén|Mensch|Kurzform von 人||Steht links. Zeigt: Es geht um Menschen oder ihr Tun.
氵|shuǐ|Wasser|Kurzform von 水||Drei Tropfen, links. Zeigt: Flüssigkeit, Fluss, Waschen.
讠|yán|Sprache, Worte|Kurzform von 言||Steht links. Zeigt: Sprechen, Fragen, Wissen.
扌|shǒu|Hand|Kurzform von 手||Steht links. Zeigt: etwas mit der Hand tun.
忄|xīn|Herz, Gefühl|Kurzform von 心||Steht links. Zeigt: Gefühle und Gedanken.
艹|cǎo|Gras, Pflanze|Kurzform von 草||Zwei Halme, oben. Zeigt: Pflanzen und was aus ihnen entsteht.
饣|shí|Essen|Kurzform von 食||Steht links. Zeigt: Essen, Hunger, Bewirten.
钅|jīn|Metall|Kurzform von 金||Steht links. Zeigt: Metall und Dinge daraus, auch Geld.
纟|sī|Faden, Seide|Kurzform von 糸||Steht links. Zeigt: Fäden, Stoff, Farben, Verbindung.
衤|yī|Kleidung|Kurzform von 衣||Links, mit zwei Punkten rechts. Zeigt: Kleidungsstücke.
礻|shì|Altar, Ritual|Kurzform von 示||Links, nur ein Punkt rechts. Zeigt: Götter und Bräuche.
犭|quǎn|Hund, Tier|Kurzform von 犬||Steht links. Zeigt: Tiere mit Fell.
灬|huǒ|Feuer|Form von 火||Vier Flammen, unten. Zeigt: Hitze. In einigen Zeichen nur noch vier Punkte.
冫|bīng|Eis|||Zwei Tropfen, links. Zeigt: Kälte. In einigen Zeichen nur vereinfachtes Wasser.
⺀|bīng|Eis|Form von 冫||Zwei Tupfer unten.
辶|chuò|gehen, Weg|||Links und unten herum. Zeigt: Bewegung, Weg, Entfernung.
宀|mián|Dach, Haus|||Steht oben. Zeigt: Haus und Zuhause.
冖|mì|Decke, Dach|||Wie ein Deckel ohne Punkt obendrauf.
广|guǎng|Gebäude|||Ein Dach mit offener Seite. Zeigt: Gebäude und Räume. Allein heute „weit“.
厂|hǎn|Abhang|||Eine Felswand. Allein heute chǎng, Fabrik.
疒|nè|Krankheit|||Ein Bett mit Kranken. Zeigt: Schmerz und Krankheit.
囗|wéi|Umrandung|||Größer als 口 und immer außen herum. Zeigt: Grenze, Zaun.
匚|fāng|Kasten|||Nach rechts offen. Etwas liegt darin.
阝|-|Hügel (links) oder Ort (rechts)|Kurzform von 阜 oder 邑||Links ein Hügel oder Erdwall (阳, 院), rechts eine Stadt oder ein Ort (都, 邮).
⺮|zhú|Bambus|Kurzform von 竹||Steht oben. Zeigt: Dinge aus Bambus, auch Stifte und Schriftliches.
⺼|ròu|Fleisch, Körper|Kurzform von 肉||Sieht aus wie 月 (Mond), meint aber Fleisch. Zeigt: Körperteile.
刂|dāo|Messer|Kurzform von 刀||Steht rechts. Zeigt: schneiden, trennen, ritzen.
刀|dāo|Messer|||Bild eines Messers.
攵|pū|Hand mit Stock|Kurzform von 攴||Steht rechts. Zeigt: etwas veranlassen oder tun.
彳|chì|Schritt, Straße|linke Hälfte von 行||Steht links. Zeigt: unterwegs sein.
夂|zhǐ|Fuß|||Ein Fuß, der von oben kommt. Oft nur noch Form.
欠|qiàn|offener Mund|||Ein Mensch, der den Mund aufreißt. Zeigt: singen, trinken, jubeln. Allein heute „schulden“.
爫|zhuǎ|Hand von oben|Form von 爪||Finger, die nach unten greifen.
爪|zhuǎ|Kralle|||Bild einer greifenden Klaue.
尸|shī|sitzender Mensch|||Zeigt: wohnen, Haus. Allein heute „Leiche“.
皿|mǐn|Schale|||Bild einer Schale auf einem Fuß. Zeigt: Geschirr.
酉|yǒu|Weinkrug|||Bild eines Krugs. Zeigt: Alkohol und Gegorenes.
贝|bèi|Muschel, Geld|||Muscheln waren das erste Geld. Zeigt: Wert, Kauf, Preis.
隹|zhuī|Vogel|||Bild eines Vogels mit kurzem Schwanz.
虫|chóng|Kleingetier|||Bild einer Schlange. Zeigt: Insekten und Kriechtiere.
豕|shǐ|Schwein|||Bild eines Schweins, hochkant.
犬|quǎn|Hund|||Ein großer 大 mit einem Punkt als Ohr. Links im Zeichen wird daraus 犭.
木|mù|Baum, Holz|||Bild eines Baums mit Ästen und Wurzeln. Zeigt: Bäume und Dinge aus Holz.
禾|hé|Getreide|||Ein Baum 木 mit hängender Ähre. Zeigt: Getreide und Ernte.
土|tǔ|Erde|||Ein Erdhügel auf dem Boden. Zeigt: Boden, Orte, Gebäude.
石|shí|Stein|||Ein Brocken unter einer Felswand. Zeigt: Stein und Geschirr.
田|tián|Feld|||Bild eines Felds mit Wegen.
玉|yù|Jade|||Drei Jadeplättchen an einer Schnur. Links im Zeichen steht dafür 王.
王|wáng|Jade, König|||Links im Zeichen ist es Jade (玉) und zeigt: Schmuck, Kostbares. Allein heißt es König.
糸|mì|Faden|||Bild eines gedrehten Fadens. Links im Zeichen wird daraus 纟.
巾|jīn|Tuch|||Bild eines hängenden Tuchs. Zeigt: Stoff.
弓|gōng|Bogen|||Bild eines Bogens zum Schießen.
矢|shǐ|Pfeil|||Bild eines Pfeils. Mit ihm maß man kurze Längen.
戈|gē|Waffe|||Bild einer Hellebarde. Zeigt: Kampf, Schutz.
舟|zhōu|Boot|||Bild eines Boots.
革|gé|Leder|||Bild einer abgezogenen Tierhaut.
瓦|wǎ|Ziegel, Ton|||Zeigt: Dinge aus gebranntem Ton.
斗|dǒu|Kelle|||Bild einer Schöpfkelle, ein altes Maß.
户|hù|Tür, Haushalt|||Ein Türflügel, die Hälfte eines Tors.
穴|xué|Höhle||宀s 八f|
父|fù|Vater|||Eine Hand mit Steinaxt.
母|mǔ|Mutter|||Eine Frau mit betonter Brust.
立|lì|stehen|||Ein Mensch, der auf dem Boden steht.
止|zhǐ|Fuß, anhalten|||Bild eines Fußabdrucks.
疋|shū|Fuß|||Eine Form von 足.
首|shǒu|Kopf|||Ein Kopf mit Haar über dem Auge.
舌|shé|Zunge|||Eine Zunge, die aus dem Mund kommt.
夕|xī|Abend|||Eine Mondsichel, halb verdeckt.
彡|shān|Striche, Haare|||Zeigt: Haare, Muster, Schatten.
𠂇|yòu|Hand|Form von 又||Eine Hand, die von der Seite greift. In 友, 左, 右 und 有.
寸|cùn|Hand mit Maß|||Eine Hand mit einem Punkt am Puls: ein Daumenbreit.
廾|gǒng|zwei Hände|||Steht unten: Zwei Hände halten etwas hoch.
彐|jì|Hand, Besen|||Heute nur noch die Form einer Hand oder eines Besens.
殳|shū|Hand mit Waffe|||Zeigt: schlagen, bewegen.
勹|bāo|umhüllen|||Ein gebeugter Mensch, der etwas umschließt.
巳|sì|ungeborenes Kind|||Ein eingerolltes Wesen.
厶|sī|für sich, privat|||Ein geschlossener Kreis: eigenes. Oft nur Form.
耂|lǎo|alt|oberer Teil von 老||Zeigt: hohes Alter. Oft nur Form.
匕|bǐ|Mensch auf dem Kopf, Löffel|||Je nach Zeichen ein umgedrehter Mensch oder ein Löffel.
卩|jié|kniender Mensch|||Steht rechts.
凵|kǎn|Grube, Rahmen|||Nach oben offen.
丨|gǔn|senkrechter Strich|||
丿|piě|schräger Strich|||
丶|zhǔ|Punkt|||
乚|yǐn|Haken|||
乛|-|Haken oben|||
丷|-|zwei Tupfer|umgedrehtes 八||Oft ein geteiltes Ganzes, meist nur Form.
亠|tóu|Deckel|||Nur Form.
冂|jiōng|Rahmen|||
⺈|-|gebeugter Mensch|Form von 刀 oder 人||
⺌|xiǎo|klein|Form von 小||
⺍|-|drei Tupfer|||Nur Form, oft eine Vereinfachung.
𠂉|-|Strich mit Dach|||Nur Form.
⺧|-|Fuß|||Hier ein vereinfachter Fuß.
⺶|yáng|Schaf|Form von 羊||
𠂋|-|Rahmen|||Nur Form.
𠃌|-|Haken|||Nur Form.
𠃜|-|Rest von 聲|||Nur Form.
帀|zā|Rest von 師|||Nur Form.
冄|rǎn|alte Form von 冉|||Nur Form.
覀|xī|Hände an der Taille, Deckel|||Sieht aus wie 西, hat aber nichts mit Westen zu tun.
卜|bǔ|Orakel|||Ein Riss in einem Orakelknochen.
冏|jiǒng|Fenster|||Nur Form.
卅|sà|dreißig|||Hier nur Form.
廿|niàn|zwanzig|||Hier nur Form.
乂|yì|gekreuzt|||Zwei gekreuzte Striche, oft nur Form.
𡗗|-|sprießende Pflanzen|||Vereinfacht aus Gras und Keimling.
尔|ěr|du (alt)|||Altes Wort für „du“.
射|shè|schießen||身f 寸s|Eine Hand schießt mit dem Bogen. 身 ist hier aus einem Bogen entstanden.
各|gè|jeder||夂s 口f|Ein Fuß, der ankommt. Als Klangteil: ge, ke, lu.
青|qīng|blaugrün||生s 月f|Die Farbe junger Pflanzen. Einer der besten Klangteile: qing, jing.
丩|jiū|umschlingen|||Zwei Ranken.
尼|ní|Nonne, nah||尸s 匕f|
令|lìng|Befehl||人s 卩s|Jemand befiehlt, ein anderer kniet. Klangteil für ling, leng, lin.
巴|bā|Schlange (alt)|||Einer der häufigsten Klangteile: ba, pa.
未|wèi|noch nicht||木s 一f|Ein Baum, der noch austreibt.
亥|hài|zwölftes Tierzeichen|||Klangteil für hai, ke, gai.
乞|qǐ|betteln|||
曷|hé|was (alt)||日f 勹f 人f|Klangteil für he und ke.
反|fǎn|umdrehen||厂f 又s|Eine Hand dreht etwas um. Klangteil für fan und ban.
采|cǎi|pflücken||爫s 木s|Eine Hand greift in den Baum.
乃|nǎi|also (alt)|||Klangteil für nai.
艮|gèn|sich umsehen||目s 匕s|Ein Mensch, der zurückblickt. Klangteil für gen, hen, yin, yan.
壴|zhù|Trommel|||Bild einer Trommel auf einem Ständer.
占|zhān|einnehmen; Orakel||卜s 口s|Der Mund deutet das Orakel. Klangteil für dian und zhan.
此|cǐ|dies||止s 匕s|Hier, wo der Fuß steht.
戋|jiān|klein, wenig||戈s|Klangteil für qian, xian, jian.
夬|guài|Bruch|||Eine Hand, die etwas bricht. Klangteil für kuai und jue.
召|zhào|herbeirufen||刀k 口s|Klangteil für zhao, chao, shao.
𠬝|fú|sich fügen||卩s 又s|Eine Hand drückt einen Knienden nieder.
乍|zhà|plötzlich|||Klangteil für zuo, zha, zen.
卓|zhuó|herausragend||卜f 早f|
苗|miáo|Keimling||艹s 田s|Was auf dem Feld sprießt.
亲|qīn|verwandt||立f 木f|Klangteil für xin.
矦|hóu|Fürst|alte Form von 侯||
免|miǎn|vermeiden|||Klangteil für wan und mian.
丂|kǎo|Atem, Axtstiel|||Klangteil für kao, hao, ke.
亡|wáng|verloren, fliehen|||Bedeutung und Klang zugleich in 忙 und 忘.
垂|chuí|herabhängen|||Bild hängender Blätter.
兑|duì|tauschen||丷f 口s 儿s|Klangteil für shuo, dui, tui.
吾|wú|ich (alt)||五k 口s|
与|yǔ|und, geben|||
云|yún|Wolke|||Bild einer Wolke. Ersetzt in Kurzzeichen oft kompliziertere Teile.
至|zhì|ankommen|||Ein Pfeil, der im Boden steckt.
景|jǐng|Aussicht||日s 京k|
㐫|xiōng|Schädel (vereinfacht)|||
丁|dīng|Nagel|||Klangteil für ding, deng, da.
畏|wèi|fürchten|||
昌|chāng|blühend||日s 曰f|
执|zhí|festhalten||扌s 丸f|
尚|shàng|noch, hoch||⺌f 冂f 口f|Klangteil für chang, shang, tang.
旦|dàn|Morgendämmerung||日s 一s|Die Sonne über dem Horizont.
丙|bǐng|das Dritte|||Klangteil für bing.
彦|yàn|gebildeter Mann||立f 厂f 彡s|
录|lù|aufzeichnen||彐f 水f|
库|kù|Lager||广s 车s|Wagen in einem Gebäude.
取|qǔ|nehmen||耳s 又s|Eine Hand nimmt ein Ohr, früher als Kriegsbeute.
官|guān|Amt, Beamter|||
昔|xī|früher|||Klangteil für cuo, jie, xi.
失|shī|verlieren|||
昜|yáng|Sonne steigt|||In Kurzform rechts in 场. Klangteil für chang, yang, tang.
示|shì|Altar, zeigen|||Bild eines Opfertischs.
凶|xiōng|Unheil||乂f 凵s|
禸|róu|Fußspur|||Nur Form.
曼|màn|gedehnt||日f 罒f 又s|
娄|lóu|aufgereiht||米f 女f|Klangteil für lou und shu.
井|jǐng|Brunnen|||Bild einer Brunneneinfassung.
寺|sì|Tempel, Amt||土f 寸s|Klangteil für chi, shi, te.
斿|yóu|wehende Fahne||方f 𠂉f 子s|
永|yǒng|ewig|||Bild eines verzweigten Flusses.
监|jiān|überwachen||刂f 皿s|Jemand beugt sich über eine Wasserschale. Klangteil für lan.
兆|zhào|Vorzeichen|||Risse im Orakelknochen. Klangteil für tiao und tao.
無|wú|nicht|||Hier der obere Teil. Früher ein tanzender Mensch.
舛|chuǎn|zwei Füße|||Zwei Füße, die auseinanderzeigen.
𢀖|jīng|Längsfaden|vereinfacht aus 巠||Klangteil für jing und qing.
孝|xiào|Achtung vor den Eltern||耂s 子s|Das Kind trägt den Alten.
式|shì|Muster||弋f 工k|
董|dǒng|beaufsichtigen||艹f 重k|
台|tái|Bühne||厶k 口f|Klangteil für shi, tai, zhi.
约|yuē|verabreden||纟s 勺k|
舍|shě|loslassen; Hütte||人s 舌f|
予|yǔ|geben|||
京|jīng|Hauptstadt|||Bild eines hohen Gebäudes. Klangteil für liang und jing.
尤|yóu|besonders|||
另|lìng|anderer||口f 力f|
布|bù|Stoff||𠂇f 巾s|
斥|chì|zurückweisen||斤f 丶f|
夭|yāo|geknickt|||Ein Mensch mit schiefem Kopf.
氏|shì|Familie, Sippe|||
肰|rán|Hundefleisch||⺼s 犬s|Nur noch als Klangteil.
邦|bāng|Staat||丰k 阝s|
夷|yí|fremdes Volk||大s 弓s|Ein Mensch mit Bogen.
古|gǔ|alt||十s 口s|Durch zehn Münder weitererzählt. Klangteil für gu, ku, ju.
委|wěi|anvertrauen||禾k 女s|
叟|sǒu|alter Mann|||
佥|qiān|alle|||Klangteil für lian, jian, xian.
觜|zī|Schnabel||此k 角s|
却|què|jedoch, zurückgehen||去f 卩s|
退|tuì|zurückgehen||艮f 辶s|
豆|dòu|Bohne; Opfergefäß|||Bild einer Schale auf hohem Fuß.
象|xiàng|Elefant; Bild|||Bild eines Elefanten mit Rüssel.
君|jūn|Herrscher||尹s 口s|
圭|guī|Jadetafel||土f 土f|Klangteil für xie, jie, gui.
亼|jí|Deckel|||
奂|huàn|leuchtend|||
廷|tíng|Hof des Kaisers|||
宛|wǎn|gebogen||宀s 夗k|
并|bìng|nebeneinander|||Zwei Menschen Seite an Seite.
甘|gān|süß|||Ein Mund, der etwas Gutes darin behält.
唐|táng|Tang-Dynastie|||Klangteil für tang.
羔|gāo|Lamm||羊s 灬s|Ein Lamm über dem Feuer.
焦|jiāo|verbrannt||隹s 灬s|Ein Vogel über dem Feuer.
卬|áng|aufblicken|||
勿|wù|nicht!|||Klangteil für wu.
卑|bēi|niedrig|||Klangteil für pi und bei.
争|zhēng|streiten|||Zwei Hände zerren an einer Sache. Klangteil für jing und zheng.
竟|jìng|zu Ende||音s 儿f|
庄|zhuāng|Dorf, Gehöft||广s 土s|
喿|zào|Vogelgeschrei||品s 木s|Viele Schnäbel im Baum. Klangteil für zao und cao.
付|fù|bezahlen, geben||亻s 寸s|Eine Hand gibt jemandem etwas.
兵|bīng|Soldat|||Zwei Hände mit einer Axt.
㕣|yǎn|Sumpfland||几f 口s|Klangteil für chuan und qian.
尺|chǐ|Fuß (Längenmaß)|||
妾|qiè|Nebenfrau||立f 女s|
昭|zhāo|hell||日s 召k|
叚|jiǎ|leihen (alt)|||
亦|yì|auch|||Ein Mensch, dessen Achseln markiert sind.
戊|wù|Axt (alt)|||
戉|yuè|Streitaxt|||
丰|fēng|üppig|||
圣|shèng|heilig||又f 土f|
冈|gāng|Bergrücken|||Klangteil für gang.
及|jí|erreichen|||Eine Hand erwischt einen Menschen von hinten. Klangteil für ji.
𠫓|tū|neugeborenes Kind|||Ein umgedrehtes 子: das Kind kommt mit dem Kopf voran.
责|zé|Verantwortung|||
奴|nú|Diener||女s 又s|
册|cè|Heft|||Bambusstreifen, mit einer Schnur verbunden.
柬|jiǎn|Brief, auswählen|||Rechts in 练 und 炼 vereinfacht. Klangteil für lian.
林|lín|Wald||木s 木s|Zwei Bäume.
谷|gǔ|Tal||八s 口s|
卯|mǎo|geteilt|||Klangteil für liu und liao.
扁|biǎn|flach||户s 册s|Klangteil für bian und pian.
义|yì|Gerechtigkeit|vereinfacht aus 義||
吉|jí|Glück||士s 口s|
由|yóu|aus, von|||Klangteil für you und chou.
咸|xián|alle; salzig|||
冃|mào|Mütze|||
尧|yáo|sagenhafter Kaiser|||Klangteil für shao, rao, xiao.
建|jiàn|bauen||聿s 廴s|
隶|lì|Diener|||Hier nur Form.
厄|è|Not|||Hier Rest von 雇 (gù), das den Klang gab.
刍|chú|Heu|||Hier nur Form.
寅|yín|drittes Tierzeichen|||
㒼|mán|gleichmäßig voll|||
原|yuán|Ursprung||厂s 白f 小f|Eine Quelle unter dem Felsen.
贯|guàn|auffädeln||毌s 贝s|Muschelgeld an einer Schnur.
昏|hūn|Dämmerung||氏f 日s|Die Sonne ist unten.
余|yú|übrig|||
既|jì|schon||艮s 旡s|Ein Mensch hat fertig gegessen und dreht sich weg.
皮|pí|Haut|||Eine Hand zieht ein Fell ab. Klangteil für bei, pi, po.
𠬤|zé|vereinfacht aus 睪|||Klangteil für ze und yi.
禺|yú|Affe (alt)|||Klangteil für yu und ou.
㠭|zhǎn|ausbreiten|||
罒|wǎng|Netz, Auge quer|||
曰|yuē|sagen|||Breiter als 日.
丸|wán|Kügelchen|||Hier nur Form.
弋|yì|Pfeil mit Schnur|||
尹|yǐn|Verwalter|||Eine Hand mit einem Stab.
夗|yuàn|sich drehen||夕s 卩s|
品|pǐn|Ware||口s 口s 口s|Drei Münder.
聿|yù|Pinsel|||Eine Hand hält einen Pinsel.
廴|yǐn|langer Schritt|||
毌|guàn|durchbohren|||
旡|jì|satt, abgewandt|||
`

// Kurszeichen, die als Bauteil etwas anderes meinen als allein: Zeichen | Bedeutung als Bauteil
export const AS_PART = `
儿|Beine, Mensch
八|teilen
几|kleiner Tisch
页|Kopf
自|Nase
斤|Axt
又|Hand
且|Altar, Gestell
月|Mond
日|Sonne
十|zehn, viele
身|Körper
力|Kraft
牙|Zähne
羊|Schaf
毛|Haare
元|Kopf, Anfang
米|Reis
子|Kind
女|Frau
门|Tor
目|Auge
口|Mund
角|Horn
句|Satz
士|Gebildeter
更|ändern
本|Wurzel
包|einwickeln
头|Kopf
车|Wagen
行|Kreuzung, gehen
长|lang
相|gegenseitig, ansehen
生|wachsen, leben
者|jemand, der
主|Herr, Lampe
重|schwer
去|weggehen
走|laufen
气|Luft, Dampf
向|Richtung
两|zwei, Paar
票|Zettel
方|Seite, Richtung
只|nur
`
