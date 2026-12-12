const shrinesData = [
  {
    id: 'osaka-tenmangu',
    name: '大阪天滿宮',
    region: '大阪',
    location: '大阪市北區',
    badgeBg: 'bg-[#B22D35]',
    hours: {
      precinct: '官方未列固定境內開閉門時間；祭典期間可能調整。',
      office: '授與所固定時段未見官方公布，出發前請洽神社。',
      note: '以官方公告及當日現場資訊為準。'
    },
    deity: { name: '菅原道真公', benefit: '學業、詩文與文化藝術。' },
    intro: '大阪天滿宮前身與奈良時代的大將軍社有關，平安時代奉祀菅原道真公後成為大阪天滿宮。每年天神祭是大阪代表性祭典之一，所在地為大阪市北區。',
    highlights: ['天神祭', '學問之神', '梅花', '合格御守'],
    items: [],
    sources: ['https://osakatemmangu.or.jp/about/', 'https://osakatemmangu.or.jp/keidai/'],
    verifiedOn: '2026-12-10'
  },
  {
    id: 'imamiya-ebisu',
    name: '今宮戎神社',
    region: '大阪',
    location: '大阪市浪速區',
    badgeBg: 'bg-[#C86D2D]',
    hours: {
      precinct: '06:00–17:00；南側側門開至22:00。',
      office: '授與所、神社朱印 09:00–17:00。',
      note: '新年及十日戎期間時段另有安排，請查看官網公告。'
    },
    deity: { name: '事代主神（惠比壽）；另奉天照皇大神、素盞鳴命、月讀命、稚日女命', benefit: '商業繁盛、福德圓滿、漁業豐收。' },
    intro: '相傳創建於飛鳥時代，曾作為四天王寺西方的守護神。今宮戎以每年一月的十日戎與招福竹枝聞名，所在地為大阪市浪速區。',
    highlights: ['十日戎', '招福竹枝', '商業繁盛', '惠比壽護符'],
    items: [],
    sources: ['https://www.imamiya-ebisu.jp/sanpai', 'https://www.imamiya-ebisu.jp/about', 'https://www.imamiya-ebisu.jp/jyuyohin'],
    verifiedOn: '2026-12-11'
  },
  {
    id: 'shitennoji',
    name: '四天王寺',
    region: '大阪',
    location: '大阪市天王寺區',
    badgeBg: 'bg-[#8B3A2B]',
    hours: {
      precinct: '堂宇外參拜可全天進行；中心伽藍與庭園依季節開放，春夏約08:30–16:30、秋冬約08:30–16:00；每月21、22日等例會時段不同。',
      office: '納經、授與品各處受理時間未見統一公告，請依官網參拜案內確認。',
      note: '堂宇開放及例會時段可能變動，請以官網當日公告為準。'
    },
    deity: { name: '金堂本尊救世觀音；聖德太子信仰', benefit: '觀音信仰、消災祈願與諸願成就。' },
    intro: '聖德太子於593年創建，為日本早期佛教寺院之一。四天王寺式伽藍配置保留古代寺院規制特色，所在地為大阪市天王寺區。',
    highlights: ['聖德太子', '四天王寺式伽藍', '中心伽藍', '太子御守'],
    items: [],
    sources: ['https://www.shitennoji.or.jp/report/omamori001', 'https://www.shitennoji.or.jp/admission.html', 'https://www.shitennoji.or.jp/history.html', 'https://www.shitennoji.or.jp/map/kondo.html'],
    verifiedOn: '2026-12-11'
  },
  {
    id: 'hozenji',
    name: '法善寺',
    region: '大阪',
    location: '大阪市中央區',
    badgeBg: 'bg-[#3B6E52]',
    hours: {
      precinct: '官方未公布固定境內開放時段，請依現場狀況參拜。',
      office: '未查得固定授與所時間；御守、御朱印受理情況請現場確認。',
      note: '法善寺位於繁華街區，夜間請保持安靜並遵守現場指引。'
    },
    deity: { name: '西向不動明王（水掛不動尊）', benefit: '消災、心願成就與平安祈願。' },
    intro: '法善寺以水掛不動尊聞名，參拜者向不動明王像灑水祈願，長年累積的苔衣成為境內特色。寺院位於大阪市中央區的法善寺橫丁一帶。',
    highlights: ['水掛不動尊', '苔衣不動明王', '法善寺橫丁', '不動明王守'],
    items: [],
    sources: ['https://osaka-info.jp/zh-Hant-TW/spot/hozenji-yokocho/'],
    verifiedOn: '2026-12-10'
  },
  {
    id: 'namba-yasaka',
    name: '難波八阪神社',
    region: '大阪',
    location: '大阪市浪速區',
    badgeBg: 'bg-[#0F766E]',
    hours: {
      precinct: '每日06:30–17:00。',
      office: '社務所每日09:00–17:00，受理御守、御朱印與御神籤。',
      note: '祭典等情況可能調整，請以當日公告為準。'
    },
    deity: { name: '素盞嗚尊、奇稻田姬命、八柱御子命', benefit: '厄除、疾病退散、良緣與諸願成就。獅子殿象徵吞噬厄運、呼喚好運，常見祈願包括考試合格、事業業績提升與財運。' },
    intro: '難波八阪神社位於大阪市浪速區，最具特色的是高約12公尺的巨大獅子殿。張口獅子象徵吞噬厄運、呼喚好運；境內另有稻荷社、三寶荒神社等小社，承載商業繁盛、防火除厄等信仰。',
    highlights: ['高約12公尺獅子殿', '吞噬厄運・呼喚好運', '考試合格・事業業績提升・財運', '稻荷社（商業繁盛）', '三寶荒神社（防火除厄）', '獅子頭御守'],
    items: [],
    sources: ['https://nambayasaka.jp/?page_id=6', 'https://nambayasaka.jp/?page_id=19'],
    verifiedOn: '2026-12-10'
  },
  {
    id: 'tsuyuten',
    name: '露天神社（阿初天神）',
    region: '大阪',
    location: '大阪市北區',
    badgeBg: 'bg-[#DB2777]',
    hours: {
      precinct: '境內開放時間依官方參拜案內及祭典公告為準。',
      office: '護符、朱印授與時間請依官方最新公告確認。',
      note: '官網公告限定授與品及祭典時段，訪前建議查看。'
    },
    deity: { name: '少彥名大神、大己貴大神、天照皇大神、豐受姬大神、菅原道真公', benefit: '病癒、醫藥、商業繁盛、五穀豐收、學業與結緣。' },
    intro: '正式名稱為露天神社，因近松門左衛門《曾根崎心中》的故事與女主角阿初而廣為人知。神社位於大阪市北區曾根崎，常被稱為「お初天神」。',
    highlights: ['曾根崎心中', '阿初與德兵衛', '良緣祈願', '戀愛籤'],
    items: [],
    sources: ['https://tuyutenjin.com/omamori/', 'https://tuyutenjin.com/wp/ommamori02/', 'https://tuyutenjin.com/visiting/', 'https://tuyutenjin.com/'],
    verifiedOn: '2026-12-11'
  },
  {
    id: 'hokoku',
    name: '豐國神社（大阪城）',
    region: '大阪',
    location: '大阪城公園',
    badgeBg: 'bg-[#B45309]',
    hours: {
      precinct: '官方網站未列固定開閉門時刻；依大阪城公園與現場公告參拜。',
      office: '授與所時間未見官方固定公告，請於參拜前確認。',
      note: '祭典與神事期間可能調整。'
    },
    deity: { name: '豐臣秀吉公', benefit: '出世、開運與事業成功。' },
    intro: '神社鎮座於大阪城公園內，祭祀豐臣秀吉公，並以「出世開運」信仰聞名。境內可見秀吉公像，所在地為大阪市中央區。',
    highlights: ['大阪城公園', '豐臣秀吉公', '出世開運', '葫蘆護符'],
    items: [],
    sources: ['https://www.osaka-hokokujinja.org/yuisyo/', 'https://www.osaka-hokokujinja.org/precincts/', 'https://www.osaka-hokokujinja.org/omamori/'],
    verifiedOn: '2026-12-11'
  },
  {
    id: 'aizendo',
    name: '愛染堂 勝鬘院',
    region: '大阪',
    location: '大阪市天王寺區',
    badgeBg: 'bg-[#BE185D]',
    hours: {
      precinct: '官方未列固定境內開放時間，請依當日公告或電話確認。',
      office: '官網列電話受理約09:30–16:00；此為電話時間，授與所時段未另行明示。',
      note: '重要文化財多寶塔及御開帳另有開放安排。'
    },
    deity: { name: '愛染明王', benefit: '良緣、夫婦和合、商業繁盛。' },
    intro: '相傳由聖德太子於593年創建，是大阪著名古剎之一。境內多寶塔為重要文化財，愛染祭與「愛染桂」良緣傳說廣為人知，所在地為大阪市天王寺區。',
    highlights: ['愛染明王', '愛染祭', '愛染桂', '良緣御守'],
    items: [],
    sources: ['https://www.aizendo.com/goods.htm', 'https://www.aizendo.com/', 'https://www.aizendo.com/history.htm', 'https://www.aizendo.com/properties.htm'],
    verifiedOn: '2026-12-11'
  },
  {
    id: 'sanko',
    name: '三光神社（真田丸遺址）',
    region: '大阪',
    location: '大阪市天王寺區',
    badgeBg: 'bg-[#991B1B]',
    hours: {
      precinct: '官方未公布境內固定開閉門時間，請依現場狀況參拜。',
      office: '社務所：平日09:00–15:00；週末及國定假日09:00–16:00。',
      note: '真田祭典及真田地道開放日期另有安排。'
    },
    deity: { name: '天照大神、月讀尊、素盞嗚尊', benefit: '開運、守護與健康祈願。' },
    intro: '神社鎮座於真田山，因與大阪冬之陣的真田丸傳說及「真田地道」相連而知名。每年舉辦真田祭典，所在地為大阪市天王寺區。',
    highlights: ['真田丸傳說', '真田地道', '六文錢', '勝利護符'],
    items: [],
    sources: ['https://www.sankoujinja.com/', 'https://www.sankoujinja.com/sanadamaru.html', 'https://www.sankoujinja.com/goods.html'],
    verifiedOn: '2026-12-11'
  },
  {
    id: 'katsuoji',
    name: '勝尾寺',
    region: '大阪',
    location: '大阪府箕面市',
    badgeBg: 'bg-[#B91C1C]',
    hours: {
      precinct: '依日期、季節及活動公告開放；請以官方參拜資訊／入山預約頁為準。',
      office: '授與所及納經受理時間依當日入山時段調整，出發前請查官方公告。',
      note: '有入山門票與預約／交通規定，請先查看官方最新資訊。'
    },
    deity: { name: '十一面千手觀世音菩薩', benefit: '勝運、願望成就與人生各種挑戰。' },
    intro: '勝尾寺以祈求「勝運」聞名，境內遍布奉納的勝達摩，呈現信眾祈願與還願文化。寺院位於大阪府箕面市山區。',
    highlights: ['勝運達摩', '勝ちダルマ', '達摩籤', '勝運祈願'],
    items: [],
    sources: ['https://katsuo-ji.or.jp/'],
    verifiedOn: '2026-12-10'
  },
  {
    id: 'shimogamo',
    name: '下鴨神社',
    region: '京都',
    location: '京都市左京區',
    badgeBg: 'bg-[#2E6B5E]',
    hours: {
      precinct: '樓門內06:30開門、17:00閉門；祭典等情況可能變更。',
      office: '授與所固定時間未在所查官方頁面明示，請依當日公告確認。',
      note: '河合社開閉門時段不同，請參考下方河合神社資料。'
    },
    deity: { name: '賀茂建角身命、玉依媛命', benefit: '守護京都、良緣、安產與導引祈願。' },
    intro: '正式名稱為賀茂御祖神社，為世界文化遺產，鎮座於京都市左京區的糺之森。相傳創建年代久遠，兩座本殿分別奉祀賀茂建角身命與玉依媛命。',
    highlights: ['世界文化遺產', '糺之森', '蕾絲御守', '媛守'],
    items: [],
    sources: ['https://www.shimogamo-jinja.or.jp/zh/omamori', 'https://www.shimogamo-jinja.or.jp/omamori', 'https://www.shimogamo-jinja.or.jp/', 'https://www.shimogamo-jinja.or.jp/about'],
    verifiedOn: '2026-12-11'
  },
  {
    id: 'kawai',
    name: '河合神社',
    region: '京都',
    location: '京都市左京區（下鴨神社境內）',
    badgeBg: 'bg-[#A84A78]',
    hours: {
      precinct: '河合社06:30開門、16:30閉門；祭典等情況可能變更。',
      office: '授與所時間未在所查官方頁面明示；鏡繪馬與御守請於開門時段內現場確認。',
      note: '河合社為下鴨神社境內攝社，閉門時間早於樓門內其他區域。'
    },
    deity: { name: '玉依媛命', benefit: '女性守護、美麗祈願與安產。' },
    intro: '下鴨神社的攝社，祭祀被信仰為美麗之神的玉依媛命。境內以可用自己的化妝品為鏡繪馬妝點的「鏡繪馬」聞名，所在地為京都市左京區。',
    highlights: ['鏡繪馬', '美麗祈願', '美鏡守', '鴨長明方丈庵'],
    items: [],
    sources: ['https://www.shimogamo-jinja.or.jp/bireikigan', 'https://www.shimogamo-jinja.or.jp/'],
    verifiedOn: '2026-12-10'
  },
  {
    id: 'fushimi-inari',
    name: '伏見稻荷大社',
    region: '京都',
    location: '京都市伏見區',
    badgeBg: 'bg-[#D94E28]',
    hours: {
      precinct: '境內參拜可全天進行；稻荷山路線及設施請遵從現場安全公告。',
      office: '御守／御朱印／祈禱受理通常約08:30–16:30。',
      note: '實際受理時間視當日與祭典調整；夜間登山前請確認官方安全與步道資訊。'
    },
    deity: { name: '稻荷大神（主祭神：宇迦之御魂大神）', benefit: '五穀豐收、商業繁盛、家內安全與諸願成就。' },
    intro: '伏見稻荷大社是全國稻荷信仰的總本宮，傳說於711年鎮座。稻荷山千本鳥居與狐狸奉納文化聞名於世，所在地為京都市伏見區。',
    highlights: ['千本鳥居', '稻荷山', '白狐繪馬', '商業繁盛御守'],
    items: [],
    sources: ['https://inari.jp/about/', 'https://inari.jp/about/saijin/', 'https://inari.jp/grace/omamori/'],
    verifiedOn: '2026-12-10'
  },
  {
    id: 'yasaka',
    name: '祇園八坂神社',
    region: '京都',
    location: '京都市東山區',
    badgeBg: 'bg-[#2B4C7E]',
    hours: {
      precinct: '境內參拜可進行；祭典及特別行事請依官方公告。',
      office: '官網列社務所受理09:00–17:00；授與品、御朱印受理請以現場公告為準。',
      note: '祇園祭等大型祭典期間，境內人流及受理方式可能不同。'
    },
    deity: { name: '素戔嗚尊、櫛稻田姬命、八柱御子神', benefit: '疫病退散、除厄與良緣祈願。' },
    intro: '八坂神社是祇園信仰的重要中心，社傳鎮座早於平安京遷都。每年祇園祭是京都代表性祭典，所在地為京都市東山區祇園。',
    highlights: ['祇園祭', '祇園造本殿', '美御前社', '美麗護符／結緣護符'],
    items: [],
    sources: ['https://www.yasaka-jinja.or.jp/about/', 'https://www.yasaka-jinja.or.jp/sanpai/', 'https://www.yasaka-jinja.or.jp/prize_all/'],
    verifiedOn: '2026-12-11'
  },
  {
    id: 'kiyomizudera',
    name: '清水寺',
    region: '京都',
    location: '京都市東山區',
    badgeBg: 'bg-[#1D4ED8]',
    hours: {
      precinct: '06:00開門、18:00閉門；7、8月延至18:30。春、夏、秋夜間特別拝觀期間另行公告。',
      office: '御守授與所、納經所約08:00起開始受理；結束時間依當日拝觀及授與所公告。',
      note: '夜間特別拝觀期間及法會日期可能調整。'
    },
    deity: { name: '十一面千手觀世音菩薩', benefit: '大慈大悲、消災、良緣與諸願成就。' },
    intro: '清水寺以懸造的本堂與清水舞台聞名，為古都京都文化財的一部分。寺院奉祀十一面千手觀音，所在地為京都市東山區音羽山。',
    highlights: ['清水舞台', '音羽瀑布', '十一面千手觀音', '隨求櫻鈴'],
    items: [],
    sources: ['https://www.kiyomizudera.or.jp/news/open-hour.php', 'https://www.kiyomizudera.or.jp/pray.php', 'https://www.kiyomizudera.or.jp/history.php'],
    verifiedOn: '2026-12-10'
  },
  {
    id: 'ikuta',
    name: '生田神社',
    region: '神戶',
    location: '神戶市中央區',
    badgeBg: 'bg-[#C43B64]',
    hours: {
      precinct: '境內開閉門固定時段未在所查官方頁面明示，請依官方公告確認。',
      office: '授與所固定時段未在所查官方頁面明示；御朱印與授與品可能分時受理。',
      note: '祭典及年末年始時段會有變動。'
    },
    deity: { name: '稚日女尊', benefit: '良緣、家運昌隆、夫婦和合與萬物成長。' },
    intro: '生田神社是神戶市中心的古社，主祭神稚日女尊相傳為織布之神。由「織絲成布」引申出結緣信仰，所在地為神戶市中央區。',
    highlights: ['生田之森', '水占籤', '結緣守「たまき」', '生田神社御朱印'],
    items: [],
    sources: ['https://ikutajinja.or.jp/', 'https://ikutajinja.or.jp/amulet/', 'https://ikutajinja.or.jp/love-come-true/'],
    verifiedOn: '2026-12-10'
  },
  {
    id: 'himeji-gokoku',
    name: '姬路護國神社',
    region: '姬路',
    location: '姬路市本町（姬路城旁）',
    badgeBg: 'bg-[#475569]',
    hours: {
      precinct: '官方網站未列固定境內開閉門時間，請依現場及祭典公告。',
      office: '授與所固定時段未在所查官方頁面明示，建議先電話確認。',
      note: '祭典與祈禱受理時間可能不同。'
    },
    deity: { name: '兵庫縣西南部出身的護國英靈（56,988柱）', benefit: '追悼英靈、祈願國土與地方安寧。' },
    intro: '姬路護國神社奉祀兵庫縣西南部出身、為國殉難的英靈，於昭和13年鎮座。神社位於姬路城前，所在地為姬路市本町。',
    highlights: ['姬路城旁', '英靈奉祀', '勝運守', '季節限定御朱印'],
    items: [],
    sources: ['https://www.himeji-gokoku.jp/about/', 'https://www.himeji-gokoku.jp/access/', 'https://www.himeji-gokoku.jp/news/'],
    verifiedOn: '2026-12-10'
  }
];
