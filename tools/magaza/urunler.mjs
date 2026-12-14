// Oyunda gerçek parayla satılan ürünlerin listesi (App Store Connect'e girilecek).
// Fiyatlar ve miktarlar settings.json'dan okunur. Çalıştırmak için:  node tools/magaza/urunler.mjs
// Yazdıkları:  URUNLER.md (baban için adım adım liste)
//              ios-app/ios/App/App/Urunler.storekit (Xcode'da Apple hesabı olmadan satın alma denemek için)
// Oyun ürün kodlarını kendisi hesaplar (index.html → appleId); kurallar burada da aynı olmalı.
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import crypto from 'node:crypto';

const ROOT = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..', '..');
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'settings.json'), 'utf8')).gercek_para;
const LANGS = ['tr', 'en', 'de', 'es', 'pt', 'fr', 'ru', 'ja', 'ko', 'zh'];
// App Store Connect'teki dil adları
const ASC = {tr:'Turkish', en:'English (U.S.)', de:'German', es:'Spanish (Spain)', pt:'Portuguese (Brazil)', fr:'French', ru:'Russian', ja:'Japanese', ko:'Korean', zh:'Chinese (Simplified)'};
const LIMIT = {name:30, desc:45};   // Apple'ın sınırları: görünen ad 30, açıklama 45 karakter

// ----- Her dilde ürün adları ve açıklamaları ({n} yerine sayı gelir) -----
const T = {
  tr:{coins:'{n} Jeton', coinsD:'Mağazada harcamak için {n} jeton',
    noads:'Reklamsız', noadsD:'Ödülleri reklam izlemeden al',
    cont:'{n} Devam Hakkı', contD:'Kule yıkılınca kaldığın yerden devam et',
    spin:'{n} Çark Çevirme', spinD:'Şans çarkını {n} kez daha çevir',
    skip:'{n} Seviye Atlama', skipD:'Takıldığın seviyeyi geç',
    pass:'Premium Sezon Kartı', passD:'Bu sezonun premium ödüllerini aç',
    starter:'Başlangıç Paketi', starterD:'{c} jeton, güçlendirmeler ve Robot maskot',
    guc:'Güçlendirme Paketi', gucD:'{c} jeton + her güçlendirmeden {p}',
    macera:'Macera Paketi', maceraD:'{c} jeton, güçlendirme, devam ve çark',
    stil:'Stil Paketi', stilD:'Ejderha, taç, uzay gökyüzü, neon blok',
    mega:'Mega Paket', megaD:'{c} jeton ve bir sürü güçlendirme',
    subStarter:'Starter (aylık)', subStarterD:'Her ay {c} jeton ve reklamsız',
    subPro:'Pro (aylık)', subProD:'Her gün {c} jeton, reklamsız',
    subMaster:'Master (aylık)', subMasterD:'Her gün {c} jeton, bütün premium görünümler',
    blockD:'Premium blok görünümü', skyD:'Premium gökyüzü',
    diamond:'Elmas Bloklar', lego:'Lego Bloklar', gold:'Altın Bloklar', stone:'Taş Bloklar', crystal:'Kristal Bloklar',
    aurora:'Kuzey Işıkları', rain:'Yağmurlu Gökyüzü', sea:'Deniz Altı'},
  en:{coins:'{n} Coins', coinsD:'{n} coins to spend in the shop',
    noads:'No Ads', noadsD:'Get rewards without watching ads',
    cont:'{n} Continue', contD:'Keep going after your tower falls',
    spin:'{n} Wheel Spins', spinD:'Spin the lucky wheel {n} more times',
    skip:'{n} Level Skips', skipD:'Skip a level you are stuck on',
    pass:'Premium Season Pass', passD:'Unlock this season\'s premium rewards',
    starter:'Starter Pack', starterD:'{c} coins, power-ups and Robot mascot',
    guc:'Power-Up Pack', gucD:'{c} coins + {p} of every power-up',
    macera:'Adventure Pack', maceraD:'{c} coins, power-ups, continues, spins',
    stil:'Style Pack', stilD:'Dragon, crown, space sky, neon blocks',
    mega:'Mega Pack', megaD:'{c} coins and lots of power-ups',
    subStarter:'Starter (monthly)', subStarterD:'{c} coins every month, no ads',
    subPro:'Pro (monthly)', subProD:'{c} coins every day, no ads',
    subMaster:'Master (monthly)', subMasterD:'{c} coins a day, all premium skins',
    blockD:'Premium block skin', skyD:'Premium sky',
    diamond:'Diamond Blocks', lego:'Brick Blocks', gold:'Gold Blocks', stone:'Stone Blocks', crystal:'Crystal Blocks',
    aurora:'Northern Lights Sky', rain:'Rainy Sky', sea:'Under the Sea Sky'},
  de:{coins:'{n} Münzen', coinsD:'{n} Münzen für den Shop',
    noads:'Keine Werbung', noadsD:'Belohnungen ohne Werbung',
    cont:'{n} Weiterspielen', contD:'Weiterspielen, wenn der Turm fällt',
    spin:'{n} Glücksrad-Drehs', spinD:'Dreh das Glücksrad {n} Mal mehr',
    skip:'{n} Level überspringen', skipD:'Überspring ein schweres Level',
    pass:'Premium-Saisonpass', passD:'Premium-Belohnungen dieser Saison',
    starter:'Startpaket', starterD:'{c} Münzen, Extras und Roboter',
    guc:'Extra-Paket', gucD:'{c} Münzen + {p} von jedem Extra',
    macera:'Abenteuer-Paket', maceraD:'{c} Münzen, Extras, Weiter, Drehs',
    stil:'Style-Paket', stilD:'Drache, Krone, Weltraum, Neon-Blöcke',
    mega:'Mega-Paket', megaD:'{c} Münzen und viele Extras',
    subStarter:'Starter (monatlich)', subStarterD:'{c} Münzen pro Monat, ohne Werbung',
    subPro:'Pro (monatlich)', subProD:'{c} Münzen pro Tag, ohne Werbung',
    subMaster:'Master (monatlich)', subMasterD:'{c} Münzen am Tag, alle Premium-Looks',
    blockD:'Premium-Blockdesign', skyD:'Premium-Himmel',
    diamond:'Diamant-Blöcke', lego:'Bausteine', gold:'Gold-Blöcke', stone:'Stein-Blöcke', crystal:'Kristall-Blöcke',
    aurora:'Nordlicht-Himmel', rain:'Regenhimmel', sea:'Unterwasser-Himmel'},
  es:{coins:'{n} monedas', coinsD:'{n} monedas para la tienda',
    noads:'Sin anuncios', noadsD:'Recompensas sin ver anuncios',
    cont:'{n} continuación', contD:'Sigue jugando si tu torre cae',
    spin:'{n} giros de ruleta', spinD:'Gira la ruleta {n} veces más',
    skip:'{n} saltos de nivel', skipD:'Salta un nivel difícil',
    pass:'Pase de temporada Premium', passD:'Premios premium de esta temporada',
    starter:'Pack de inicio', starterD:'{c} monedas, potenciadores y Robot',
    guc:'Pack de potenciadores', gucD:'{c} monedas + {p} de cada potenciador',
    macera:'Pack de aventura', maceraD:'{c} monedas, potenciadores y más',
    stil:'Pack de estilo', stilD:'Dragón, corona, cielo espacial, neón',
    mega:'Mega pack', megaD:'{c} monedas y muchos potenciadores',
    subStarter:'Starter (mensual)', subStarterD:'{c} monedas al mes, sin anuncios',
    subPro:'Pro (mensual)', subProD:'{c} monedas al día, sin anuncios',
    subMaster:'Master (mensual)', subMasterD:'{c} monedas al día y todos los estilos',
    blockD:'Aspecto de bloques premium', skyD:'Cielo premium',
    diamond:'Bloques de diamante', lego:'Bloques de ladrillo', gold:'Bloques de oro', stone:'Bloques de piedra', crystal:'Bloques de cristal',
    aurora:'Cielo de aurora', rain:'Cielo lluvioso', sea:'Cielo submarino'},
  pt:{coins:'{n} moedas', coinsD:'{n} moedas para gastar na loja',
    noads:'Sem anúncios', noadsD:'Ganhe prêmios sem ver anúncios',
    cont:'{n} continuação', contD:'Continue quando a torre cair',
    spin:'{n} giros da roleta', spinD:'Gire a roleta mais {n} vezes',
    skip:'{n} pulos de fase', skipD:'Pule uma fase difícil',
    pass:'Passe de Temporada Premium', passD:'Prêmios premium desta temporada',
    starter:'Pacote inicial', starterD:'{c} moedas, poderes e mascote Robô',
    guc:'Pacote de poderes', gucD:'{c} moedas + {p} de cada poder',
    macera:'Pacote aventura', maceraD:'{c} moedas, poderes, continuações e giros',
    stil:'Pacote estilo', stilD:'Dragão, coroa, céu espacial, neon',
    mega:'Mega pacote', megaD:'{c} moedas e muitos poderes',
    subStarter:'Starter (mensal)', subStarterD:'{c} moedas por mês, sem anúncios',
    subPro:'Pro (mensal)', subProD:'{c} moedas por dia, sem anúncios',
    subMaster:'Master (mensal)', subMasterD:'{c} moedas por dia e todos os visuais',
    blockD:'Visual de bloco premium', skyD:'Céu premium',
    diamond:'Blocos de diamante', lego:'Blocos de tijolo', gold:'Blocos de ouro', stone:'Blocos de pedra', crystal:'Blocos de cristal',
    aurora:'Céu de aurora', rain:'Céu chuvoso', sea:'Céu submarino'},
  fr:{coins:'{n} pièces', coinsD:'{n} pièces à dépenser',
    noads:'Sans pub', noadsD:'Des récompenses sans pub',
    cont:'{n} reprise', contD:'Continue quand ta tour tombe',
    spin:'{n} tours de roue', spinD:'Tourne la roue {n} fois de plus',
    skip:'{n} sauts de niveau', skipD:'Passe un niveau difficile',
    pass:'Passe de saison Premium', passD:'Récompenses premium de la saison',
    starter:'Pack de départ', starterD:'{c} pièces, bonus et mascotte Robot',
    guc:'Pack de bonus', gucD:'{c} pièces + {p} de chaque bonus',
    macera:'Pack aventure', maceraD:'{c} pièces, bonus, reprises, tours',
    stil:'Pack style', stilD:'Dragon, couronne, ciel spatial, néon',
    mega:'Méga pack', megaD:'{c} pièces et plein de bonus',
    subStarter:'Starter (mensuel)', subStarterD:'{c} pièces par mois, sans pub',
    subPro:'Pro (mensuel)', subProD:'{c} pièces par jour, sans pub',
    subMaster:'Master (mensuel)', subMasterD:'{c} pièces/jour, tous les looks',
    blockD:'Look de blocs premium', skyD:'Ciel premium',
    diamond:'Blocs diamant', lego:'Blocs briques', gold:'Blocs dorés', stone:'Blocs de pierre', crystal:'Blocs de cristal',
    aurora:'Ciel aurore boréale', rain:'Ciel pluvieux', sea:'Ciel sous-marin'},
  ru:{coins:'{n} монет', coinsD:'{n} монет для магазина',
    noads:'Без рекламы', noadsD:'Награды без просмотра рекламы',
    cont:'{n} продолжение', contD:'Играй дальше, если башня упала',
    spin:'{n} вращения колеса', spinD:'Крути колесо ещё {n} раза',
    skip:'{n} пропуска уровня', skipD:'Пропусти трудный уровень',
    pass:'Премиум-пропуск сезона', passD:'Премиум-награды этого сезона',
    starter:'Стартовый набор', starterD:'{c} монет, усилители и Робот',
    guc:'Набор усилителей', gucD:'{c} монет + {p} каждого усилителя',
    macera:'Набор приключений', maceraD:'{c} монет, усилители и вращения',
    stil:'Стильный набор', stilD:'Дракон, корона, космос, неон',
    mega:'Мега-набор', megaD:'{c} монет и много усилителей',
    subStarter:'Starter (месяц)', subStarterD:'{c} монет в месяц, без рекламы',
    subPro:'Pro (месяц)', subProD:'{c} монет в день, без рекламы',
    subMaster:'Master (месяц)', subMasterD:'{c} монет в день, все премиум-виды',
    blockD:'Премиум-вид блоков', skyD:'Премиум-небо',
    diamond:'Алмазные блоки', lego:'Кирпичики', gold:'Золотые блоки', stone:'Каменные блоки', crystal:'Хрустальные блоки',
    aurora:'Северное сияние', rain:'Дождливое небо', sea:'Подводное небо'},
  ja:{coins:'{n}コイン', coinsD:'ショップで使える{n}コイン',
    noads:'広告なし', noadsD:'広告を見ずに報酬をゲット',
    cont:'コンティニュー{n}回', contD:'タワーが倒れても続きから',
    spin:'ルーレット{n}回', spinD:'ラッキールーレットをあと{n}回',
    skip:'レベルスキップ{n}回', skipD:'難しいレベルをスキップ',
    pass:'プレミアムシーズンパス', passD:'今シーズンのプレミアム報酬',
    starter:'スターターパック', starterD:'{c}コイン、パワーアップ、ロボット',
    guc:'パワーアップパック', gucD:'{c}コイン＋全パワーアップ{p}個',
    macera:'アドベンチャーパック', maceraD:'{c}コイン、パワーアップなど',
    stil:'スタイルパック', stilD:'ドラゴン、王冠、宇宙の空、ネオン',
    mega:'メガパック', megaD:'{c}コインとたくさんのパワーアップ',
    subStarter:'スターター（月額）', subStarterD:'毎月{c}コイン、広告なし',
    subPro:'プロ（月額）', subProD:'毎日{c}コイン、広告なし',
    subMaster:'マスター（月額）', subMasterD:'毎日{c}コイン、全プレミアム見た目',
    blockD:'プレミアムブロック', skyD:'プレミアムの空',
    diamond:'ダイヤブロック', lego:'レンガブロック', gold:'ゴールドブロック', stone:'石のブロック', crystal:'クリスタルブロック',
    aurora:'オーロラの空', rain:'雨の空', sea:'海の中の空'},
  ko:{coins:'코인 {n}개', coinsD:'상점에서 쓸 코인 {n}개',
    noads:'광고 제거', noadsD:'광고 없이 보상 받기',
    cont:'이어하기 {n}회', contD:'탑이 무너져도 이어서 플레이',
    spin:'룰렛 {n}회', spinD:'행운의 룰렛을 {n}번 더',
    skip:'레벨 건너뛰기 {n}회', skipD:'어려운 레벨 건너뛰기',
    pass:'프리미엄 시즌 패스', passD:'이번 시즌 프리미엄 보상',
    starter:'스타터 팩', starterD:'코인 {c}개, 파워업, 로봇 마스코트',
    guc:'파워업 팩', gucD:'코인 {c}개 + 모든 파워업 {p}개',
    macera:'어드벤처 팩', maceraD:'코인 {c}개, 파워업, 이어하기, 룰렛',
    stil:'스타일 팩', stilD:'드래곤, 왕관, 우주 하늘, 네온',
    mega:'메가 팩', megaD:'코인 {c}개와 많은 파워업',
    subStarter:'스타터 (월간)', subStarterD:'매달 코인 {c}개, 광고 없음',
    subPro:'프로 (월간)', subProD:'매일 코인 {c}개, 광고 없음',
    subMaster:'마스터 (월간)', subMasterD:'매일 코인 {c}개, 모든 프리미엄 스킨',
    blockD:'프리미엄 블록 스킨', skyD:'프리미엄 하늘',
    diamond:'다이아몬드 블록', lego:'벽돌 블록', gold:'황금 블록', stone:'돌 블록', crystal:'크리스탈 블록',
    aurora:'오로라 하늘', rain:'비 오는 하늘', sea:'바닷속 하늘'},
  zh:{coins:'{n}金币', coinsD:'在商店使用的{n}金币',
    noads:'去除广告', noadsD:'无需看广告即可领奖励',
    cont:'{n}次继续', contD:'塔倒了也能继续游戏',
    spin:'{n}次转盘', spinD:'幸运转盘再转{n}次',
    skip:'{n}次跳关', skipD:'跳过卡住的关卡',
    pass:'高级赛季通行证', passD:'解锁本赛季高级奖励',
    starter:'新手礼包', starterD:'{c}金币、道具和机器人吉祥物',
    guc:'道具礼包', gucD:'{c}金币 + 每种道具{p}个',
    macera:'冒险礼包', maceraD:'{c}金币、道具、继续和转盘',
    stil:'风格礼包', stilD:'小龙、王冠、太空天空、霓虹方块',
    mega:'超级礼包', megaD:'{c}金币和大量道具',
    subStarter:'Starter（月度）', subStarterD:'每月{c}金币，无广告',
    subPro:'Pro（月度）', subProD:'每天{c}金币，无广告',
    subMaster:'Master（月度）', subMasterD:'每天{c}金币，全部高级外观',
    blockD:'高级方块外观', skyD:'高级天空',
    diamond:'钻石方块', lego:'积木方块', gold:'黄金方块', stone:'石头方块', crystal:'水晶方块',
    aurora:'极光天空', rain:'雨天天空', sea:'海底天空'},
};

// ----- Ürünler -----
// tur: consumable (tüketilir, tekrar alınabilir) · nonconsumable (bir kez alınır, geri yüklenir)
//      subscription (aylık, kendiliğinden yenilenir) · nonrenewing (süreli, kendiliğinden yenilenmez)
// oyun: oyunun içindeki ürün adı (index.html'deki buy('...'))
const tl = (lang, key, v = {}) => T[lang][key].replace(/\{(\w)\}/g, (_, k) => v[k]);
const fiyat = s => s.replace(/\s*\/\s*ay$/, '');
export const URUNLER = [];
const add = (id, tur, oyun, price, key, dkey, v = {}, ref) =>
  URUNLER.push({id, tur, oyun, fiyat:fiyat(price), ref:ref || tl('tr', key, v),
    ad:Object.fromEntries(LANGS.map(l => [l, tl(l, key, v)])), aciklama:Object.fromEntries(LANGS.map(l => [l, tl(l, dkey, v)]))});
const ID = 'com.spaceemir.towerbalance.';

for (const [k, c] of Object.entries(S.jeton_paketleri)) add(ID + 'coins.' + k, 'consumable', 'coins:' + k, c.fiyat, 'coins', 'coinsD', {n:c.jeton});
add(ID + 'cont' + S.devam_hakki.adet, 'consumable', 'cont:' + S.devam_hakki.adet, S.devam_hakki.fiyat, 'cont', 'contD', {n:S.devam_hakki.adet});
add(ID + 'spin' + S.cark_cevirme.adet, 'consumable', 'spin:' + S.cark_cevirme.adet, S.cark_cevirme.fiyat, 'spin', 'spinD', {n:S.cark_cevirme.adet});
add(ID + 'skip' + S.seviye_atlama.adet, 'consumable', 'skip:' + S.seviye_atlama.adet, S.seviye_atlama.fiyat, 'skip', 'skipD', {n:S.seviye_atlama.adet});
add(ID + 'starter', 'consumable', 'pack:starter', S.baslangic_paketi.fiyat, 'starter', 'starterD', {c:S.baslangic_paketi.jeton});
for (const [k, b] of Object.entries(S.paketler)) if (!k.startsWith('_'))
  add(ID + 'bundle.' + k, 'consumable', 'bnd:' + k, b.fiyat, k, k + 'D', {c:b.jeton, p:b.her_guclendirmeden});
add(ID + 'pass', 'nonrenewing', 'pass', S.premium_sezon_karti, 'pass', 'passD');
for (const [k, g] of Object.entries(S.premium_gorunumler)){
  const sky = g.ad.includes('gökyüzü');
  add(ID + 'skin.' + k, 'nonconsumable', `skin:${sky ? 'sky' : 'blocks'}:${k}`, g.fiyat, k, sky ? 'skyD' : 'blockD');
}
// Aylık abonelikler: hepsi aynı grupta ("Tower Balance Plus"). Aynı anda sadece biri açık olabilir.
add(ID + 'sub.noads', 'subscription', 'noads', S.reklamsiz, 'noads', 'noadsD');
const A = S.aylik_paketler;
add(ID + 'sub.starter', 'subscription', 'sub:starter', A.starter.fiyat, 'subStarter', 'subStarterD', {c:A.starter.jeton});
add(ID + 'sub.pro', 'subscription', 'sub:pro', A.pro.fiyat, 'subPro', 'subProD', {c:A.pro.her_gun_jeton});
add(ID + 'sub.master', 'subscription', 'sub:master', A.master.fiyat, 'subMaster', 'subMasterD', {c:A.master.her_gun_jeton});

// ----- Türkiye dışındaki fiyatlar (settings.json → gercek_para.ulke_fiyatlari, Emir seçti) -----
const PARA = [
  {kod:'USD', ulke:'ABD', asc:'United States', yaz:v => '$' + v.toFixed(2)},
  {kod:'EUR', ulke:'Euro ülkeleri', asc:'Germany, France, Spain, Italy… (euro kullanan her ülke)', yaz:v => '€' + v.toFixed(2).replace('.', ',')},
  {kod:'GBP', ulke:'İngiltere', asc:'United Kingdom', yaz:v => '£' + v.toFixed(2)},
  {kod:'JPY', ulke:'Japonya', asc:'Japan', yaz:v => '¥' + v.toLocaleString('en-US')},
  {kod:'KRW', ulke:'Kore', asc:'Korea, Republic of', yaz:v => '₩' + v.toLocaleString('en-US')},
  {kod:'BRL', ulke:'Brezilya', asc:'Brazil', yaz:v => 'R$ ' + v.toFixed(2).replace('.', ',')},
];
const UF = S.ulke_fiyatlari || {};
const ulkeFiyat = u => UF[u.oyun.startsWith('skin:') ? 'skin' : u.oyun] || {};

// ----- Kontrol -----
export function kontrol(){
  const hata = [], ids = new Set();
  for (const u of URUNLER){
    if (ids.has(u.id)) hata.push('Aynı kod iki kez: ' + u.id); ids.add(u.id);
    if (!/^[A-Za-z0-9._]+$/.test(u.id)) hata.push('Kodda geçersiz harf: ' + u.id);
    for (const l of LANGS){
      if ([...u.ad[l]].length > LIMIT.name) hata.push(`${u.id} ${l} ad çok uzun (${[...u.ad[l]].length}/${LIMIT.name}): ${u.ad[l]}`);
      if ([...u.aciklama[l]].length > LIMIT.desc) hata.push(`${u.id} ${l} açıklama çok uzun (${[...u.aciklama[l]].length}/${LIMIT.desc}): ${u.aciklama[l]}`);
      if (/\{|\}|undefined/.test(u.ad[l] + u.aciklama[l])) hata.push(`${u.id} ${l}: boş kalan sayı`);
    }
    const uf = ulkeFiyat(u);
    for (const p of PARA) if (!(uf[p.kod] > 0)) hata.push(`${u.id}: ${p.ulke} fiyatı yok (settings.json → ulke_fiyatlari)`);
  }
  return hata;
}

// ----- Xcode için .storekit dosyası (Apple hesabı olmadan simülatörde satın alma denemek için) -----
const uuid = s => { const h = crypto.createHash('md5').update(s).digest('hex'); return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20, 32)}`.toUpperCase(); };
const sayi = s => s.replace(/[^\d,]/g, '').replace(',', '.');
function storekit(){
  const loc = u => [{description:u.aciklama.en, displayName:u.ad.en, locale:'en_US'}, {description:u.aciklama.tr, displayName:u.ad.tr, locale:'tr'}];
  const tip = {consumable:'Consumable', nonconsumable:'NonConsumable', nonrenewing:'NonRenewingSubscription'};
  const products = URUNLER.filter(u => u.tur !== 'subscription').map(u => ({displayPrice:sayi(u.fiyat), familyShareable:false, internalID:uuid(u.id), localizations:loc(u), productID:u.id, referenceName:u.ref, type:tip[u.tur]}));
  const subs = URUNLER.filter(u => u.tur === 'subscription').map((u, i) => ({adHocOffers:[], codeOffers:[], displayPrice:sayi(u.fiyat), familyShareable:false,
    groupNumber:4 - i, internalID:uuid(u.id), introductoryOffer:null, localizations:loc(u), productID:u.id, recurringSubscriptionPeriod:'P1M',
    referenceName:u.ref, subscriptionGroupID:uuid('grup'), type:'RecurringSubscription', winbackOffers:[]}));
  return {identifier:uuid('storekit'), nonRenewingSubscriptions:[], products, settings:{_applicationInternalID:'', _developerTeamID:'', _failTransactionsEnabled:false,
    _lastSynchronizedDate:0, _locale:'tr', _storefront:'TUR', _storeKitErrors:[]},
    subscriptionGroups:[{id:uuid('grup'), localizations:[], name:'Tower Balance Plus', subscriptions:subs}], version:{major:4, minor:0}};
}

// ----- URUNLER.md -----
const TUR_AD = {consumable:'Tüketilebilir (Consumable)', nonconsumable:'Tüketilemez (Non-Consumable)', subscription:'Otomatik yenilenen abonelik (Auto-Renewable Subscription)', nonrenewing:'Yenilenmeyen abonelik (Non-Renewing Subscription)'};
function md(){
  const say = t => URUNLER.filter(u => u.tur === t).length;
  let s = `# Tower Balance: satılacak ürünler

Bu dosya kendiliğinden yazılır: \`node tools/magaza/urunler.mjs\`. Fiyatı ya da miktarı değiştirmek için \`settings.json\`'u değiştir, sonra komutu tekrar çalıştır.

Toplam **${URUNLER.length} ürün**: ${say('consumable')} tüketilebilir, ${say('nonconsumable')} tüketilemez, ${say('nonrenewing')} yenilenmeyen abonelik, ${say('subscription')} aylık abonelik.
Emir fiyatları onayladı ✅ (ADIMLAR 4.2).

## 👨 Baban için: App Store Connect'e girme

1. App Store Connect → **Uygulamalar** → Tower Balance → solda **Monetization** (Para kazanma) → **In-App Purchases** → **+**.
2. **Tür**, **Reference Name** (sadece sizin gördüğünüz ad) ve **Product ID** (ürün kodu) aşağıdaki tablodan aynen kopyalanır. Ürün kodu sonradan **değiştirilemez**, harfi harfine aynı olmalı.
3. **Price** (fiyat): Emir her ülke için fiyatı kendisi seçti (aşağıda **Ülkelere göre fiyatlar**). Şöyle girilir:
   - **Base Country** (ana ülke) olarak **United States** seç ve ABD fiyatını yaz. Apple listede olmayan ülkelerin fiyatını buna göre kendisi ayarlar.
   - Sonra **Edit / Custom Prices** ile tablodaki diğer ülkelerin fiyatını tek tek elle yaz: **Turkey**, **United Kingdom**, **Japan**, **Korea**, **Brazil** ve euro kullanan ülkeler (en azından **Germany, France, Spain, Italy, Netherlands, Austria, Belgium**).
   - Apple'ın listesinde tam o fiyat yoksa en yakın fiyatı seç.
4. **Localization** (dil): "Add Localization" ile her dil için **Display Name** (ad) ve **Description** (açıklama) aşağıdaki dil bölümlerinden kopyalanır.
5. **Review Information**: ekran görüntüsü olarak oyunun mağaza ekranından bir resim yükle (\`pictures/screenshots/ss-30-magaza-premium.jpg\`), not olarak "Ürün oyundaki Mağaza ekranında satılıyor" yaz.
6. Aylık olanlar (abonelikler) **Subscriptions** bölümünden girilir: önce **Tower Balance Plus** adında bir abonelik grubu (Subscription Group) oluştur, 4 aboneliği bu grubun içine ekle, süre olarak **1 Month** seç.
   Gruptaki sıralama (en üstte en pahalı): Master, Pro, Starter, Reklamsız. Aynı anda sadece biri açık olur; oyuncu yükseltince Apple farkı kendisi hesaplar.
7. Hepsini girince her ürün "Ready to Submit" olur. Uygulamayı incelemeye gönderirken ürünler de birlikte gönderilir.

## Ürün tablosu

| # | Ürün kodu (Product ID) | Tür | Ad (Reference Name) | Fiyat |
|---|---|---|---|---|
`;
  URUNLER.forEach((u, i) => s += `| ${i + 1} | \`${u.id}\` | ${TUR_AD[u.tur]} | ${u.ref} | ${u.fiyat}${u.tur === 'subscription' ? ' / ay' : ''} |\n`);
  s += `
## Ülkelere göre fiyatlar

Emir her ülkeye ayrı fiyat koydu (14 Aralık 2026): insanların daha çok kazandığı ülkelerde fiyat biraz daha yüksek. Değiştirmek için \`settings.json\` → \`gercek_para.ulke_fiyatlari\`.

| Ürün | Türkiye | ${PARA.map(p => p.ulke).join(' | ')} |
|---|---|${PARA.map(() => '---').join('|')}|
`;
  URUNLER.forEach(u => { const uf = ulkeFiyat(u); s += `| ${u.ref} | ${u.fiyat.replace(/ \/ ay$/, '')} | ${PARA.map(p => p.yaz(uf[p.kod])).join(' | ')} |\n`; });
  s += `
Aylık aboneliklerde fiyat her ay ödenir. App Store Connect'teki ülke adları: ${PARA.map(p => `${p.ulke} = **${p.asc}**`).join(', ')}, Türkiye = **Turkey**.

**Satış yapılmayacak ülkeler:**
- **Çin (China mainland):** Çin'de oyun satmak için hükümetten özel izin (oyun lisansı) gerekiyor. App Store Connect → **Pricing and Availability** → ülke listesinden **China mainland**'in işaretini kaldır. Çince dil oyunda kalır (Tayvan, Hong Kong, Singapur'daki oyuncular için).
- **Rusya:** Apple şu an Rusya'da uygulama içi satış yapmıyor; oyun orada indirilebilir ama satın alma çalışmaz. Bir şey yapmaya gerek yok.

**Neden bu türler?**
- Jetonlar, devam hakları, çark, seviye atlama ve paketler bitince tekrar alınabilir → tüketilebilir. Telefon değişince bulut kaydı geri getirir.
- Premium görünümler bir kez alınır ve sonsuza kadar kalır → tüketilemez. Apple bunları "Satın alımları geri yükle" ile geri verir.
- Sezon kartı bir sezon (sınırlı süre) geçerli → yenilenmeyen abonelik.
- Reklamsız, Starter, Pro ve Master her ay yenilenir → otomatik yenilenen abonelik. Oyuncu iPhone Ayarlar → Abonelikler'den iptal edebilir.

## Her dilde adlar ve açıklamalar

Sınırlar: ad en fazla ${LIMIT.name}, açıklama en fazla ${LIMIT.desc} karakter (hepsi kontrol edildi ✅).
`;
  for (const l of LANGS){
    s += `\n### ${ASC[l]}\n\n| Ürün kodu | Display Name | Description |\n|---|---|---|\n`;
    for (const u of URUNLER) s += `| \`${u.id.replace(ID, '…')}\` | ${u.ad[l]} | ${u.aciklama[l]} |\n`;
  }
  return s;
}

if (import.meta.url === url.pathToFileURL(process.argv[1]).href){
  const h = kontrol();
  if (h.length){ console.log('✗ Sorunlar:\n' + h.join('\n')); process.exit(1); }
  fs.writeFileSync(path.join(ROOT, 'URUNLER.md'), md());
  fs.writeFileSync(path.join(ROOT, 'ios-app', 'ios', 'App', 'App', 'Urunler.storekit'), JSON.stringify(storekit(), null, 2) + '\n');
  console.log(`✓ ${URUNLER.length} ürün · URUNLER.md ve Urunler.storekit yazıldı`);
}
