// App Store sayfasının yazıları, 10 dilde. Kontrol edip APP_STORE_METNI.md dosyasını yazmak için:
//   node tools/magaza/metin.mjs
// Apple sınırları: ad 30, alt başlık 30, tanıtım metni 170, açıklama 4000, anahtar kelimeler 100 karakter.
// Anahtar kelimeler virgülle, boşluksuz yazılır; addaki ve alt başlıktaki kelimeler tekrar edilmez (Apple onları zaten arar).
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';

const SITE = 'https://spaceemir.github.io/kule-dengesi/';
export const ORTAK = {
  kategori: 'Oyunlar → Gündelik (Casual), ikinci kategori: Bulmaca',
  fiyat: 'Ücretsiz (uygulama içi satın almalar var)',
  gizlilik: SITE + 'privacy.html',
  pazarlama: SITE,
  destek: SITE + 'help.html',
  telif: '© 2026 (babanın adı ya da şirket adı yazılacak)',
};

// App Store Connect'teki dil adı → oyundaki dil kodu
export const DILLER = {
  tr: 'Türkçe (Turkish)', en: 'İngilizce (English, U.S.); istersen aynısı English (U.K.) için de', de: 'Almanca (German)',
  es: 'İspanyolca (Spanish, Spain); istersen aynısı Spanish (Mexico) için de', pt: 'Portekizce (Portuguese, Brazil)',
  fr: 'Fransızca (French)', ru: 'Rusça (Russian)', ja: 'Japonca (Japanese)', ko: 'Korece (Korean)', zh: 'Çince (Chinese, Simplified)',
};

export const METIN = {
tr: {
  ad: 'Tower Balance',
  alt: 'Blokları diz, uzaya yüksel!',
  tanitim: 'Dokun, bırak, dengede tut! 9 gezegende 90 seviye, Sonsuz Kule ve hafta sonu turnuvaları seni bekliyor. Kuleni bulutların üstüne, oradan da uzaya çıkar!',
  anahtar: 'kule,denge,blok,istifleme,inşa,bulmaca,gezegen,roket,vinç,rekor,kombo,refleks,gündelik,yığma',
  aciklama: `Dokun, bırak, dengede tut! 🧱

Vinçte sallanan bloğu doğru anda bırak ve kuleni yükselt. Tam ortaya oturtursan "Mükemmel!" olur ve kombo başlar. Kaydırırsan kule sallanır… dikkat et, yıkılabilir!

🚀 9 GEZEGEN, 90 SEVİYE
Yeşilova'dan başla, her gezegenin sonunda roketle bir sonrakine uç. Her gezegenin kendi sürprizi var:
• Kızıl Kum: ani kum fırtınaları
• Buzul: ortalamazsan kayan buz blokları
• Ateş Taşı: yerden lav fışkırır, sıcak bloklar küçülür
• Mantarya: düşük yerçekimi ve zıplayan bloklar
• Halka Dünya: yön değiştiren yerçekimi
• Kristal Çekirdek: hepsi bir arada, büyük final
• Su Gezegeni: bloklar yavaş batar, dalgalar kuleyi sallar
• Kara Delik: gizli gezegen, sadece en iyiler açabilir
Her seviyede 3 yıldızın hepsini toplamaya çalış!

☁️ SONSUZ KULE
Bulutların üstüne, oradan da uzaya çık. Rekorunu kır, sıralamada yüksel.

🎮 BİR SÜRÜ OYUN MODU
• Zamana Karşı: 60 saniyede en yüksek kule
• Hayatta Kalma: yer sürekli sallanıyor
• Bulmaca: blokların sırası belli, tek hata bile kaybettirir
• İki Kişilik: aynı telefonda sırayla oynayın
• Seviye Yap: kendi seviyeni tasarla, kodunu arkadaşına gönder
• Hafta Sonu Turnuvası: herkes aynı bloklarla yarışır

🏆 YARIŞ
Sıralamalar, haftalık rekorlar, takımlar ve arkadaşlarına meydan okuma.

🎁 HER GÜN YENİ BİR ŞEY
Günlük ödül, görevler, şans çarkı, başarımlar ve koleksiyon albümü.

🎨 KULENİ SÜSLE
Blok desenleri, gökyüzleri, şapkalar ve sevimli maskotlar: kedi, penguen, robot, ejderha yavrusu ve daha fazlası. Kendi bloğunu bile tasarlayabilirsin!

✨ AYRICA
• İnternet olmadan da oynanır
• Hesap açmana gerek yok
• 10 dil: Türkçe, English, Deutsch, Español, Português, Français, Русский, 日本語, 한국어, 中文

Tower Balance ücretsizdir. İsteğe bağlı uygulama içi satın almalar vardır.`,
},

en: {
  ad: 'Tower Balance',
  alt: 'Stack blocks, reach space!',
  tanitim: 'Tap, drop, keep it balanced! 90 levels on 9 planets, an Endless Tower and weekend tournaments are waiting. Build above the clouds and all the way to space!',
  anahtar: 'stacker,stacking,builder,brick,crane,drop,physics,puzzle,planet,rocket,casual,arcade,perfect,combo',
  aciklama: `Tap, drop, keep it balanced! 🧱

Release the swinging block at just the right moment and build your tower higher. Land it dead center for a "Perfect!" and start a combo. Slide off the edge and the tower wobbles… careful, it can fall!

🚀 9 PLANETS, 90 LEVELS
Start in Greenvale and fly a rocket to the next planet at the end of each one. Every planet has its own twist:
• Red Sands: sudden sandstorms
• Glacier: icy blocks slide if you miss the center
• Firestone: lava bursts from the ground, hot blocks shrink
• Mushroomia: low gravity and bouncy blocks
• Ring World: gravity changes direction
• Crystal Core: everything at once, the grand finale
• Water Planet: blocks sink slowly, waves rock the tower
• Black Hole: a secret planet only the best can unlock
Try to collect all 3 stars on every level!

☁️ ENDLESS TOWER
Climb above the clouds and on into space. Beat your record and rise up the leaderboard.

🎮 LOTS OF GAME MODES
• Time Attack: the tallest tower in 60 seconds
• Survival: the ground never stops shaking
• Puzzle: the block order is fixed, one mistake and you lose
• Two Players: take turns on the same phone
• Level Maker: design your own level and send the code to a friend
• Weekend Tournament: everyone plays with the same blocks

🏆 COMPETE
Leaderboards, weekly records, teams and challenges for your friends.

🎁 SOMETHING NEW EVERY DAY
Daily rewards, quests, a lucky wheel, achievements and a collection album.

🎨 MAKE IT YOURS
Block styles, skies, hats and cute mascots: a cat, a penguin, a robot, a baby dragon and more. You can even design your own block!

✨ ALSO
• Play offline, no internet needed
• No account needed
• 10 languages: English, Türkçe, Deutsch, Español, Português, Français, Русский, 日本語, 한국어, 中文

Tower Balance is free to play. Optional in-app purchases are available.`,
},

de: {
  ad: 'Tower Balance',
  alt: 'Blöcke stapeln bis ins All!',
  tanitim: 'Tippen, fallen lassen, Balance halten! 90 Level auf 9 Planeten, der Endlose Turm und Wochenend-Turniere warten. Bau über die Wolken hinaus bis ins All!',
  anahtar: 'turm,stapel,bauen,gleichgewicht,kran,physik,rätsel,planet,rakete,rekord,kombo,geschick,casual',
  aciklama: `Tippen, fallen lassen, Balance halten! 🧱

Lass den schwingenden Block im richtigen Moment los und bau deinen Turm immer höher. Triffst du genau die Mitte, gibt es ein „Perfekt!“ und eine Kombo beginnt. Rutscht er über die Kante, wackelt der Turm… Vorsicht, er kann umfallen!

🚀 9 PLANETEN, 90 LEVEL
Starte in Grüntal und flieg am Ende jedes Planeten mit der Rakete zum nächsten. Jeder Planet hat seine eigene Überraschung:
• Rotsand: plötzliche Sandstürme
• Gletscher: Eisblöcke rutschen, wenn du die Mitte verfehlst
• Feuerstein: Lava schießt aus dem Boden, heiße Blöcke schrumpfen
• Pilzland: wenig Schwerkraft und hüpfende Blöcke
• Ringwelt: die Schwerkraft ändert die Richtung
• Kristallkern: alles auf einmal, das große Finale
• Wasserplanet: Blöcke sinken langsam, Wellen schaukeln den Turm
• Schwarzes Loch: ein geheimer Planet nur für die Besten
Hol dir in jedem Level alle 3 Sterne!

☁️ ENDLOSER TURM
Bau über die Wolken hinaus bis ins All. Knack deinen Rekord und steig in der Rangliste auf.

🎮 VIELE SPIELMODI
• Gegen die Zeit: der höchste Turm in 60 Sekunden
• Überleben: der Boden bebt ununterbrochen
• Rätsel: die Reihenfolge der Blöcke steht fest, ein Fehler und du verlierst
• Zwei Spieler: abwechselnd auf demselben Handy
• Level-Baukasten: bau dein eigenes Level und schick den Code an Freunde
• Wochenend-Turnier: alle spielen mit denselben Blöcken

🏆 WETTKAMPF
Ranglisten, Wochenrekorde, Teams und Herausforderungen für deine Freunde.

🎁 JEDEN TAG ETWAS NEUES
Tägliche Belohnung, Aufgaben, Glücksrad, Erfolge und ein Sammelalbum.

🎨 DEIN EIGENER STIL
Blockdesigns, Himmel, Hüte und süße Maskottchen: Katze, Pinguin, Roboter, Babydrache und mehr. Du kannst sogar deinen eigenen Block gestalten!

✨ AUSSERDEM
• Spielbar ohne Internet
• Kein Konto nötig
• 10 Sprachen: Deutsch, English, Türkçe, Español, Português, Français, Русский, 日本語, 한국어, 中文

Tower Balance ist kostenlos. Optionale In-App-Käufe sind verfügbar.`,
},

es: {
  ad: 'Tower Balance',
  alt: 'Apila bloques hasta el espacio',
  tanitim: '¡Toca, suelta y mantén el equilibrio! 90 niveles en 9 planetas, la Torre infinita y torneos de fin de semana te esperan. ¡Construye sobre las nubes y llega al espacio!',
  anahtar: 'torre,apilar,equilibrio,construir,grúa,física,puzle,planeta,cohete,récord,combo,reflejos,casual',
  aciklama: `¡Toca, suelta y mantén el equilibrio! 🧱

Suelta el bloque que se balancea en el momento justo y haz tu torre cada vez más alta. Si lo colocas justo en el centro, consigues un «¡Perfecto!» y empieza un combo. Si se desliza, la torre se tambalea… ¡cuidado, puede caerse!

🚀 9 PLANETAS, 90 NIVELES
Empieza en Valleverde y viaja en cohete al siguiente planeta al final de cada uno. Cada planeta tiene su propia sorpresa:
• Arenas Rojas: tormentas de arena repentinas
• Glaciar: los bloques de hielo resbalan si no los centras
• Piedrafuego: brota lava del suelo y los bloques calientes encogen
• Hongolandia: poca gravedad y bloques que rebotan
• Mundo Anillo: la gravedad cambia de dirección
• Núcleo de Cristal: todo a la vez, la gran final
• Planeta Agua: los bloques se hunden despacio y las olas mecen la torre
• Agujero Negro: un planeta secreto solo para los mejores
¡Intenta conseguir las 3 estrellas en cada nivel!

☁️ TORRE INFINITA
Sube por encima de las nubes y llega al espacio. Bate tu récord y escala en la clasificación.

🎮 MUCHOS MODOS DE JUEGO
• Contrarreloj: la torre más alta en 60 segundos
• Supervivencia: el suelo no deja de temblar
• Puzle: el orden de los bloques es fijo, un solo error y pierdes
• Dos jugadores: por turnos en el mismo móvil
• Creador de niveles: diseña tu nivel y envía el código a un amigo
• Torneo de fin de semana: todos juegan con los mismos bloques

🏆 COMPITE
Clasificaciones, récords semanales, equipos y desafíos para tus amigos.

🎁 ALGO NUEVO CADA DÍA
Premio diario, misiones, rueda de la suerte, logros y un álbum de colección.

🎨 A TU ESTILO
Diseños de bloques, cielos, sombreros y mascotas adorables: gato, pingüino, robot, cría de dragón y más. ¡Incluso puedes diseñar tu propio bloque!

✨ ADEMÁS
• Se juega sin internet
• No necesitas crear una cuenta
• 10 idiomas: Español, English, Türkçe, Deutsch, Português, Français, Русский, 日本語, 한국어, 中文

Tower Balance es gratis. Incluye compras opcionales dentro de la app.`,
},

pt: {
  ad: 'Tower Balance',
  alt: 'Empilhe blocos até o espaço!',
  tanitim: 'Toque, solte e mantenha o equilíbrio! 90 níveis em 9 planetas, a Torre infinita e torneios de fim de semana esperam por você. Construa acima das nuvens até o espaço!',
  anahtar: 'torre,empilhar,equilíbrio,construir,guindaste,física,quebra-cabeça,planeta,foguete,recorde,combo',
  aciklama: `Toque, solte e mantenha o equilíbrio! 🧱

Solte o bloco que balança na hora certa e deixe sua torre cada vez mais alta. Acertou bem no centro? É um "Perfeito!" e começa um combo. Se escorregar, a torre balança… cuidado, ela pode cair!

🚀 9 PLANETAS, 90 NÍVEIS
Comece em Vale Verde e voe de foguete para o próximo planeta no fim de cada um. Cada planeta tem sua própria surpresa:
• Areias Vermelhas: tempestades de areia repentinas
• Geleira: blocos de gelo escorregam se você não centralizar
• Pedra de Fogo: lava jorra do chão e blocos quentes encolhem
• Cogulândia: pouca gravidade e blocos que quicam
• Mundo Anel: a gravidade muda de direção
• Núcleo de Cristal: tudo de uma vez, o grande final
• Planeta Água: blocos afundam devagar e ondas balançam a torre
• Buraco Negro: um planeta secreto só para os melhores
Tente pegar as 3 estrelas em todos os níveis!

☁️ TORRE INFINITA
Suba acima das nuvens e chegue ao espaço. Bata seu recorde e suba no ranking.

🎮 VÁRIOS MODOS DE JOGO
• Contra o tempo: a torre mais alta em 60 segundos
• Sobrevivência: o chão não para de tremer
• Quebra-cabeça: a ordem dos blocos é fixa, um erro e você perde
• Dois jogadores: revezem no mesmo celular
• Criador de níveis: crie seu nível e mande o código para um amigo
• Torneio de fim de semana: todos jogam com os mesmos blocos

🏆 COMPITA
Rankings, recordes semanais, equipes e desafios para os amigos.

🎁 ALGO NOVO TODO DIA
Prêmio diário, missões, roda da sorte, conquistas e um álbum de coleção.

🎨 DO SEU JEITO
Estilos de bloco, céus, chapéus e mascotes fofos: gato, pinguim, robô, filhote de dragão e mais. Você pode até criar seu próprio bloco!

✨ E MAIS
• Funciona sem internet
• Não precisa criar conta
• 10 idiomas: Português, English, Türkçe, Deutsch, Español, Français, Русский, 日本語, 한국어, 中文

Tower Balance é grátis. Há compras opcionais no app.`,
},

fr: {
  ad: 'Tower Balance',
  alt: 'Empile des blocs vers l’espace',
  tanitim: 'Touche, lâche, garde l’équilibre ! 90 niveaux sur 9 planètes, la Tour infinie et des tournois du week-end t’attendent. Monte au-dessus des nuages jusqu’à l’espace !',
  anahtar: 'tour,empiler,équilibre,construire,grue,physique,énigme,planète,fusée,record,combo,réflexes,casual',
  aciklama: `Touche, lâche, garde l’équilibre ! 🧱

Lâche le bloc qui se balance au bon moment et fais grimper ta tour. Pile au centre ? C’est « Parfait ! » et un combo commence. S’il glisse, la tour vacille… attention, elle peut tomber !

🚀 9 PLANÈTES, 90 NIVEAUX
Commence à Valvert et pars en fusée vers la planète suivante à la fin de chacune. Chaque planète a sa surprise :
• Sables Rouges : tempêtes de sable soudaines
• Glacier : les blocs de glace glissent si tu rates le centre
• Pierrefeu : la lave jaillit du sol, les blocs chauds rétrécissent
• Champignonia : gravité faible et blocs rebondissants
• Monde Anneau : la gravité change de direction
• Noyau de Cristal : tout à la fois, la grande finale
• Planète Eau : les blocs coulent lentement, les vagues bercent la tour
• Trou Noir : une planète secrète réservée aux meilleurs
Essaie de gagner les 3 étoiles à chaque niveau !

☁️ TOUR INFINIE
Monte au-dessus des nuages, puis dans l’espace. Bats ton record et grimpe au classement.

🎮 PLEIN DE MODES DE JEU
• Contre-la-montre : la plus haute tour en 60 secondes
• Survie : le sol ne cesse de trembler
• Énigme : l’ordre des blocs est fixé, une erreur et c’est perdu
• Deux joueurs : chacun son tour sur le même téléphone
• Créateur de niveaux : crée ton niveau et envoie le code à un ami
• Tournoi du week-end : tout le monde joue avec les mêmes blocs

🏆 COMPÉTITION
Classements, records de la semaine, équipes et défis entre amis.

🎁 DU NOUVEAU CHAQUE JOUR
Récompense du jour, quêtes, roue de la chance, succès et album de collection.

🎨 À TON STYLE
Styles de blocs, ciels, chapeaux et mascottes adorables : chat, pingouin, robot, bébé dragon et plus encore. Tu peux même créer ton propre bloc !

✨ ET AUSSI
• Jouable sans internet
• Aucun compte nécessaire
• 10 langues : Français, English, Türkçe, Deutsch, Español, Português, Русский, 日本語, 한국어, 中文

Tower Balance est gratuit. Des achats intégrés optionnels sont disponibles.`,
},

ru: {
  ad: 'Tower Balance',
  alt: 'Строй башню до самого космоса',
  tanitim: 'Нажми, отпусти, держи равновесие! 90 уровней на 9 планетах, Бесконечная башня и турниры выходных ждут тебя. Строй выше облаков, до самого космоса!',
  anahtar: 'башня,блоки,баланс,равновесие,стройка,кран,физика,головоломка,планета,ракета,рекорд,комбо',
  aciklama: `Нажми, отпусти, держи равновесие! 🧱

Отпусти раскачивающийся блок в нужный момент и строй башню всё выше. Попал точно в центр — «Идеально!» и начинается комбо. Соскользнул — башня шатается… осторожно, она может упасть!

🚀 9 ПЛАНЕТ, 90 УРОВНЕЙ
Начни в Зелёной долине и в конце каждой планеты лети на ракете к следующей. У каждой планеты свой сюрприз:
• Красные пески: внезапные песчаные бури
• Ледник: ледяные блоки скользят, если промахнуться мимо центра
• Огненный камень: из земли бьёт лава, горячие блоки уменьшаются
• Грибландия: слабая гравитация и прыгучие блоки
• Мир колец: гравитация меняет направление
• Кристальное ядро: всё сразу, большой финал
• Водная планета: блоки медленно тонут, волны качают башню
• Чёрная дыра: секретная планета только для лучших
Собери все 3 звезды на каждом уровне!

☁️ БЕСКОНЕЧНАЯ БАШНЯ
Поднимись выше облаков и дальше в космос. Побей свой рекорд и поднимись в рейтинге.

🎮 МНОГО РЕЖИМОВ
• На время: самая высокая башня за 60 секунд
• Выживание: земля трясётся без остановки
• Головоломка: порядок блоков задан, одна ошибка — и проигрыш
• Два игрока: по очереди на одном телефоне
• Конструктор уровней: создай свой уровень и отправь код другу
• Турнир выходных: все играют одними и теми же блоками

🏆 СОРЕВНУЙСЯ
Рейтинги, недельные рекорды, команды и вызовы друзьям.

🎁 КАЖДЫЙ ДЕНЬ ЧТО-ТО НОВОЕ
Ежедневная награда, задания, колесо удачи, достижения и альбом коллекции.

🎨 ТВОЙ СТИЛЬ
Узоры блоков, небо, шляпы и милые талисманы: кот, пингвин, робот, дракончик и другие. Можно даже нарисовать свой блок!

✨ А ЕЩЁ
• Играй без интернета
• Аккаунт не нужен
• 10 языков: Русский, English, Türkçe, Deutsch, Español, Português, Français, 日本語, 한국어, 中文

Tower Balance — бесплатная игра. Есть необязательные встроенные покупки.`,
},

ja: {
  ad: 'Tower Balance',
  alt: 'ブロックを積んで宇宙へ！',
  tanitim: 'タップして落とすだけ！9つの惑星に90ステージ、エンドレスタワー、週末トーナメントが待っています。雲の上、そして宇宙までタワーを積み上げよう！',
  anahtar: 'タワー,積み上げ,バランス,建築,クレーン,物理,パズル,惑星,ロケット,記録,コンボ,カジュアル,暇つぶし',
  aciklama: `タップして落とす、バランスをキープ！🧱

揺れるブロックをちょうどいいタイミングで落として、タワーを高く積み上げよう。ど真ん中に乗せれば「パーフェクト！」でコンボがスタート。ずれるとタワーがぐらぐら…崩れないように気をつけて！

🚀 9つの惑星、90ステージ
みどりの谷からスタートし、各惑星の最後にはロケットで次の惑星へ。惑星ごとに違うしかけがあります：
• 赤い砂の星：突然の砂嵐
• 氷河：真ん中に乗せないと氷のブロックがすべる
• 炎の石：地面から溶岩が噴き出し、熱いブロックは縮む
• キノコランド：低重力で、ブロックがはねる
• リングワールド：重力の向きが変わる
• クリスタルコア：すべてが合わさった最終ステージ
• 水の惑星：ブロックはゆっくり沈み、波がタワーをゆらす
• ブラックホール：上級者だけが行ける秘密の惑星
全ステージで星3つを目指そう！

☁️ エンドレスタワー
雲の上、そして宇宙へ。記録を更新してランキングを駆け上がろう。

🎮 たくさんのゲームモード
• タイムアタック：60秒でいちばん高いタワーを
• サバイバル：地面がずっと揺れ続ける
• パズル：ブロックの順番は決まっていて、ミスは1回も許されない
• 2人プレイ：1台のスマホで交代でプレイ
• レベルメーカー：自分のステージを作って、コードを友だちに送ろう
• 週末トーナメント：全員が同じブロックで勝負

🏆 競い合おう
ランキング、週間記録、チーム、友だちへのチャレンジ。

🎁 毎日なにか新しい
デイリー報酬、ミッション、ラッキールーレット、実績、コレクションアルバム。

🎨 自分好みに
ブロックのデザイン、空、帽子、かわいいマスコット：ネコ、ペンギン、ロボット、子どものドラゴンなど。自分だけのブロックもデザインできます！

✨ さらに
• オフラインでも遊べる
• アカウント登録は不要
• 10言語：日本語、English、Türkçe、Deutsch、Español、Português、Français、Русский、한국어、中文

Tower Balanceは無料で遊べます。オプションのアプリ内課金があります。`,
},

ko: {
  ad: 'Tower Balance',
  alt: '블록을 쌓아 우주까지!',
  tanitim: '탭해서 떨어뜨리고 균형을 잡으세요! 9개 행성의 90개 레벨, 무한의 탑, 주말 토너먼트가 기다립니다. 구름 위를 지나 우주까지 탑을 쌓아 보세요!',
  anahtar: '탑,쌓기,균형,밸런스,건설,크레인,물리,퍼즐,행성,로켓,기록,콤보,캐주얼,타워',
  aciklama: `탭하고, 떨어뜨리고, 균형을 잡으세요! 🧱

흔들리는 블록을 딱 맞는 순간에 떨어뜨려 탑을 높이 쌓으세요. 정중앙에 올리면 "퍼펙트!"와 함께 콤보가 시작됩니다. 미끄러지면 탑이 흔들려요… 무너지지 않게 조심하세요!

🚀 9개 행성, 90개 레벨
푸른 골짜기에서 시작해 각 행성의 마지막에 로켓을 타고 다음 행성으로 날아가세요. 행성마다 다른 재미가 있어요:
• 붉은 모래 행성: 갑작스러운 모래 폭풍
• 빙하: 중앙에 놓지 않으면 얼음 블록이 미끄러져요
• 불의 돌: 땅에서 용암이 솟고 뜨거운 블록은 줄어들어요
• 버섯나라: 낮은 중력과 통통 튀는 블록
• 고리 세계: 중력의 방향이 바뀌어요
• 수정 핵: 모든 것이 한꺼번에, 대망의 피날레
• 물의 행성: 블록이 천천히 가라앉고 파도가 탑을 흔들어요
• 블랙홀: 최고의 플레이어만 열 수 있는 비밀 행성
모든 레벨에서 별 3개를 모아 보세요!

☁️ 무한의 탑
구름 위로, 그리고 우주로. 기록을 깨고 순위표를 올라가세요.

🎮 다양한 게임 모드
• 타임어택: 60초 안에 가장 높은 탑 쌓기
• 서바이벌: 땅이 쉬지 않고 흔들려요
• 퍼즐: 블록 순서가 정해져 있어 한 번의 실수도 용납되지 않아요
• 2인 플레이: 한 휴대폰으로 번갈아 플레이
• 레벨 만들기: 나만의 레벨을 만들고 코드를 친구에게 보내세요
• 주말 토너먼트: 모두가 같은 블록으로 겨뤄요

🏆 경쟁하세요
순위표, 주간 기록, 팀, 친구에게 도전하기.

🎁 매일 새로운 즐거움
일일 보상, 퀘스트, 행운의 룰렛, 업적, 컬렉션 앨범.

🎨 나만의 스타일
블록 디자인, 하늘, 모자, 귀여운 마스코트: 고양이, 펭귄, 로봇, 아기 드래곤 등. 나만의 블록도 직접 디자인할 수 있어요!

✨ 그리고
• 인터넷 없이도 플레이 가능
• 계정이 필요 없어요
• 10개 언어: 한국어, English, Türkçe, Deutsch, Español, Português, Français, Русский, 日本語, 中文

Tower Balance는 무료입니다. 선택적인 앱 내 구입이 있습니다.`,
},

zh: {
  ad: 'Tower Balance',
  alt: '堆叠方块，直上太空！',
  tanitim: '点击、放下、保持平衡！9 个星球 90 个关卡、无尽之塔和周末锦标赛等你挑战。把你的塔建到云层之上，一直建到太空！',
  anahtar: '塔,叠塔,平衡,积木,建造,起重机,物理,谜题,星球,火箭,纪录,连击,休闲,叠高高',
  aciklama: `点击、放下、保持平衡！🧱

在恰当的时机放下摇摆的方块，让你的塔越来越高。正好放在中间就是“完美！”，连击开始。放歪了塔就会摇晃……小心，它可能会倒！

🚀 9 个星球，90 个关卡
从绿谷出发，每个星球的最后乘坐火箭飞往下一个星球。每个星球都有自己的惊喜：
• 赤沙之星：突如其来的沙尘暴
• 冰川：没放在中间，冰块就会滑走
• 火石：岩浆从地面喷出，热方块会缩小
• 蘑菇星：低重力，方块会弹跳
• 环形世界：重力方向会改变
• 水晶核心：所有挑战一起来，终极大关
• 水之星：方块慢慢下沉，海浪摇晃高塔
• 黑洞：只有高手才能解锁的秘密星球
努力在每一关拿到 3 颗星！

☁️ 无尽之塔
冲上云霄，再飞向太空。打破你的纪录，登上排行榜。

🎮 丰富的游戏模式
• 限时挑战：60 秒内建最高的塔
• 生存：地面一直在摇晃
• 谜题：方块顺序固定，一次失误就失败
• 双人模式：在同一部手机上轮流玩
• 关卡编辑器：设计你自己的关卡，把代码发给朋友
• 周末锦标赛：所有人用相同的方块比拼

🏆 一较高下
排行榜、每周纪录、队伍，还能向朋友发起挑战。

🎁 每天都有新内容
每日奖励、任务、幸运转盘、成就和收藏相册。

🎨 打造你的风格
方块样式、天空、帽子和可爱的吉祥物：猫咪、企鹅、机器人、小龙等等。你甚至可以设计自己的方块！

✨ 此外
• 无需联网也能玩
• 无需注册账号
• 10 种语言：中文、English、Türkçe、Deutsch、Español、Português、Français、Русский、日本語、한국어

Tower Balance 免费游玩，提供可选的 App 内购买项目。`,
},
};

// Apple kuralı (3.1.2): abonelik satan uygulamanın açıklamasında kullanım koşulları ve gizlilik bağlantısı olmalı
const EULA = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/', GIZ = SITE + 'privacy.html';
const YASAL = {
  tr:['Aylık paketler (Reklamsız, Starter, Pro, Master) her ay kendiliğinden yenilenen aboneliklerdir. Yenilemeden en az 24 saat önce Apple hesap ayarlarından iptal edebilirsin.', 'Kullanım koşulları', 'Gizlilik politikası'],
  en:['Monthly plans (No Ads, Starter, Pro, Master) are subscriptions that renew automatically each month. Cancel at least 24 hours before renewal in your Apple Account settings.', 'Terms of Use', 'Privacy Policy'],
  de:['Monatspakete (Keine Werbung, Starter, Pro, Master) sind Abos, die sich monatlich automatisch verlängern. Kündige mindestens 24 Stunden vor der Verlängerung in deinen Apple Account-Einstellungen.', 'Nutzungsbedingungen', 'Datenschutzerklärung'],
  es:['Los planes mensuales (Sin anuncios, Starter, Pro, Master) son suscripciones que se renuevan automáticamente cada mes. Cancela al menos 24 horas antes de la renovación en los ajustes de tu cuenta de Apple.', 'Términos de uso', 'Política de privacidad'],
  pt:['Os planos mensais (Sem anúncios, Starter, Pro, Master) são assinaturas renovadas automaticamente todo mês. Cancele pelo menos 24 horas antes da renovação nos ajustes da sua Conta Apple.', 'Termos de uso', 'Política de privacidade'],
  fr:['Les forfaits mensuels (Sans pub, Starter, Pro, Master) sont des abonnements renouvelés automatiquement chaque mois. Annule au moins 24 heures avant le renouvellement dans les réglages de ton compte Apple.', 'Conditions d’utilisation', 'Politique de confidentialité'],
  ru:['Месячные пакеты («Без рекламы», Starter, Pro, Master) — подписки с автоматическим ежемесячным продлением. Отменить можно не позднее чем за 24 часа до продления в настройках аккаунта Apple.', 'Условия использования', 'Политика конфиденциальности'],
  ja:['月額パック（広告なし、Starter、Pro、Master）は毎月自動更新されるサブスクリプションです。更新の24時間以上前にApple Accountの設定で解約できます。', '利用規約', 'プライバシーポリシー'],
  ko:['월간 팩(광고 제거, Starter, Pro, Master)은 매달 자동 갱신되는 구독입니다. 갱신 24시간 전까지 Apple 계정 설정에서 취소할 수 있습니다.', '이용 약관', '개인정보 처리방침'],
  zh:['月度礼包（去除广告、Starter、Pro、Master）为每月自动续订的订阅。最迟在续订前 24 小时，可在 Apple 账户设置中取消。', '使用条款', '隐私政策'],
};
for (const [l, [txt, eula, giz]] of Object.entries(YASAL)) METIN[l].aciklama += `\n\n${txt}\n${eula}: ${EULA}\n${giz}: ${GIZ}`;

// ---- Kontrol ve APP_STORE_METNI.md ----
const LIMIT = {ad:30, alt:30, tanitim:170, aciklama:4000, anahtar:100};
const ETIKET = {ad:'Ad (Name)', alt:'Alt başlık (Subtitle)', tanitim:'Tanıtım metni (Promotional Text)', anahtar:'Anahtar kelimeler (Keywords)', aciklama:'Açıklama (Description)'};
const len = s => [...s].length;

export function kontrol(){
  const hatalar = [];
  for (const [dil, M] of Object.entries(METIN)){
    for (const k of Object.keys(LIMIT)){
      if (typeof M[k] !== 'string' || !M[k].trim()) hatalar.push(`${dil}.${k} boş`);
      else if (len(M[k]) > LIMIT[k]) hatalar.push(`${dil}.${k} çok uzun: ${len(M[k])}/${LIMIT[k]}`);
    }
    if (/\s/.test(M.anahtar) || /,,|^,|,$/.test(M.anahtar)) hatalar.push(`${dil}.anahtar: boşluk ya da boş kelime var`);
    const kel = M.anahtar.split(',');
    if (new Set(kel).size !== kel.length) hatalar.push(`${dil}.anahtar: tekrar eden kelime`);
    const adAlt = (M.ad + ' ' + M.alt).toLowerCase();
    const bitisik = ['ja', 'ko', 'zh'].includes(dil);   // bu dillerde kelimeler arasında boşluk yok
    for (const k of kel) if (bitisik ? adAlt.includes(k) : new RegExp(`(^|[\\s,!¡.])${k.toLowerCase()}([\\s,!.]|$)`).test(adAlt)) hatalar.push(`${dil}.anahtar: "${k}" zaten ad ya da alt başlıkta`);
  }
  return hatalar;
}

function yaz(){
  const ROOT = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '..', '..');
  let md = `# App Store sayfası yazıları

Bunlar App Store Connect'te **App Store** sekmesine, her dil için ayrı ayrı yapıştırılacak.
Hepsi Apple'ın karakter sınırlarına uyuyor (\`node tools/magaza/metin.mjs\` kontrol ediyor).
Değiştirmek için [tools/magaza/metin.mjs](tools/magaza/metin.mjs) dosyasını düzenleyip komutu tekrar çalıştır.

## Bütün diller için aynı olanlar
| Alan | Değer |
|---|---|
| Kategori | ${ORTAK.kategori} |
| Fiyat | ${ORTAK.fiyat} |
| Gizlilik politikası adresi (Privacy Policy URL) | ${ORTAK.gizlilik} |
| Pazarlama adresi (Marketing URL) | ${ORTAK.pazarlama} |
| Destek adresi (Support URL) | ${ORTAK.destek} |
| Telif hakkı (Copyright) | ${ORTAK.telif} |

**Ad hakkında:** App Store'da her uygulamanın adı farklı olmalı. Şu an tam "Tower Balance" adında bir oyun görünmüyor (benzer olarak "Tower Balance 3D: Stack Tower" var).
Eğer Apple "bu ad alınmış" derse yedek ad: **Tower Balance: Sky Stack**.

**Tanıtım metni** (Promotional Text) güncelleme yapmadan her zaman değiştirilebilir. Etkinlik ve turnuvaları duyurmak için kullanılabilir.

**Sınırlar:** ad 30, alt başlık 30, tanıtım metni 170, açıklama 4000, anahtar kelimeler 100 karakter.

`;
  for (const [dil, M] of Object.entries(METIN)){
    md += `---\n\n## ${DILLER[dil]}\n\n`;
    for (const k of ['ad', 'alt', 'tanitim', 'anahtar']) md += `**${ETIKET[k]}** (${len(M[k])}/${LIMIT[k]})\n\`\`\`\n${M[k]}\n\`\`\`\n`;
    md += `**${ETIKET.aciklama}** (${len(M.aciklama)}/${LIMIT.aciklama})\n\`\`\`\n${M.aciklama}\n\`\`\`\n\n`;
  }
  fs.writeFileSync(path.join(ROOT, 'APP_STORE_METNI.md'), md);
}

if (import.meta.url === url.pathToFileURL(process.argv[1]).href){
  const h = kontrol();
  if (h.length){ console.log('❌ Sorunlar:\n' + h.join('\n')); process.exit(1); }
  yaz();
  for (const [dil, M] of Object.entries(METIN)) console.log(`✓ ${dil}  alt ${len(M.alt)}/30 · tanıtım ${len(M.tanitim)}/170 · anahtar ${len(M.anahtar)}/100 · açıklama ${len(M.aciklama)}/4000`);
  console.log('✓ APP_STORE_METNI.md yazıldı');
}
