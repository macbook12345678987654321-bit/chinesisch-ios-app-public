// Alltagsgespräche zum Anhören. Vorausgesetzt sind die Wörter bis HSK 2; alles andere zeigt die App vorher als neues Wort.
// WORDS: Hanzi|Pinyin mit Tonziffern|Deutsch (nur Wörter, die nicht in HSK 1 bis 3 stehen)
// Mit ~ beginnen durchschaubare Zusammensetzungen, die nicht als neu angekündigt werden.
// TALKS: # Titel|Situation   dann Sprecher|Satz|Deutsch   dann ?Frage|richtig|falsch|falsch
export const TALK_WORDS = `
没|mei2|nicht (bei Vergangenem); nicht haben
好的|hao3 de5|okay, gut
哦|o4|ach so
哎呀|ai1 ya1|oje, ach
没事|mei2 shi4|macht nichts, schon gut
没问题|mei2 wen4 ti2|kein Problem
小雨|xiao3 yu3|Xiaoyu (Name)
小王|xiao3 wang2|Xiao Wang (Name)
杯|bei1|Becher, Glas (Zähleinheit)
度|du4|Grad
点菜|dian3 cai4|Essen bestellen
服务员|fu2 wu4 yuan2|Bedienung
辣|la4|scharf
火锅|huo3 guo1|Feuertopf (Hotpot)
打包|da3 bao1|zum Mitnehmen einpacken
微信|wei1 xin4|WeChat
扫码|sao3 ma3|QR-Code scannen
师傅|shi1 fu5|Meister (Anrede für Fahrer und Handwerker)
堵车|du3 che1|im Stau stehen
打折|da3 zhe2|Rabatt geben
预订|yu4 ding4|reservieren, buchen
嗓子|sang3 zi5|Hals, Kehle
咳嗽|ke2 sou5|husten
快递|kuai4 di4|Paket, Lieferdienst
房租|fang2 zu1|Miete
剪|jian3|schneiden
加班|jia1 ban1|Überstunden machen
密码|mi4 ma3|Passwort
无线网|wu2 xian4 wang3|WLAN
充电|chong1 dian4|aufladen
退|tui4|zurückgeben
窗户|chuang1 hu5|Fenster
座位|zuo4 wei4|Sitzplatz
健身房|jian4 shen1 fang2|Fitnessstudio
加油|jia1 you2|Los, du schaffst das!
散步|san4 bu4|spazieren gehen
修|xiu1|reparieren
够|gou4|genug, reichen
上海|shang4 hai3|Shanghai
嗯|en4|hm, ja
老板|lao3 ban3|Chef, Ladenbesitzer
对了|dui4 le5|übrigens
好记|hao3 ji4|leicht zu merken
订|ding4|bestellen, buchen
祝|zhu4|wünschen
晚安|wan3 an1|gute Nacht
主意|zhu3 yi5|Idee
平米|ping2 mi3|Quadratmeter
亮|liang4|hell
小票|xiao3 piao4|Kassenzettel
就要|jiu4 yao4|gleich, sehr bald
交|jiao1|abgeben
线|xian4|Kabel, Linie
当|dang1|arbeiten als, sein
连|lian2|sogar (连 … 都)
~点儿|dianr3|ein bisschen
~试试|shi4 shi5|mal probieren
~看看|kan4 kan5|mal ansehen
~坐坐|zuo4 zuo5|sich kurz hinsetzen
~聊聊|liao2 liao5|ein bisschen plaudern
~楼下|lou2 xia4|unten im Haus
~吃饭|chi1 fan4|essen
~妈|ma1|Mama
~回到|hui2 dao4|zurückkehren zu
~咖啡店|ka1 fei1 dian4|Café
~好好儿|hao3 haor1|gut, in Ruhe
~充|chong1|aufladen
~结|jie2|heiraten (kurz für 结婚)
`

export const TALKS = `
# Kaffee zum Mitnehmen|Anna bestellt im Café.
店员|你好！ 想 喝 点儿 什么？|Hallo! Was möchtest du trinken?
安娜|我 要 一 杯 咖啡， 谢谢。|Einen Kaffee bitte, danke.
店员|大 杯 还是 小 杯？|Groß oder klein?
安娜|大 杯。|Groß.
店员|要 热 的 还是 冰 的？|Heiß oder mit Eis?
安娜|今天 太 热 了， 要 冰 的 吧。|Heute ist es so heiß, lieber mit Eis.
店员|好的。 还 要 别的 吗？ 我们 的 面包 很 好吃。|Okay. Sonst noch etwas? Unser Brot ist sehr lecker.
安娜|那 再 要 一 个 小 面包。 一共 多少 钱？|Dann noch ein kleines Brot. Was macht das zusammen?
店员|三 十 五 块。 在 这儿 喝 还是 打包？|35 Yuan. Zum Hiertrinken oder zum Mitnehmen?
安娜|打包。 可以 用 微信 吗？|Zum Mitnehmen. Kann ich mit WeChat zahlen?
店员|可以， 请 在 这儿 扫码。|Ja, bitte hier den Code scannen.
安娜|好 了。 谢谢， 再见！|Erledigt. Danke, tschüss!
?Was für einen Kaffee nimmt Anna?|Groß und mit Eis|Klein und heiß|Groß und heiß
?Was kauft sie noch?|Ein kleines Brot|Einen Kuchen|Einen Tee

# Mit dem Taxi zum Flughafen|Anna hat es eilig.
安娜|师傅， 您 好！ 我 去 机场。|Guten Tag! Zum Flughafen, bitte.
司机|好的。 您 几 点 的 飞机？|Okay. Um wie viel Uhr geht Ihr Flug?
安娜|下午 三 点 半。 现在 去， 时间 够 吗？|Um halb vier nachmittags. Reicht die Zeit, wenn wir jetzt fahren?
司机|现在 才 十 二 点， 没问题。|Es ist erst zwölf, kein Problem.
安娜|路上 会 堵车 吗？|Gibt es unterwegs Stau?
司机|这 个 时间 车 不 多。 四 十 分钟 就 到 了。|Um diese Zeit sind wenig Autos unterwegs. In 40 Minuten sind wir da.
安娜|太 好 了。|Sehr gut.
司机|您 汉语 说 得 真 好！ 您 是 哪 国 人？|Sie sprechen wirklich gut Chinesisch! Woher kommen Sie?
安娜|我 是 德国 人， 在 北京 学 汉语。|Ich bin Deutsche und lerne in Peking Chinesisch.
司机|这 次 是 回 国 吗？|Fliegen Sie jetzt nach Hause?
安娜|不 是， 我 去 上海 看 朋友， 星期天 就 回来。|Nein, ich besuche Freunde in Shanghai, am Sonntag bin ich schon zurück.
?Wann fliegt Anna?|Um halb vier|Um zwölf|Um vier
?Warum fliegt sie?|Sie besucht Freunde|Sie fliegt nach Deutschland zurück|Sie muss arbeiten

# Was machen wir am Wochenende?|Li Ming ruft Anna an.
安娜|喂， 李明， 什么 事？|Hallo, Li Ming, was gibt's?
李明|安娜， 你 星期 六 有 时间 吗？|Anna, hast du am Samstag Zeit?
安娜|上午 我 要 学习， 下午 没 事。|Vormittags muss ich lernen, nachmittags habe ich nichts vor.
李明|那 我们 下午 去 看 电影， 怎么样？|Wollen wir dann am Nachmittag ins Kino?
安娜|好 啊！ 看 什么 电影？|Gern! Welchen Film?
李明|有 一 个 中国 电影， 大家 都 说 很 有意思。|Es gibt einen chinesischen Film, alle sagen, er ist sehr interessant.
安娜|我 怕 我 听 不 懂。|Ich habe Angst, dass ich nichts verstehe.
李明|别 担心， 电影 下面 有 汉字。|Keine Sorge, unten im Film stehen Schriftzeichen.
安娜|汉字 太 快 了， 我 也 看 不 完！|Die Zeichen sind zu schnell, die schaffe ich auch nicht!
李明|没关系， 看 完 以后 我 给 你 介绍。|Macht nichts, nach dem Film erkläre ich dir alles.
安娜|好！ 那 星期 六 下午 两 点， 在 电影院 门口 见。|Gut! Dann Samstag um zwei vor dem Kino.
?Wann treffen sie sich?|Samstag um zwei|Samstagvormittag|Sonntag um zwei
?Wovor hat Anna Angst?|Dass sie den Film nicht versteht|Dass sie zu spät kommt|Dass es keine Karten gibt

# Im Restaurant|Li Ming und Anna haben Hunger.
李明|服务员， 我们 点菜！|Bedienung, wir möchten bestellen!
服务员|来 了！ 两 位 吃 点儿 什么？|Ich komme! Was möchten Sie beide essen?
李明|安娜， 你 能 吃 辣 吗？|Anna, kannst du scharf essen?
安娜|能 吃 一点儿， 别 太 辣。|Ein bisschen, aber nicht zu scharf.
李明|那 要 一 条 鱼， 不 要 太 辣。|Dann einen Fisch, nicht zu scharf.
服务员|好的。 还 要 什么？|Okay. Was noch?
安娜|有 没有 饺子？|Gibt es Teigtaschen?
服务员|有， 有 肉 的， 也 有 鸡蛋 的。|Ja, mit Fleisch und auch mit Ei.
安娜|要 鸡蛋 的。 再 要 两 碗 米饭。|Mit Ei bitte. Und noch zwei Schalen Reis.
服务员|喝 什么？|Was trinken Sie?
李明|一 杯 绿茶， 一 杯 水。 菜 能 快 一点儿 吗？ 我们 很 饿。|Einen grünen Tee und ein Wasser. Geht das Essen etwas schneller? Wir haben großen Hunger.
服务员|没问题， 十 分钟 就 好！|Kein Problem, in zehn Minuten ist es fertig!
?Welche Teigtaschen nimmt Anna?|Die mit Ei|Die mit Fleisch|Die mit Fisch
?Wie lange dauert das Essen?|Zehn Minuten|Zwanzig Minuten|Eine halbe Stunde

# Wo ist die U-Bahn?|Anna fragt auf der Straße nach dem Weg.
安娜|您 好， 请问 地铁 站 怎么 走？|Guten Tag, wie komme ich bitte zur U-Bahn?
路人|你 要 去 哪儿？|Wohin möchtest du denn?
安娜|我 要 去 北京 大学。|Zur Peking-Universität.
路人|哦， 你 往 前 走， 看见 银行 就 往 右 走。|Ach so. Geh geradeaus, und bei der Bank gehst du nach rechts.
安娜|往 前 走， 到 银行 往 右。 远 吗？|Geradeaus, bei der Bank rechts. Ist es weit?
路人|不 远， 走路 五 分钟。 地铁 站 就 在 超市 旁边。|Nein, fünf Minuten zu Fuß. Die U-Bahn ist direkt neben dem Supermarkt.
安娜|要 坐 几 站？|Wie viele Stationen muss ich fahren?
路人|六 站。 你 也 可以 坐 公交车， 但是 公交车 比 地铁 慢。|Sechs. Du kannst auch den Bus nehmen, aber der ist langsamer als die U-Bahn.
安娜|那 我 还是 坐 地铁 吧。 谢谢 您！|Dann nehme ich doch lieber die U-Bahn. Vielen Dank!
路人|不客气。 路上 慢 点儿！|Gern geschehen. Komm gut an!
?Wo ist die U-Bahn-Station?|Neben dem Supermarkt|Neben der Bank|Hinter der Universität
?Wie viele Stationen muss Anna fahren?|Sechs|Fünf|Zwei

# Diese Jacke ist zu teuer|Xiaoyu und Anna kaufen Kleidung.
安娜|小雨， 你 看 这 件 衣服 怎么样？|Xiaoyu, wie findest du dieses Kleidungsstück?
小雨|很 漂亮， 但是 红色 的 比 黑色 的 更 好看。|Sehr schön, aber das rote sieht noch besser aus als das schwarze.
安娜|请问， 红色 的 有 大 一点儿 的 吗？|Entschuldigung, gibt es das rote etwas größer?
店员|有， 您 试试 这 件。|Ja, probieren Sie das hier.
安娜|嗯， 不 大 也 不 小。 多少 钱？|Hm, nicht zu groß und nicht zu klein. Was kostet es?
店员|四 百 八 十 块。|480 Yuan.
小雨|太 贵 了！ 能 便宜 一点儿 吗？|Zu teuer! Geht es etwas günstiger?
店员|今天 打折， 三 百 八 十 块。|Heute gibt es Rabatt, 380 Yuan.
小雨|网上 差不多 的 衣服 才 两 百 多 块。|Im Internet kostet so etwas nur gut 200 Yuan.
店员|网上 的 不 能 试 啊。 这样 吧， 三 百 五 十， 不 能 再 少 了。|Im Internet kann man nichts anprobieren. Na gut, 350, weniger geht nicht.
安娜|好， 我 买 了！|Gut, ich nehme es!
?Welche Farbe kauft Anna?|Rot|Schwarz|Weiß
?Wie viel bezahlt sie am Ende?|350 Yuan|380 Yuan|480 Yuan

# Beim Arzt|Li Ming geht es nicht gut.
医生|你 哪儿 不 舒服？|Was fehlt dir?
李明|我 头 疼， 嗓子 也 疼。|Ich habe Kopfschmerzen und Halsschmerzen.
医生|什么 时候 开始 的？|Seit wann?
李明|昨天 晚上。 我 晚上 没 睡 好。|Seit gestern Abend. Ich habe nachts nicht gut geschlafen.
医生|咳嗽 吗？|Hustest du?
李明|有点儿 咳嗽。|Ein bisschen.
医生|我 看看。 三 十 八 度， 有点儿 发烧。 你 感冒 了。|Lass mal sehen. 38 Grad, leichtes Fieber. Du bist erkältet.
李明|我 明天 能 去 上班 吗？|Kann ich morgen zur Arbeit gehen?
医生|不 行， 要 在 家 休息 两 天。 多 喝 热 水， 少 说话。|Nein, du musst dich zwei Tage zu Hause ausruhen. Viel heißes Wasser trinken und wenig sprechen.
李明|要 吃 药 吗？|Muss ich Medikamente nehmen?
医生|要。 这 个 药 一 天 吃 三 次， 饭 后 吃。|Ja. Dieses Medikament dreimal am Tag nach dem Essen.
李明|好的， 谢谢 医生。|Okay, danke.
?Was hat Li Ming?|Eine Erkältung mit leichtem Fieber|Bauchschmerzen|Schmerzen in der Hand
?Wie oft soll er das Medikament nehmen?|Dreimal am Tag|Zweimal am Tag|Einmal am Tag

# Das Paket ist da|Der Paketbote ruft an.
快递员|喂， 你好， 是 李 女士 吗？ 你 的 快递 到 了。|Hallo, ist da Frau Li? Ihr Paket ist da.
小雨|你好！ 我 现在 不 在 家， 我 在 公司 上班。|Hallo! Ich bin gerade nicht zu Hause, ich bin in der Firma.
快递员|家 里 有 人 吗？|Ist jemand zu Hause?
小雨|没有。 你 能 放 在 门口 吗？|Nein. Können Sie es vor die Tür stellen?
快递员|东西 有点儿 大， 放 门口 不 太 安全。|Es ist ziemlich groß, vor der Tür ist es nicht so sicher.
小雨|那 能 不 能 晚上 再 来？ 我 七 点 到 家。|Können Sie dann abends noch einmal kommen? Ich bin um sieben zu Hause.
快递员|我 六 点 就 下班 了。 楼下 有 个 超市， 放 在 那儿 行 吗？|Ich habe schon um sechs Feierabend. Unten ist ein Supermarkt, geht es dort?
小雨|行， 我 认识 超市 的 老板。 谢谢 你！|Ja, ich kenne den Besitzer. Vielen Dank!
快递员|不客气。 别 忘 了 拿 啊！|Gern. Vergessen Sie nicht, es abzuholen!
?Wo ist Xiaoyu gerade?|In der Firma|Zu Hause|Im Supermarkt
?Wohin kommt das Paket?|In den Supermarkt|Vor die Tür|In die Firma

# Neu im Büro|Xiao Wang lernt seine Kollegin kennen.
小雨|你好， 你 是 新 来 的 同事 吧？|Hallo, du bist bestimmt der neue Kollege?
小王|对， 今天 是 我 第 一 天 上班。 我 姓 王。|Ja, heute ist mein erster Arbeitstag. Ich heiße Wang.
小雨|欢迎 你， 小王！ 我 叫 小雨， 就 坐 在 你 旁边。|Willkommen, Xiao Wang! Ich bin Xiaoyu, ich sitze direkt neben dir.
小王|太 好 了！ 请问， 洗手间 在 哪儿？|Super! Wo ist bitte die Toilette?
小雨|出 了 门 往 左 走， 电梯 旁边 就 是。|Zur Tür raus und nach links, gleich neben dem Aufzug.
小王|谢谢。 大家 中午 在 哪儿 吃饭？|Danke. Wo esst ihr mittags?
小雨|楼下 有 很 多 小 饭馆， 又 便宜 又 好吃。 中午 我们 一起 去 吧！|Unten gibt es viele kleine Restaurants, günstig und lecker. Lass uns mittags zusammen gehen!
小王|好 啊！ 对了， 无线网 的 密码 是 什么？|Gern! Übrigens, wie ist das WLAN-Passwort?
小雨|八 个 八。|Achtmal die Acht.
小王|真 好记！|Leicht zu merken!
?Wo sitzt Xiaoyu?|Neben Xiao Wang|Am Fenster|In einem anderen Stockwerk
?Wie lautet das WLAN-Passwort?|Achtmal die Acht|Sechsmal die Sechs|Der Name der Firma

# Im Hotel|Anna kommt spät an.
前台|晚上 好！ 您 预订 房间 了 吗？|Guten Abend! Haben Sie ein Zimmer reserviert?
安娜|订 了， 在 网上 订 的。 我 叫 安娜。|Ja, im Internet. Ich heiße Anna.
前台|请 给 我 看 一下 您 的 护照。 您 住 三 天， 对 吗？|Zeigen Sie mir bitte Ihren Pass. Sie bleiben drei Tage, richtig?
安娜|对。 有 没有 安静 一点儿 的 房间？|Ja. Haben Sie ein etwas ruhigeres Zimmer?
前台|有， 八 楼 的 房间 很 安静， 窗户 外面 是 公园。|Ja, die Zimmer im achten Stock sind sehr ruhig, vor dem Fenster ist ein Park.
安娜|太 好 了！ 早饭 几 点 开始？|Wunderbar! Ab wann gibt es Frühstück?
前台|早上 六 点 半 到 十 点， 在 二 楼。|Von halb sieben bis zehn, im zweiten Stock.
安娜|房间 里 能 上网 吗？|Gibt es im Zimmer Internet?
前台|能， 密码 就 是 您 的 房间 号。|Ja, das Passwort ist Ihre Zimmernummer.
安娜|好的， 谢谢！|Okay, danke!
前台|不客气， 电梯 在 右边。 祝 您 晚安！|Gern, der Aufzug ist rechts. Gute Nacht!
?Wie lange bleibt Anna?|Drei Tage|Zwei Tage|Eine Woche
?Wo gibt es Frühstück?|Im zweiten Stock|Im achten Stock|Im Park

# Das Handy ist weg|Li Ming sucht im Zimmer.
李明|哎呀， 我 的 手机 呢？ 你 看见 了 吗？|Oje, wo ist mein Handy? Hast du es gesehen?
小雨|没 看见。 你 最后 一 次 用 是 什么 时候？|Nein. Wann hast du es zuletzt benutzt?
李明|刚才 打车 的 时候。|Vorhin, im Taxi.
小雨|是 不 是 忘 在 车 上 了？|Hast du es vielleicht im Auto vergessen?
李明|不 知道！ 怎么办？ 我 的 照片 都 在 里面！|Keine Ahnung! Was jetzt? Da sind alle meine Fotos drin!
小雨|别 着急， 我 给 你 打 个 电话。|Ganz ruhig, ich rufe dich mal an.
李明|你 听， 有 声音！|Hör mal, da klingelt etwas!
小雨|好像 在 你 的 书包 里。|Es scheint in deiner Tasche zu sein.
李明|没有 啊， 书包 里 只有 书 和 本子。|Nein, in der Tasche sind nur Bücher und Hefte.
小雨|你 站 起来 看看。|Steh mal auf und schau nach.
李明|哦…… 我 坐 在 手机 上面 了。|Oh … ich habe auf dem Handy gesessen.
小雨|你 真 是 的！|Du bist mir einer!
?Wo war das Handy?|Li Ming saß darauf|Im Taxi|In der Tasche
?Wie finden sie es?|Xiaoyu ruft an|Der Taxifahrer ruft an|Sie räumen das Zimmer auf

# Feuertopf am Abend|Wer kann wirklich scharf essen?
小王|安娜， 你 吃 过 火锅 吗？|Anna, hast du schon mal Feuertopf gegessen?
安娜|还 没 吃 过， 我 一直 想 试试。|Noch nicht, ich wollte das schon immer probieren.
小王|那 今天 晚上 一起 去 吧， 我 请客！|Dann gehen wir heute Abend zusammen hin, ich lade dich ein!
安娜|真 的 吗？ 太 谢谢 你 了！ 火锅 辣 不 辣？|Wirklich? Vielen Dank! Ist der Feuertopf scharf?
小王|有 辣 的， 也 有 不 辣 的。 我们 可以 要 一半 辣， 一半 不 辣。|Es gibt scharfen und nicht scharfen. Wir können halb und halb nehmen.
安娜|好 主意！ 里面 放 什么？|Gute Idee! Was kommt da rein?
小王|什么 都 可以 放： 肉、 鱼、 菜， 还 有 面条儿。|Alles Mögliche: Fleisch, Fisch, Gemüse und auch Nudeln.
安娜|要 等 多 长 时间？|Wie lange muss man warten?
小王|肉 放 进去， 一 分钟 就 能 吃 了。|Fleisch rein, und nach einer Minute kann man es essen.
安娜|听 起来 真 不错！ 几 点 去？|Das klingt wirklich gut! Wann gehen wir?
小王|六 点 走 吧， 去 晚 了 就 没有 座位 了。|Um sechs. Wenn wir zu spät kommen, gibt es keinen Platz mehr.
?Was macht Xiao Wang?|Er lädt Anna ein|Er kocht zu Hause|Er isst nichts Scharfes
?Warum gehen sie schon um sechs?|Später gibt es keinen Platz mehr|Das Restaurant schließt früh|Anna muss früh schlafen

# Telefonat mit Mama|Mütter machen sich Sorgen.
妈妈|喂， 儿子， 吃饭 了 吗？|Hallo, mein Sohn, hast du schon gegessen?
李明|吃 了， 妈。 你们 身体 怎么样？|Ja, Mama. Wie geht es euch?
妈妈|我们 都 很 好。 你 最近 工作 忙 不 忙？|Uns geht es gut. Hast du zurzeit viel Arbeit?
李明|有点儿 忙， 这 个 星期 每 天 都 加班。|Ziemlich viel, diese Woche mache ich jeden Tag Überstunden.
妈妈|别 太 累 了， 晚上 早 点儿 睡觉。|Überanstreng dich nicht, geh abends früher schlafen.
李明|知道 了， 妈。|Ja, Mama.
妈妈|北京 冷 了 吧？ 多 穿 点儿 衣服！|In Peking ist es jetzt kalt, oder? Zieh dich warm an!
李明|妈， 现在 是 夏天！|Mama, es ist Sommer!
妈妈|夏天 房间 里 开 空调， 也 会 冷！|Im Sommer läuft die Klimaanlage, da wird es auch kalt!
李明|好 好 好， 我 多 穿 一点儿。|Ja, ja, ich ziehe mehr an.
妈妈|对了， 你 什么 时候 带 女朋友 回 家 啊？|Übrigens, wann bringst du mal eine Freundin mit nach Hause?
李明|妈， 我 要 开会 了， 再见！|Mama, ich muss in eine Besprechung, tschüss!
?Welche Jahreszeit ist es?|Sommer|Winter|Herbst
?Warum legt Li Ming schnell auf?|Mama fragt nach einer Freundin|Er hat Hunger|Der Akku ist leer

# Schöne Wohnung, hohe Miete|Anna sieht sich ein Zimmer an.
房东|请 进！ 这 个 房间 有 二 十 平米。|Bitte kommen Sie herein! Das Zimmer hat 20 Quadratmeter.
安娜|房间 很 干净， 也 很 亮。|Das Zimmer ist sauber und hell.
房东|对， 上午 有 太阳。 床、 桌子 和 空调 都 是 新 的。|Ja, vormittags scheint die Sonne herein. Bett, Tisch und Klimaanlage sind neu.
安娜|可以 做饭 吗？|Kann man hier kochen?
房东|可以， 冰箱 和 洗衣机 也 都 有。|Ja, Kühlschrank und Waschmaschine gibt es auch.
安娜|离 地铁 站 远 不 远？|Ist es weit zur U-Bahn?
房东|很 近， 走路 三 分钟。|Ganz nah, drei Minuten zu Fuß.
安娜|房租 一 个 月 多少 钱？|Wie hoch ist die Miete im Monat?
房东|四 千 五。|4500.
安娜|有点儿 贵， 四 千 行 不 行？|Etwas teuer, gehen auch 4000?
房东|你 住 一 年 的话， 四 千 二。|Wenn Sie ein Jahr bleiben, 4200.
安娜|我 想 一 想， 明天 告诉 您。|Ich überlege es mir und sage Ihnen morgen Bescheid.
?Wie weit ist die U-Bahn?|Drei Minuten zu Fuß|Zehn Minuten zu Fuß|Zwanzig Minuten mit dem Bus
?Was antwortet Anna am Ende?|Sie will bis morgen überlegen|Sie nimmt das Zimmer|Es ist ihr zu klein

# Beim Friseur|Nur ein bisschen kürzer, bitte!
理发师|你好， 想 怎么 剪？|Hallo, wie soll ich schneiden?
李明|短 一点儿 就 行， 别 剪 太 短。|Einfach etwas kürzer, aber nicht zu kurz.
理发师|前面 呢？ 要 看见 眼睛 吧？|Und vorne? Die Augen sollen frei sein, oder?
李明|对， 前面 也 剪 一点儿。|Ja, vorne auch ein bisschen.
理发师|你 是 学生 吗？|Bist du Student?
李明|不 是， 我 已经 工作 三 年 了。|Nein, ich arbeite schon seit drei Jahren.
理发师|看 起来 真 年轻！ 好 了， 你 看看， 怎么样？|Du siehst wirklich jung aus! So, schau mal, wie ist es?
李明|啊！ 这么 短！|Ah! So kurz!
理发师|没事， 头发 长 得 快， 两 个 星期 就 好 了。|Macht nichts, Haare wachsen schnell, in zwei Wochen ist es gut.
李明|可是 我 明天 要 见 女朋友 的 爸爸 妈妈！|Aber morgen treffe ich die Eltern meiner Freundin!
理发师|那 我 给 你 打折 吧。|Dann gebe ich dir Rabatt.
?Was ist das Problem?|Die Haare sind zu kurz|Die Haare sind zu lang|Es ist zu teuer
?Wen trifft Li Ming morgen?|Die Eltern seiner Freundin|Seinen Chef|Seine Lehrerin

# Im Zug|Jemand sitzt auf Annas Platz.
安娜|不好意思， 这 好像 是 我 的 座位。|Entschuldigung, das scheint mein Platz zu sein.
乘客|是 吗？ 我 看看 票。 我 是 十 二 号。|Wirklich? Ich schaue auf meine Karte. Ich habe Nummer 12.
安娜|这儿 是 十 一 号， 十 二 号 在 那边。|Hier ist Nummer 11, Nummer 12 ist dort drüben.
乘客|哎呀， 对不起， 我 看 错 了！|Oh, Entschuldigung, ich habe mich verguckt!
安娜|没事。 你 想 坐 在 窗户 旁边 吗？|Macht nichts. Möchtest du am Fenster sitzen?
乘客|想， 我 喜欢 看 外面。|Ja, ich schaue gern raus.
安娜|那 我们 换 一下 吧， 我 想 睡 一会儿。|Dann tauschen wir doch, ich möchte ein bisschen schlafen.
乘客|太 谢谢 你 了！ 你 也 去 上海 吗？|Vielen Dank! Fährst du auch nach Shanghai?
安娜|对。 到 了 以后， 你 能 叫 我 一下 吗？|Ja. Kannst du mich wecken, wenn wir da sind?
乘客|没问题， 你 睡 吧！|Kein Problem, schlaf ruhig!
?Welche Platznummer hat Anna?|Elf|Zwölf|Zehn
?Warum tauscht sie den Platz?|Sie möchte schlafen|Sie möchte rausschauen|Ihr ist kalt

# Eine Überraschung für Anna|Li Ming und Xiaoyu planen.
李明|小雨， 下 个 星期 三 是 安娜 的 生日。|Xiaoyu, nächsten Mittwoch hat Anna Geburtstag.
小雨|是 吗？ 我们 给 她 准备 什么 礼物？|Wirklich? Was schenken wir ihr?
李明|她 喜欢 喝 茶， 送 她 一 个 漂亮 的 杯子， 怎么样？|Sie trinkt gern Tee. Wie wäre eine schöne Tasse?
小雨|不错！ 我 去 买 杯子， 你 去 买 蛋糕。|Gut! Ich kaufe die Tasse, du den Kuchen.
李明|好。 要 告诉 她 吗？|Okay. Sagen wir es ihr?
小雨|当然 不 要！ 就 说 我们 一起 学习。|Natürlich nicht! Wir sagen einfach, wir lernen zusammen.
李明|在 谁 家？|Bei wem?
小雨|在 我 家 吧， 我 家 比较 大。 七 点 开始。|Bei mir, meine Wohnung ist größer. Um sieben geht's los.
李明|那 我 六 点 半 把 蛋糕 拿 过来。|Dann bringe ich um halb sieben den Kuchen vorbei.
小雨|你 别 在 路上 吃 完 了！|Iss ihn aber nicht unterwegs auf!
?Was schenken sie Anna?|Eine Tasse|Ein Buch|Tee
?Was sagen sie Anna?|Dass sie zusammen lernen|Dass sie ins Kino gehen|Gar nichts

# Zurückgeben, bitte|Die Schuhe passen nicht.
安娜|你好， 我 昨天 在 这儿 买 了 一 双 鞋， 有点儿 小。|Hallo, ich habe gestern hier Schuhe gekauft, sie sind etwas klein.
店员|您 昨天 没 试 吗？|Haben Sie sie gestern nicht anprobiert?
安娜|试 了， 但是 今天 走 了 一会儿， 脚 很 疼。|Doch, aber heute bin ich ein bisschen gelaufen, und die Füße tun weh.
店员|您 可以 换 一 双 大 一点儿 的。|Sie können sie gegen ein größeres Paar tauschen.
安娜|好， 有 三 十 九 号 的 吗？|Gut, haben Sie Größe 39?
店员|我 看看…… 对不起， 这 个 颜色 没有 了， 只有 白色 的。|Ich schaue nach … Leider gibt es diese Farbe nicht mehr, nur noch Weiß.
安娜|我 不 太 喜欢 白色。 能 退 吗？|Weiß mag ich nicht so. Kann ich sie zurückgeben?
店员|可以， 您 带 小票 了 吗？|Ja, haben Sie den Kassenzettel dabei?
安娜|带 了， 在 这儿。|Ja, hier ist er.
店员|好的， 三 百 块， 两 天 以后 回到 您 的 微信。|Gut, die 300 Yuan sind in zwei Tagen wieder auf Ihrem WeChat.
?Was ist mit den Schuhen?|Sie sind zu klein|Sie sind kaputt|Sie sind zu groß
?Wie endet das Gespräch?|Anna bekommt das Geld zurück|Anna nimmt weiße Schuhe|Anna behält die Schuhe

# Sport ist anstrengend|Im Fitnessstudio.
小王|李明， 你 也 来 健身房 了！ 第 一 次 来 吗？|Li Ming, du auch im Fitnessstudio! Zum ersten Mal?
李明|对。 我 最近 胖 了， 想 运动 运动。|Ja. Ich habe in letzter Zeit zugenommen und will mich bewegen.
小王|太 好 了！ 那 我们 先 跑 三 十 分钟。|Super! Dann laufen wir erst mal 30 Minuten.
李明|三 十 分钟？ 十 分钟 行 不 行？|30 Minuten? Gehen auch zehn?
小王|才 十 分钟？ 加油， 你 可以 的！|Nur zehn? Los, du schaffst das!
李明|…… 不 行 了， 我 累 坏 了！|… Ich kann nicht mehr, ich bin fix und fertig!
小王|你 才 跑 了 五 分钟！|Du bist erst fünf Minuten gelaufen!
李明|是 吗？ 我 觉得 有 一 个 小时 了。|Wirklich? Mir kommt es vor wie eine Stunde.
小王|休息 一下， 喝 点儿 水， 然后 再 跑。|Ruh dich kurz aus, trink etwas, dann laufen wir weiter.
李明|我 有 一 个 好 办法： 你 跑， 我 看！|Ich habe eine gute Idee: Du läufst, und ich schaue zu!
?Wie lange ist Li Ming gelaufen?|Fünf Minuten|Zehn Minuten|Eine Stunde
?Warum ist er im Fitnessstudio?|Er hat zugenommen|Er arbeitet dort|Sein Arzt will es so

# Kein Regenschirm|An der Haltestelle.
小雨|下 雨 了！ 你 带 伞 了 吗？|Es regnet! Hast du einen Schirm dabei?
小王|没 带。 早上 天气 那么 好， 我 以为 不 会 下雨。|Nein. Morgens war das Wetter so gut, ich dachte, es regnet nicht.
小雨|手机 上 说 下午 有 大 雨， 你 没 看 吗？|Auf dem Handy stand, dass es nachmittags stark regnet. Hast du nicht geschaut?
小王|没 注意。 公交车 什么 时候 来？|Nicht drauf geachtet. Wann kommt der Bus?
小雨|还 要 等 二 十 分钟。 我们 打车 吧！|Noch 20 Minuten. Nehmen wir ein Taxi!
小王|下雨 的 时候， 车 很 难 打。|Bei Regen bekommt man schwer ein Taxi.
小雨|你 说 得 对， 前面 还 有 三 十 个 人 在 等。|Stimmt, vor uns warten noch 30 Leute.
小王|那 我们 去 旁边 的 咖啡店 坐坐， 等 雨 小 一点儿 再 走。|Dann setzen wir uns nebenan ins Café und gehen, wenn der Regen nachlässt.
小雨|好 主意。 这 次 你 请客！|Gute Idee. Diesmal lädst du ein!
小王|为什么 是 我？|Warum ich?
小雨|因为 你 没 带 伞 啊！|Weil du keinen Schirm dabeihast!
?Wohin gehen die beiden?|Ins Café|Zum Taxi|Nach Hause
?Wie lange dauert es bis zum Bus?|Zwanzig Minuten|Dreißig Minuten|Zehn Minuten

# Der Computer geht nicht an|Li Ming hilft.
安娜|李明， 你 能 帮 我 看看 电脑 吗？ 打 不 开 了。|Li Ming, kannst du dir meinen Computer ansehen? Er geht nicht mehr an.
李明|什么 时候 坏 的？|Seit wann?
安娜|今天 早上。 昨天 还 好好儿 的。|Seit heute Morgen. Gestern war noch alles gut.
李明|你 做 什么 了？|Was hast du gemacht?
安娜|什么 都 没 做！ 我 的 作业 都 在 里面， 明天 就要 交 了。|Gar nichts! Da sind alle meine Hausaufgaben drin, morgen muss ich sie abgeben.
李明|别 着急， 我 看看。 嗯…… 你 充电 了 吗？|Ganz ruhig, ich schaue mal. Hm … hast du ihn aufgeladen?
安娜|充电？ 我 昨天 晚上 充 了 啊。|Aufgeladen? Gestern Abend habe ich das gemacht.
李明|你 看， 这 是 手机 的 线， 不 是 电脑 的。|Schau, das ist das Kabel vom Handy, nicht vom Computer.
安娜|哎呀！ 真 不好意思！|Oje! Wie peinlich!
李明|没事， 修 好 了！ 请 我 喝 杯 奶茶 吧。|Macht nichts, repariert! Lade mich auf einen Milchtee ein.
?Was war das Problem?|Der Computer war nicht geladen|Der Computer ist kaputt|Das Passwort war falsch
?Was möchte Li Ming dafür?|Einen Milchtee|Geld|Einen Kuchen

# Alte Freunde|Zwei treffen sich zufällig.
小雨|小王？ 真 的 是 你 吗？|Xiao Wang? Bist du es wirklich?
小王|小雨！ 好久 不见！ 你 一点儿 都 没 变！|Xiaoyu! Lange nicht gesehen! Du hast dich gar nicht verändert!
小雨|你 也 是。 我们 有 五 年 没 见 了 吧？|Du auch nicht. Wir haben uns wohl fünf Jahre nicht gesehen, oder?
小王|对， 大学 以后 就 没 见 过。 你 现在 做 什么 工作？|Ja, seit der Uni nicht mehr. Was arbeitest du jetzt?
小雨|我 在 一 个 中学 当 老师， 教 数学。 你 呢？|Ich bin Lehrerin an einer Mittelschule und unterrichte Mathe. Und du?
小王|我 自己 开 了 一 家 小 饭馆。|Ich habe ein kleines Restaurant eröffnet.
小雨|真 的？ 你 以前 连 鸡蛋 都 不 会 做！|Wirklich? Früher konntest du nicht mal ein Ei kochen!
小王|现在 也 不 会， 我 妻子 会！|Kann ich immer noch nicht, aber meine Frau!
小雨|你 结婚 了？|Du hast geheiratet?
小王|去年 结 的。 周末 来 我们 饭馆 吃饭 吧， 我们 好好儿 聊聊。|Letztes Jahr. Komm am Wochenende zu uns ins Restaurant, dann reden wir in Ruhe.
?Was arbeitet Xiaoyu?|Sie ist Mathelehrerin|Sie ist Köchin|Sie ist Ärztin
?Wer kocht in Xiao Wangs Restaurant?|Seine Frau|Er selbst|Seine Mutter

# Wer spült heute?|Zwei Mitbewohnerinnen.
小雨|安娜， 这些 盘子 是 谁 的？|Anna, von wem sind diese Teller?
安娜|是 我 的…… 我 昨天 太 累 了， 没 洗。|Von mir … Gestern war ich zu müde und habe nicht gespült.
小雨|前天 你 也 这么 说！|Vorgestern hast du das auch gesagt!
安娜|对不起， 我 现在 就 洗。|Entschuldigung, ich spüle jetzt sofort.
小雨|没关系。 我们 一起 打扫 吧， 你 洗 碗， 我 扫 地。|Schon gut. Wir putzen zusammen: Du spülst, ich fege.
安娜|好。 我们 以后 一 人 做 一 天， 怎么样？|Gut. Wie wäre es, wenn wir uns ab jetzt täglich abwechseln?
小雨|可以。 我 星期 一、 三、 五， 你 星期 二、 四、 六。|Okay. Ich Montag, Mittwoch, Freitag, du Dienstag, Donnerstag, Samstag.
安娜|星期天 呢？|Und am Sonntag?
小雨|星期天 我们 去 外面 吃， 不 用 洗 碗！|Am Sonntag gehen wir auswärts essen, dann muss niemand spülen!
?Was macht Anna jetzt?|Sie spült|Sie fegt|Sie schläft
?Was passiert am Sonntag?|Sie gehen essen|Anna spült|Sie putzen zusammen

# Abendspaziergang|Li Ming und Anna reden über das Leben in China.
李明|吃 得 真 饱！ 我们 出去 散步 吧。|Bin ich satt! Gehen wir ein bisschen spazieren.
安娜|好 啊。 晚上 的 公园 人 真 多！|Gern. Abends sind im Park ja viele Leute!
李明|对， 很 多 人 吃 完 饭 来 这儿 跳舞、 聊天儿。|Ja, viele kommen nach dem Essen zum Tanzen und Plaudern her.
安娜|在 德国， 晚上 的 公园 很 安静。|In Deutschland sind die Parks abends sehr ruhig.
李明|你 来 中国 快 一 年 了， 习惯 了 吗？|Du bist seit fast einem Jahr in China, hast du dich eingelebt?
安娜|习惯 了。 开始 的 时候， 我 觉得 什么 都 很 难。|Ja. Am Anfang fand ich alles schwer.
李明|现在 呢？|Und jetzt?
安娜|现在 我 能 自己 买 东西、 坐 地铁， 还 能 跟 朋友 聊天儿。|Jetzt kann ich allein einkaufen, U-Bahn fahren und mit Freunden plaudern.
李明|你 最 喜欢 这儿 的 什么？|Was gefällt dir hier am besten?
安娜|好吃 的 东西， 还 有 你们 这些 朋友。|Das gute Essen und Freunde wie ihr.
李明|那 你 别 走 了！|Dann geh nicht mehr weg!
?Wie lange ist Anna schon in China?|Fast ein Jahr|Fünf Jahre|Einen Monat
?Was gefällt ihr am besten?|Das Essen und die Freunde|Die ruhigen Parks|Die U-Bahn
`
