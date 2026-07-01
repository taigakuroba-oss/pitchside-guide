export type Position = "GK" | "DF" | "MF" | "FW";

export type Metric = {
  label: string;
  value: number;
};

export type ArchetypeKey =
  | "keeper"
  | "sweeper"
  | "stopper"
  | "builder"
  | "fullback"
  | "anchor"
  | "runner"
  | "controller"
  | "creator"
  | "winger"
  | "inside"
  | "target"
  | "finisher"
  | "presser";

export type Player = {
  slug: string;
  nameJa: string;
  nameEn: string;
  number: number | null;
  position: Position;
  archetype: ArchetypeKey;
  role: string;
  summary: string;
  strengths: string[];
  watchFor: string[];
  metrics: Metric[];
  clubSlug: string;
};

export type Club = {
  slug: string;
  nameJa: string;
  nameEn: string;
  code: string;
  venue: string;
  formation: string;
  summary: string;
  identity: string;
  watchPoints: string[];
  accent: string;
  players: Player[];
};

type PlayerSeed = [
  slug: string,
  nameJa: string,
  nameEn: string,
  number: number | null,
  position: Position,
  archetype: ArchetypeKey,
];

type Archetype = Omit<Player, "slug" | "nameJa" | "nameEn" | "number" | "position" | "archetype" | "clubSlug">;

export const DATA_UPDATED_AT = "2026年7月1日";
export const SEASON = "2026-27";

export const archetypes: Record<ArchetypeKey, Archetype> = {
  keeper: {
    role: "ゴールを守る最後の砦",
    summary: "シュートへの反応と安定したキャッチで、失点の芽を最後に摘む。",
    strengths: ["反応速度", "ポジショニング", "ハイボール対応"],
    watchFor: ["相手が打つ直前の立ち位置", "クロスに出るか残るかの判断"],
    metrics: [
      { label: "セーブ", value: 88 },
      { label: "配球", value: 62 },
      { label: "空中戦", value: 82 },
      { label: "飛出し", value: 70 },
      { label: "足元", value: 64 },
    ],
  },
  sweeper: {
    role: "後方の組み立て役",
    summary: "守備範囲の広さと足元の技術で、最終ラインの背後を守りながら攻撃を始める。",
    strengths: ["ビルドアップ", "前への飛び出し", "長いパス"],
    watchFor: ["DFラインの背後へ出るタイミング", "相手のプレスを外す最初のパス"],
    metrics: [
      { label: "セーブ", value: 80 },
      { label: "配球", value: 88 },
      { label: "空中戦", value: 72 },
      { label: "飛出し", value: 86 },
      { label: "足元", value: 90 },
    ],
  },
  stopper: {
    role: "対人守備の番人",
    summary: "相手の前進を身体の強さと予測で止め、危険な場所を先回りして埋める。",
    strengths: ["1対1", "空中戦", "カバーリング"],
    watchFor: ["FWとの距離を詰める瞬間", "味方の背後をカバーする動き"],
    metrics: [
      { label: "対人", value: 90 },
      { label: "空中戦", value: 86 },
      { label: "配球", value: 60 },
      { label: "速度", value: 72 },
      { label: "予測", value: 84 },
    ],
  },
  builder: {
    role: "後方から運ぶ司令塔",
    summary: "守るだけでなく、パスと持ち運びで相手の最初の守備線を越える。",
    strengths: ["縦パス", "持ち運び", "落ち着き"],
    watchFor: ["前が空いた時のドリブル", "中盤へ差し込む縦パス"],
    metrics: [
      { label: "対人", value: 76 },
      { label: "空中戦", value: 72 },
      { label: "配球", value: 90 },
      { label: "速度", value: 74 },
      { label: "予測", value: 82 },
    ],
  },
  fullback: {
    role: "外側を往復する推進役",
    summary: "タッチライン際を上下し、守備の戻りと攻撃の幅づくりを一人で担う。",
    strengths: ["運動量", "オーバーラップ", "クロス"],
    watchFor: ["ウイングを追い越すタイミング", "逆サイドにボールがある時の立ち位置"],
    metrics: [
      { label: "速度", value: 86 },
      { label: "守備", value: 75 },
      { label: "前進", value: 88 },
      { label: "クロス", value: 82 },
      { label: "保持", value: 74 },
    ],
  },
  anchor: {
    role: "中盤のバランサー",
    summary: "味方の背後を守り、短いパスで攻守の向きを整えるチームの土台。",
    strengths: ["危険察知", "ボール奪取", "パスの循環"],
    watchFor: ["ボールとゴールを結ぶ線上の位置", "奪った直後の安全な一手"],
    metrics: [
      { label: "守備", value: 90 },
      { label: "配球", value: 80 },
      { label: "前進", value: 66 },
      { label: "創造", value: 62 },
      { label: "運動量", value: 82 },
    ],
  },
  runner: {
    role: "攻守をつなぐ走者",
    summary: "広い範囲を動き、味方を助けながら次の局面へボールと人を前進させる。",
    strengths: ["運動量", "持ち運び", "守備参加"],
    watchFor: ["空いた場所へ顔を出す回数", "攻撃から守備へ切り替わる最初の数秒"],
    metrics: [
      { label: "守備", value: 76 },
      { label: "配球", value: 72 },
      { label: "前進", value: 84 },
      { label: "創造", value: 68 },
      { label: "運動量", value: 92 },
    ],
  },
  controller: {
    role: "試合のテンポを整える人",
    summary: "受ける場所とパスの速さを変え、チームが落ち着いて前へ進むリズムをつくる。",
    strengths: ["視野", "パス選択", "プレス回避"],
    watchFor: ["受ける前の首振り", "ワンタッチと持つプレーの使い分け"],
    metrics: [
      { label: "守備", value: 66 },
      { label: "配球", value: 92 },
      { label: "前進", value: 74 },
      { label: "創造", value: 82 },
      { label: "運動量", value: 72 },
    ],
  },
  creator: {
    role: "決定機をつくる司令塔",
    summary: "守備者の間で前を向き、味方がシュートできる最後のパスを届ける。",
    strengths: ["ラストパス", "狭い場所での技術", "セットプレー"],
    watchFor: ["DFとMFの間で受ける位置", "味方が走り出す前の視線"],
    metrics: [
      { label: "決定力", value: 76 },
      { label: "創造", value: 94 },
      { label: "前進", value: 80 },
      { label: "保持", value: 88 },
      { label: "守備", value: 52 },
    ],
  },
  winger: {
    role: "幅をつくる突破役",
    summary: "外側で相手を広げ、スピードと1対1からゴール前へボールを届ける。",
    strengths: ["加速", "ドリブル", "クロス"],
    watchFor: ["タッチライン際で待つ意図", "最初のタッチで相手の逆を取る動き"],
    metrics: [
      { label: "決定力", value: 70 },
      { label: "創造", value: 78 },
      { label: "前進", value: 94 },
      { label: "保持", value: 82 },
      { label: "守備", value: 50 },
    ],
  },
  inside: {
    role: "内側へ切り込む得点役",
    summary: "サイドから中央へ入り、利き足のシュートと味方との連係でゴールへ迫る。",
    strengths: ["カットイン", "シュート", "コンビネーション"],
    watchFor: ["ボールと逆側でゴール前へ入る動き", "外へ行くふりから内へ切り込む瞬間"],
    metrics: [
      { label: "決定力", value: 88 },
      { label: "創造", value: 80 },
      { label: "前進", value: 88 },
      { label: "保持", value: 84 },
      { label: "守備", value: 48 },
    ],
  },
  target: {
    role: "前線の基準点",
    summary: "相手DFを背負ってボールを収め、味方が前へ出る時間と場所をつくる。",
    strengths: ["ポストプレー", "空中戦", "身体の強さ"],
    watchFor: ["背負った状態でボールを失わない工夫", "味方へ落とした後のゴール前への入り直し"],
    metrics: [
      { label: "決定力", value: 84 },
      { label: "連係", value: 82 },
      { label: "前進", value: 62 },
      { label: "空中戦", value: 92 },
      { label: "守備", value: 46 },
    ],
  },
  finisher: {
    role: "ゴール前のフィニッシャー",
    summary: "わずかな隙を見つけ、少ないタッチでシュートまで持ち込む得点の専門家。",
    strengths: ["裏への抜け出し", "ワンタッチシュート", "ゴール前の予測"],
    watchFor: ["DFの視界から消える動き", "クロスが上がる前のポジション変更"],
    metrics: [
      { label: "決定力", value: 96 },
      { label: "連係", value: 68 },
      { label: "前進", value: 76 },
      { label: "空中戦", value: 78 },
      { label: "守備", value: 40 },
    ],
  },
  presser: {
    role: "前から追うスイッチ役",
    summary: "相手のパスコースを限定しながら走り、前線からチーム全体の守備を始める。",
    strengths: ["プレッシング", "運動量", "背後へのラン"],
    watchFor: ["相手CBへ寄せる角度", "ボールを奪った直後のゴールへの向き"],
    metrics: [
      { label: "決定力", value: 76 },
      { label: "連係", value: 74 },
      { label: "前進", value: 82 },
      { label: "運動量", value: 94 },
      { label: "守備", value: 74 },
    ],
  },
};

function buildPlayers(clubSlug: string, seeds: PlayerSeed[]): Player[] {
  return seeds.map(([slug, nameJa, nameEn, number, position, archetype]) => ({
    slug,
    nameJa,
    nameEn,
    number,
    position,
    archetype,
    clubSlug,
    ...archetypes[archetype],
  }));
}

type ClubSeed = Omit<Club, "players"> & { players: PlayerSeed[] };

const clubSeeds: ClubSeed[] = [
  {
    slug: "arsenal",
    nameJa: "アーセナル",
    nameEn: "Arsenal",
    code: "AR",
    venue: "エミレーツ・スタジアム",
    formation: "4-3-3",
    summary: "ボールを動かしながら相手を押し込み、両サイドとハーフスペースから決定機をつくる。",
    identity: "整った配置と素早い奪い返し",
    watchPoints: ["高い位置で幅を取る", "中央で数的優位をつくる", "失った直後に奪い返す"],
    accent: "#D94A3A",
    players: [
      ["david-raya", "ダビド・ラヤ", "David Raya", 1, "GK", "sweeper"],
      ["william-saliba", "ウィリアム・サリバ", "William Saliba", 2, "DF", "builder"],
      ["gabriel-magalhaes", "ガブリエウ・マガリャンイス", "Gabriel Magalhães", 6, "DF", "stopper"],
      ["declan-rice", "デクラン・ライス", "Declan Rice", 41, "MF", "runner"],
      ["martin-odegaard", "マルティン・ウーデゴール", "Martin Ødegaard", 8, "MF", "creator"],
      ["eberechi-eze", "エベレチ・エゼ", "Eberechi Eze", 10, "MF", "creator"],
      ["bukayo-saka", "ブカヨ・サカ", "Bukayo Saka", 7, "FW", "inside"],
      ["viktor-gyokeres", "ヴィクトル・ギェケレシュ", "Viktor Gyökeres", 14, "FW", "finisher"],
    ],
  },
  {
    slug: "aston-villa",
    nameJa: "アストン・ヴィラ",
    nameEn: "Aston Villa",
    code: "AV",
    venue: "ヴィラ・パーク",
    formation: "4-2-3-1",
    summary: "中盤で相手を引きつけ、縦に速い攻撃と前線の連係で一気にゴールへ向かう。",
    identity: "誘ってから速く前へ出る",
    watchPoints: ["高いDFライン", "10番役の立ち位置", "FWの背後への走り"],
    accent: "#7A3154",
    players: [
      ["emiliano-martinez", "エミリアーノ・マルティネス", "Emiliano Martínez", 23, "GK", "keeper"],
      ["ezri-konsa", "エズリ・コンサ", "Ezri Konsa", 4, "DF", "stopper"],
      ["ian-maatsen", "イアン・マートセン", "Ian Maatsen", 22, "DF", "fullback"],
      ["boubacar-kamara", "ブバカル・カマラ", "Boubacar Kamara", 44, "MF", "anchor"],
      ["youri-tielemans", "ユーリ・ティーレマンス", "Youri Tielemans", 8, "MF", "controller"],
      ["john-mcginn", "ジョン・マッギン", "John McGinn", 7, "MF", "runner"],
      ["morgan-rogers", "モーガン・ロジャーズ", "Morgan Rogers", 27, "FW", "inside"],
      ["ollie-watkins", "オリー・ワトキンス", "Ollie Watkins", 11, "FW", "presser"],
    ],
  },
  {
    slug: "bournemouth",
    nameJa: "ボーンマス",
    nameEn: "AFC Bournemouth",
    code: "BO",
    venue: "ヴァイタリティ・スタジアム",
    formation: "4-2-3-1",
    summary: "前から激しく追い、奪った勢いのまま人数をかけてゴールへ迫る。",
    identity: "強度の高いプレッシング",
    watchPoints: ["前線の追い込み方", "奪った直後の縦パス", "サイドの連続した飛び出し"],
    accent: "#C83232",
    players: [
      ["djorde-petrovic", "ジョルジェ・ペトロヴィッチ", "Djordje Petrovic", 1, "GK", "keeper"],
      ["marcos-senesi", "マルコス・セネシ", "Marcos Senesi", 5, "DF", "builder"],
      ["bafode-diakite", "バフォデ・ディアキテ", "Bafodé Diakité", 18, "DF", "stopper"],
      ["tyler-adams", "タイラー・アダムス", "Tyler Adams", 12, "MF", "anchor"],
      ["alex-scott", "アレックス・スコット", "Alex Scott", 8, "MF", "controller"],
      ["david-brooks", "デイヴィッド・ブルックス", "David Brooks", 7, "MF", "creator"],
      ["justin-kluivert", "ジャスティン・クライファート", "Justin Kluivert", 19, "FW", "inside"],
      ["evanilson", "エヴァニウソン", "Evanilson", 9, "FW", "presser"],
    ],
  },
  {
    slug: "brentford",
    nameJa: "ブレントフォード",
    nameEn: "Brentford",
    code: "BR",
    venue: "Gtechコミュニティ・スタジアム",
    formation: "4-2-3-1",
    summary: "セットプレーと素早い前進を武器に、相手の弱点へ迷わずボールを運ぶ。",
    identity: "合理的で力強いダイレクト攻撃",
    watchPoints: ["ロングボールの次の競り合い", "セットプレーの配置", "両翼の背後への走り"],
    accent: "#D64038",
    players: [
      ["caoimhin-kelleher", "クィービーン・ケレハー", "Caoimhín Kelleher", 1, "GK", "sweeper"],
      ["nathan-collins", "ネイサン・コリンズ", "Nathan Collins", 22, "DF", "builder"],
      ["sepp-van-den-berg", "セップ・ファン・デン・ベルフ", "Sepp van den Berg", 4, "DF", "stopper"],
      ["rico-henry", "リコ・ヘンリー", "Rico Henry", 3, "DF", "fullback"],
      ["jordan-henderson", "ジョーダン・ヘンダーソン", "Jordan Henderson", 6, "MF", "controller"],
      ["mikkel-damsgaard", "ミッケル・ダムスゴー", "Mikkel Damsgaard", 24, "MF", "creator"],
      ["kevin-schade", "ケヴィン・シャーデ", "Kevin Schade", 7, "FW", "winger"],
      ["igor-thiago", "イゴール・チアゴ", "Igor Thiago", 9, "FW", "target"],
    ],
  },
  {
    slug: "brighton",
    nameJa: "ブライトン",
    nameEn: "Brighton & Hove Albion",
    code: "BH",
    venue: "アメリカン・エキスプレス・スタジアム",
    formation: "4-2-3-1",
    summary: "細かな立ち位置の変化で相手の守備を動かし、空いた場所へ勇気を持ってパスを入れる。",
    identity: "位置を変えてプレスを外す",
    watchPoints: ["GKを含めた組み立て", "中盤の立ち位置交換", "両翼の1対1"],
    accent: "#2D72B8",
    players: [
      ["bart-verbruggen", "バルト・フェルブルッヘン", "Bart Verbruggen", 1, "GK", "sweeper"],
      ["jan-paul-van-hecke", "ヤン・ポール・ファン・ヘッケ", "Jan Paul van Hecke", 6, "DF", "builder"],
      ["ferdi-kadioglu", "フェルディ・カディオール", "Ferdi Kadioglu", 24, "DF", "fullback"],
      ["carlos-baleba", "カルロス・バレバ", "Carlos Baleba", 17, "MF", "runner"],
      ["pascal-gross", "パスカル・グロス", "Pascal Groß", 30, "MF", "controller"],
      ["kaoru-mitoma", "三笘 薫", "Kaoru Mitoma", 22, "MF", "winger"],
      ["georginio-rutter", "ジョルジニオ・リュテール", "Georginio Rutter", 10, "FW", "creator"],
      ["yankuba-minteh", "ヤンクバ・ミンテ", "Yankuba Minteh", 11, "FW", "inside"],
    ],
  },
  {
    slug: "chelsea",
    nameJa: "チェルシー",
    nameEn: "Chelsea",
    code: "CH",
    venue: "スタンフォード・ブリッジ",
    formation: "4-2-3-1",
    summary: "技術の高い若い選手が狭い場所でつながり、個の突破と素早い連係で守備を崩す。",
    identity: "中央の創造性と多彩なアタッカー",
    watchPoints: ["右ハーフスペースの連係", "中盤のボール回収", "若い翼の仕掛け"],
    accent: "#2458A6",
    players: [
      ["robert-sanchez", "ロベルト・サンチェス", "Robert Sánchez", 1, "GK", "sweeper"],
      ["levi-colwill", "リーヴァイ・コルウィル", "Levi Colwill", 6, "DF", "builder"],
      ["marc-cucurella", "マルク・ククレジャ", "Marc Cucurella", 3, "DF", "fullback"],
      ["moises-caicedo", "モイセス・カイセド", "Moisés Caicedo", 25, "MF", "anchor"],
      ["enzo-fernandez", "エンソ・フェルナンデス", "Enzo Fernández", 8, "MF", "controller"],
      ["cole-palmer", "コール・パーマー", "Cole Palmer", 10, "MF", "creator"],
      ["estevao", "エステヴァン", "Estêvão", 41, "FW", "winger"],
      ["joao-pedro", "ジョアン・ペドロ", "João Pedro", 20, "FW", "inside"],
    ],
  },
  {
    slug: "coventry-city",
    nameJa: "コヴェントリー・シティ",
    nameEn: "Coventry City",
    code: "CC",
    venue: "コヴェントリー・ビルディング・ソサエティ・アリーナ",
    formation: "4-2-3-1",
    summary: "強い前線と運動量のある中盤を生かし、テンポよくサイドからゴールへ迫る昇格組。",
    identity: "縦への勢いとサイドの推進力",
    watchPoints: ["右サイドの連続攻撃", "中盤のセカンドボール回収", "2人のFWの使い分け"],
    accent: "#4E9FD1",
    players: [
      ["oliver-dovin", "オリヴァー・ドヴィン", "Oliver Dovin", 1, "GK", "keeper"],
      ["bobby-thomas", "ボビー・トーマス", "Bobby Thomas", 4, "DF", "stopper"],
      ["milan-van-ewijk", "ミラン・ファン・エヴァイク", "Milan van Ewijk", 27, "DF", "fullback"],
      ["matt-grimes", "マット・グライムス", "Matt Grimes", 6, "MF", "controller"],
      ["jack-rudoni", "ジャック・ルドーニ", "Jack Rudoni", 5, "MF", "runner"],
      ["tatsuhiro-sakamoto", "坂元 達裕", "Tatsuhiro Sakamoto", 7, "MF", "winger"],
      ["haji-wright", "ハジ・ライト", "Haji Wright", 11, "FW", "inside"],
      ["ellis-simms", "エリス・シムズ", "Ellis Simms", 9, "FW", "target"],
    ],
  },
  {
    slug: "crystal-palace",
    nameJa: "クリスタル・パレス",
    nameEn: "Crystal Palace",
    code: "CP",
    venue: "セルハースト・パーク",
    formation: "3-4-2-1",
    summary: "後方を3人で安定させ、ウイングバックと2列目のスピードを一気に解放する。",
    identity: "堅い守備から鋭いカウンター",
    watchPoints: ["3バックのスライド", "中盤のボール奪取", "2列目の前向きな仕掛け"],
    accent: "#315AA9",
    players: [
      ["dean-henderson", "ディーン・ヘンダーソン", "Dean Henderson", 1, "GK", "keeper"],
      ["maxence-lacroix", "マクサンス・ラクロワ", "Maxence Lacroix", 5, "DF", "stopper"],
      ["chris-richards", "クリス・リチャーズ", "Chris Richards", 26, "DF", "builder"],
      ["tyrick-mitchell", "タイリック・ミッチェル", "Tyrick Mitchell", 3, "DF", "fullback"],
      ["adam-wharton", "アダム・ウォートン", "Adam Wharton", 20, "MF", "controller"],
      ["daichi-kamada", "鎌田 大地", "Daichi Kamada", 18, "MF", "creator"],
      ["ismaila-sarr", "イスマイラ・サール", "Ismaïla Sarr", 7, "FW", "winger"],
      ["jean-philippe-mateta", "ジャン＝フィリップ・マテタ", "Jean-Philippe Mateta", 14, "FW", "target"],
    ],
  },
  {
    slug: "everton",
    nameJa: "エヴァートン",
    nameEn: "Everton",
    code: "EV",
    venue: "ヒル・ディッキンソン・スタジアム",
    formation: "4-2-3-1",
    summary: "身体を張る守備を土台に、サイドと前線の力強さで相手陣へ進む。",
    identity: "粘り強い守備と直接的な前進",
    watchPoints: ["ペナルティーエリアの守り", "右サイドの前進", "FWへの早いボール"],
    accent: "#315AA9",
    players: [
      ["jordan-pickford", "ジョーダン・ピックフォード", "Jordan Pickford", 1, "GK", "sweeper"],
      ["jarrad-branthwaite", "ジャラッド・ブランスウェイト", "Jarrad Branthwaite", 32, "DF", "stopper"],
      ["james-tarkowski", "ジェームズ・ターコウスキ", "James Tarkowski", 6, "DF", "stopper"],
      ["james-garner", "ジェームズ・ガーナー", "James Garner", 37, "MF", "controller"],
      ["idrissa-gueye", "イドリッサ・ゲイェ", "Idrissa Gueye", 27, "MF", "anchor"],
      ["kiernan-dewsbury-hall", "キアナン・デューズバリー＝ホール", "Kiernan Dewsbury-Hall", 22, "MF", "runner"],
      ["iliman-ndiaye", "イリマン・エンディアイ", "Iliman Ndiaye", 10, "FW", "inside"],
      ["beto", "ベト", "Beto", 9, "FW", "target"],
    ],
  },
  {
    slug: "fulham",
    nameJa: "フラム",
    nameEn: "Fulham",
    code: "FU",
    venue: "クレイヴン・コテージ",
    formation: "4-2-3-1",
    summary: "中盤の落ち着きと両サイドの運動量を使い、試合の流れを見ながら攻撃の速度を変える。",
    identity: "経験とバランスの良い前進",
    watchPoints: ["左サイドの重なり", "2列目の立ち位置", "FWへのサポート距離"],
    accent: "#30343A",
    players: [
      ["bernd-leno", "ベルント・レノ", "Bernd Leno", 1, "GK", "keeper"],
      ["joachim-andersen", "ヨアキム・アンデルセン", "Joachim Andersen", 5, "DF", "builder"],
      ["calvin-bassey", "カルヴィン・バッシー", "Calvin Bassey", 3, "DF", "stopper"],
      ["antonee-robinson", "アントニー・ロビンソン", "Antonee Robinson", 33, "DF", "fullback"],
      ["sander-berge", "サンデル・ベルゲ", "Sander Berge", 16, "MF", "anchor"],
      ["emile-smith-rowe", "エミール・スミス・ロウ", "Emile Smith Rowe", 32, "MF", "creator"],
      ["alex-iwobi", "アレックス・イウォビ", "Alex Iwobi", 17, "FW", "runner"],
      ["raul-jimenez", "ラウール・ヒメネス", "Raúl Jiménez", 7, "FW", "target"],
    ],
  },
  {
    slug: "hull-city",
    nameJa: "ハル・シティ",
    nameEn: "Hull City",
    code: "HU",
    venue: "MKMスタジアム",
    formation: "4-2-3-1",
    summary: "守る時間を受け入れながら、前線の強さとセットプレーで試合を動かす昇格組。",
    identity: "耐えて、前線へ素早く届ける",
    watchPoints: ["自陣でのコンパクトさ", "FWへの長いボール", "セットプレーのこぼれ球"],
    accent: "#D37A25",
    players: [
      ["ivor-pandur", "イヴォル・パンドゥル", "Ivor Pandur", 1, "GK", "keeper"],
      ["charlie-hughes", "チャーリー・ヒューズ", "Charlie Hughes", 4, "DF", "builder"],
      ["cody-drameh", "コーディ・ドラメー", "Cody Drameh", 23, "DF", "fullback"],
      ["regan-slater", "リーガン・スレイター", "Regan Slater", 27, "MF", "runner"],
      ["matt-crooks", "マット・クルックス", "Matt Crooks", 10, "MF", "creator"],
      ["abdulkadir-omur", "アブドゥルカディル・オミュル", "Abdülkadir Ömür", 7, "MF", "winger"],
      ["liam-millar", "リアム・ミラー", "Liam Millar", 11, "FW", "winger"],
      ["oli-mcburnie", "オリ・マクバーニー", "Oli McBurnie", 9, "FW", "target"],
    ],
  },
  {
    slug: "ipswich-town",
    nameJa: "イプスウィッチ・タウン",
    nameEn: "Ipswich Town",
    code: "IT",
    venue: "ポートマン・ロード",
    formation: "4-2-3-1",
    summary: "両サイドを大きく使い、前線の連動した動きで相手の守備ラインを押し下げる。",
    identity: "幅と連係を生かす攻撃",
    watchPoints: ["左SBの高い位置", "2列目の入れ替わり", "FWの背後へのラン"],
    accent: "#2D5FA8",
    players: [
      ["alex-palmer", "アレックス・パーマー", "Alex Palmer", 1, "GK", "keeper"],
      ["jacob-greaves", "ジェイコブ・グリーヴス", "Jacob Greaves", 24, "DF", "builder"],
      ["leif-davis", "リーフ・デイヴィス", "Leif Davis", 3, "DF", "fullback"],
      ["dan-neil", "ダン・ニール", "Dan Neil", 6, "MF", "controller"],
      ["jens-cajuste", "イェンス・カユステ", "Jens Cajuste", 12, "MF", "runner"],
      ["conor-chaplin", "コナー・チャップリン", "Conor Chaplin", 10, "MF", "creator"],
      ["jaden-philogene", "ジェイデン・フィロジーン", "Jaden Philogene", 11, "FW", "inside"],
      ["george-hirst", "ジョージ・ハースト", "George Hirst", 9, "FW", "target"],
    ],
  },
  {
    slug: "leeds-united",
    nameJa: "リーズ・ユナイテッド",
    nameEn: "Leeds United",
    code: "LU",
    venue: "エランド・ロード",
    formation: "4-3-3",
    summary: "前へ出る強度とスタジアムの勢いを力に変え、中盤から次々と攻撃へ人数を送る。",
    identity: "高い運動量と縦への推進",
    watchPoints: ["中盤の連続したサポート", "右SBの前進", "前線のプレッシング"],
    accent: "#D5A72B",
    players: [
      ["lucas-perri", "ルーカス・ペリ", "Lucas Perri", 1, "GK", "sweeper"],
      ["joe-rodon", "ジョー・ロドン", "Joe Rodon", 6, "DF", "stopper"],
      ["jayden-bogle", "ジェイデン・ボーグル", "Jayden Bogle", 2, "DF", "fullback"],
      ["ethan-ampadu", "イーサン・アンパドゥ", "Ethan Ampadu", 4, "MF", "anchor"],
      ["ao-tanaka", "田中 碧", "Ao Tanaka", 22, "MF", "controller"],
      ["daniel-james", "ダニエル・ジェームズ", "Daniel James", 7, "MF", "winger"],
      ["wilfried-gnonto", "ウィルフリード・ニョント", "Wilfried Gnonto", 29, "FW", "inside"],
      ["dominic-calvert-lewin", "ドミニク・キャルバート＝ルーウィン", "Dominic Calvert-Lewin", 9, "FW", "target"],
    ],
  },
  {
    slug: "liverpool",
    nameJa: "リヴァプール",
    nameEn: "Liverpool",
    code: "LI",
    venue: "アンフィールド",
    formation: "4-2-3-1",
    summary: "前線の技術とスピードを生かし、ボールを奪った瞬間から複数の選手がゴールへ向かう。",
    identity: "速い切り替えと多彩な前線",
    watchPoints: ["中盤のプレス回避", "右サイドの内外の使い分け", "FW同士の位置交換"],
    accent: "#C83B3B",
    players: [
      ["alisson-becker", "アリソン", "Alisson Becker", 1, "GK", "sweeper"],
      ["virgil-van-dijk", "フィルジル・ファン・ダイク", "Virgil van Dijk", 4, "DF", "builder"],
      ["milos-kerkez", "ミロシュ・ケルケズ", "Milos Kerkez", 6, "DF", "fullback"],
      ["ryan-gravenberch", "ライアン・フラーフェンベルフ", "Ryan Gravenberch", 38, "MF", "runner"],
      ["alexis-mac-allister", "アレクシス・マク・アリステル", "Alexis Mac Allister", 10, "MF", "controller"],
      ["florian-wirtz", "フロリアン・ヴィルツ", "Florian Wirtz", 7, "MF", "creator"],
      ["mohamed-salah", "モハメド・サラー", "Mohamed Salah", 11, "FW", "inside"],
      ["alexander-isak", "アレクサンデル・イサク", "Alexander Isak", 9, "FW", "finisher"],
    ],
  },
  {
    slug: "manchester-city",
    nameJa: "マンチェスター・シティ",
    nameEn: "Manchester City",
    code: "MC",
    venue: "エティハド・スタジアム",
    formation: "4-3-3",
    summary: "相手陣で長くボールを持ち、細かなパスと個の突破で守備のわずかな隙を広げる。",
    identity: "圧倒的な保持と配置",
    watchPoints: ["アンカーを経由する前進", "両WGの1対1", "CFへ届ける最後のパス"],
    accent: "#58A6CF",
    players: [
      ["gianluigi-donnarumma", "ジャンルイジ・ドンナルンマ", "Gianluigi Donnarumma", 25, "GK", "keeper"],
      ["ruben-dias", "ルベン・ディアス", "Rúben Dias", 3, "DF", "stopper"],
      ["josko-gvardiol", "ヨシュコ・グヴァルディオル", "Josko Gvardiol", 24, "DF", "builder"],
      ["rodri", "ロドリ", "Rodri", 16, "MF", "anchor"],
      ["tijjani-reijnders", "タイアニ・ラインデルス", "Tijjani Reijnders", 4, "MF", "runner"],
      ["rayan-cherki", "ラヤン・シェルキ", "Rayan Cherki", 10, "MF", "creator"],
      ["jeremy-doku", "ジェレミー・ドク", "Jérémy Doku", 11, "FW", "winger"],
      ["erling-haaland", "アーリング・ハーランド", "Erling Haaland", 9, "FW", "finisher"],
    ],
  },
  {
    slug: "manchester-united",
    nameJa: "マンチェスター・ユナイテッド",
    nameEn: "Manchester United",
    code: "MU",
    venue: "オールド・トラッフォード",
    formation: "3-4-2-1",
    summary: "3バックを土台に、2人の10番役とウイングバックが前向きに走る瞬間を生かす。",
    identity: "中央の創造性と力強い前進",
    watchPoints: ["WBが押し上がるタイミング", "2人の10番役の距離", "前線からの守備"],
    accent: "#C63B35",
    players: [
      ["senne-lammens", "セネ・ラメンス", "Senne Lammens", 31, "GK", "sweeper"],
      ["matthijs-de-ligt", "マタイス・デ・リフト", "Matthijs de Ligt", 4, "DF", "stopper"],
      ["leny-yoro", "レニー・ヨロ", "Leny Yoro", 15, "DF", "builder"],
      ["patrick-dorgu", "パトリック・ドルグ", "Patrick Dorgu", 13, "DF", "fullback"],
      ["kobbie-mainoo", "コビー・メイヌー", "Kobbie Mainoo", 37, "MF", "controller"],
      ["bruno-fernandes", "ブルーノ・フェルナンデス", "Bruno Fernandes", 8, "MF", "creator"],
      ["bryan-mbeumo", "ブライアン・エンベウモ", "Bryan Mbeumo", 19, "FW", "inside"],
      ["benjamin-sesko", "ベンヤミン・シェシュコ", "Benjamin Sesko", 30, "FW", "finisher"],
    ],
  },
  {
    slug: "newcastle-united",
    nameJa: "ニューカッスル・ユナイテッド",
    nameEn: "Newcastle United",
    code: "NU",
    venue: "セント・ジェームズ・パーク",
    formation: "4-3-3",
    summary: "中盤の強度とスタンドの熱量を背に、ボールを奪ってから力強くゴールへ進む。",
    identity: "中盤の圧力と縦への速さ",
    watchPoints: ["中盤3人のプレス", "左サイドの推進力", "CFを追い越す走り"],
    accent: "#34383F",
    players: [
      ["nick-pope", "ニック・ポープ", "Nick Pope", 1, "GK", "keeper"],
      ["sven-botman", "スヴェン・ボトマン", "Sven Botman", 4, "DF", "builder"],
      ["tino-livramento", "ティノ・リヴラメント", "Tino Livramento", 21, "DF", "fullback"],
      ["sandro-tonali", "サンドロ・トナーリ", "Sandro Tonali", 8, "MF", "controller"],
      ["bruno-guimaraes", "ブルーノ・ギマランイス", "Bruno Guimarães", 39, "MF", "runner"],
      ["anthony-gordon", "アンソニー・ゴードン", "Anthony Gordon", 10, "FW", "presser"],
      ["anthony-elanga", "アンソニー・エランガ", "Anthony Elanga", 20, "FW", "winger"],
      ["nick-woltemade", "ニック・ヴォルテマーデ", "Nick Woltemade", 27, "FW", "target"],
    ],
  },
  {
    slug: "nottingham-forest",
    nameJa: "ノッティンガム・フォレスト",
    nameEn: "Nottingham Forest",
    code: "NF",
    venue: "シティ・グラウンド",
    formation: "4-2-3-1",
    summary: "中央を固く守り、ボールを奪うと前線の速さと10番の判断で一気に相手陣へ出る。",
    identity: "コンパクトな守備と速攻",
    watchPoints: ["CBの対人守備", "10番への最初のパス", "両翼の長いスプリント"],
    accent: "#C53A35",
    players: [
      ["matz-sels", "マッツ・セルス", "Matz Sels", 26, "GK", "keeper"],
      ["murillo", "ムリージョ", "Murillo", 5, "DF", "builder"],
      ["nikola-milenkovic", "ニコラ・ミレンコヴィッチ", "Nikola Milenkovic", 31, "DF", "stopper"],
      ["elliot-anderson", "エリオット・アンダーソン", "Elliot Anderson", 8, "MF", "runner"],
      ["morgan-gibbs-white", "モーガン・ギブス＝ホワイト", "Morgan Gibbs-White", 10, "MF", "creator"],
      ["callum-hudson-odoi", "カラム・ハドソン＝オドイ", "Callum Hudson-Odoi", 7, "FW", "inside"],
      ["dan-ndoye", "ダン・エンドイ", "Dan Ndoye", 14, "FW", "winger"],
      ["igor-jesus", "イゴール・ジェズス", "Igor Jesus", 19, "FW", "presser"],
    ],
  },
  {
    slug: "sunderland",
    nameJa: "サンダーランド",
    nameEn: "Sunderland",
    code: "SU",
    venue: "スタジアム・オブ・ライト",
    formation: "4-3-3",
    summary: "若さと運動量を前面に出し、球際の強さから素早くサイドへ展開する。",
    identity: "若いエネルギーと前向きな守備",
    watchPoints: ["中盤の球際", "奪った後のサイド展開", "CFの守備スイッチ"],
    accent: "#D2463F",
    players: [
      ["robin-roefs", "ロビン・ローフス", "Robin Roefs", 22, "GK", "sweeper"],
      ["dan-ballard", "ダン・バラード", "Dan Ballard", 5, "DF", "stopper"],
      ["reinildo", "レイニウド", "Reinildo", 17, "DF", "fullback"],
      ["habib-diarra", "アビブ・ディアラ", "Habib Diarra", 19, "MF", "runner"],
      ["noah-sadiki", "ノア・サディキ", "Noah Sadiki", 27, "MF", "anchor"],
      ["enzo-le-fee", "エンゾ・ル・フェ", "Enzo Le Fée", 28, "MF", "creator"],
      ["simon-adingra", "シモン・アディングラ", "Simon Adingra", 24, "FW", "winger"],
      ["wilson-isidor", "ウィルソン・イシドール", "Wilson Isidor", 18, "FW", "presser"],
    ],
  },
  {
    slug: "tottenham-hotspur",
    nameJa: "トッテナム・ホットスパー",
    nameEn: "Tottenham Hotspur",
    code: "TO",
    venue: "トッテナム・ホットスパー・スタジアム",
    formation: "4-2-3-1",
    summary: "技術のある2列目が中央でつながり、速いサイドアタッカーとCFへボールを届ける。",
    identity: "2列目の創造性と前線の速度",
    watchPoints: ["中央のポジション交換", "SBの高い位置", "CFへの早いサポート"],
    accent: "#273B63",
    players: [
      ["guglielmo-vicario", "グリエルモ・ヴィカーリオ", "Guglielmo Vicario", 1, "GK", "sweeper"],
      ["cristian-romero", "クリスティアン・ロメロ", "Cristian Romero", 17, "DF", "stopper"],
      ["micky-van-de-ven", "ミッキー・ファン・デ・フェン", "Micky van de Ven", 37, "DF", "builder"],
      ["pedro-porro", "ペドロ・ポロ", "Pedro Porro", 23, "DF", "fullback"],
      ["lucas-bergvall", "ルーカス・ベリヴァル", "Lucas Bergvall", 15, "MF", "runner"],
      ["xavi-simons", "シャビ・シモンズ", "Xavi Simons", 7, "MF", "creator"],
      ["mohammed-kudus", "モハメド・クドゥス", "Mohammed Kudus", 20, "FW", "inside"],
      ["dominic-solanke", "ドミニク・ソランケ", "Dominic Solanke", 19, "FW", "presser"],
    ],
  },
];

export const clubs: Club[] = clubSeeds
  .map((club) => ({ ...club, players: buildPlayers(club.slug, club.players) }))
  .sort((a, b) => a.nameEn.localeCompare(b.nameEn));

export const players: Player[] = clubs.flatMap((club) => club.players);

export function getClub(slug: string) {
  return clubs.find((club) => club.slug === slug);
}

export function getPlayer(slug: string) {
  return players.find((player) => player.slug === slug);
}

export function getPlayerClub(player: Player) {
  return getClub(player.clubSlug);
}

export const positions: Array<{ key: Position; label: string; description: string }> = [
  { key: "GK", label: "GK", description: "ゴールを守る" },
  { key: "DF", label: "DF", description: "攻撃を止める" },
  { key: "MF", label: "MF", description: "試合をつなぐ" },
  { key: "FW", label: "FW", description: "ゴールへ迫る" },
];
