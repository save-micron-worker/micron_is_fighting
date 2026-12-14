// 2026 全球「不間斷連續絕食」抗議排行資料集（已核實公開紀錄）
// 更新日期：2026 年 12 月 13 日
// 嚴格篩選標準：僅收錄 2026 年「連續多日、不間斷（Without Stop）」之絕食抗議；
// 明確排除每週固定一天之間歇式絕食（如伊朗週二反死刑）、單日 24 小時象徵性絕食與口頭威脅。
// 預設排序規則：第一順位「目前持續進行中優先」，第二順位「最長連續絕食天數（由長至短）」。

const HS_META = {
  lastUpdated: "2026 年 12 月 14 日",
  coveragePeriod: "2026 年 1 月 1 日 – 12 月 14 日",
  methodologySummary:
    "本排行僅收錄 2026 年度公開可查證之「連續多日、不間斷（Without Stop）」絕食抗議，明確排除每週一次之間歇式絕食（如伊朗週二反死刑）與單日 24 小時象徵性絕食。預設排序採雙重順位：① 截至 2026/12/14 仍持續進行中且未停止者列為最優先；② 同狀態內依「已核實最長連續絕食天數」由長至短排列。"
};

const HS_COUNTRIES = [
  {
    id: "united-states",
    country: "美國",
    countryEn: "United States",
    region: "北美",
    status: "進行中",
    isOngoing: true,
    continuousDays: 17,
    durationDisplay: "17+ 天（進行中）",
    durationNote: "11/23 起跨州連波（路易斯安那拘留者已達 17+ 天；紐澤西 12/2 起 13 天；全年稍早另有 30 天連續絕食案）",
    documentedCount: 16,
    countDisplay: "16+ 處拘留設施",
    category: "移民拘留",
    estParticipants: 300,
    estParticipantsLabel: "數百名被拘留者（11–12 月跨州波及 8–10+ 處設施）",
    primaryDrivers: "長期任意拘留、醫療疏失、飲食衛生惡劣、交保遭拒",
    isTaiwan: false,
    summary:
      "美國 2026 年底爆發跨州 ICE 移民拘留設施連續絕食潮：路易斯安那州 River Correctional 等監所自 11 月 23 日起絕食，古巴籍尋求庇護者 Henry Medina 等人已連續拒食達 16 天（體重驟減約 30 磅）；紐澤西州 Delaney Hall 至少 80 人亦自 12 月 2 日起展開連續絕食。全年累計至少 16 處設施爆發行動（包含稍早喬治亞州與 Delaney Hall 的 30 天連續絕食）。",
    incidents: [
      {
        title: "路易斯安那等州 ICE 拘留中心連續絕食潮（進行中）",
        date: "2026 年 11 月 23 日 – 進行中（已達 16+ 天）",
        location: "路易斯安那（River / Winn / Jackson Parish）、德州、維吉尼亞、威斯康辛",
        details:
          "70–80 名以上被拘留者自 11/23 起拒食，組織者 Henry Medina 連續絕食達 16 天；家屬與團體通報遭移監隔離與辣椒水施壓，抗爭持續跨州擴散。"
      },
      {
        title: "紐澤西 Delaney Hall 80+ 人集體連續絕食（進行中）",
        date: "2026 年 12 月 2 日 – 進行中（已達 12 天）",
        location: "紐澤西州紐華克 Delaney Hall 拘留中心",
        details: "在 ACLU 提起集體訴訟後，至少 80 名移民發起連續靜默與絕食抗議，要求改善醫療與不安全環境。"
      },
      {
        title: "2026 上半年 30 天連續絕食紀錄（已結束）",
        date: "2026 年 5–6 月及年初",
        location: "紐澤西 Delaney Hall、喬治亞州移民拘留所",
        details: "今年稍早 Delaney Hall 與喬治亞州俄籍尋求庇護者均曾爆發歷時約 30 天的不間斷絕食。"
      }
    ],
    sources: ["The Guardian", "Detention Watch Network", "Washington Post", "Aspen Public Radio", "Verite News", "WHRO"]
  },
  {
    id: "taiwan",
    country: "台灣（本案）",
    countryEn: "Taiwan",
    region: "亞太",
    status: "已結束（滿 7 天）",
    isOngoing: false,
    continuousDays: 7,
    durationDisplay: "滿 7 天（168:00:00）",
    durationNote: "2026/12/07 10:00 – 2026/12/14 10:00（累計滿 7 天／168 小時，本頁計時已停止）",
    documentedCount: 1,
    countDisplay: "1 起工會連續絕食",
    category: "勞工與政治",
    estParticipants: 2,
    estParticipantsLabel: "2 名工會幹部絕食（背後獲 8,817 名跨廠連署、台中 4,822 票逾 98% 反對 10/21 方案）",
    primaryDrivers: "核發關係企業工會（關工）立案證書、獎金公式透明化、刪除 8+2 年禁罷工和平義務條款",
    isTaiwan: true,
    summary:
      "台灣美光桃園工會理事長林哲瑞與工會代表自 2026 年 12 月 7 日上午 10 時起於桃園市政府前展開不間斷絕食抗議，至 12 月 14 日上午 10 時滿 168 小時（7 天）後，於台北美國商會前召開記者會正式宣告結束絕食，並向美國商會與 AIT 提出「美光勞資協商四大問題」（呼應 USTR 301 調查）、公布台中廠 4,822 票（98.2%）反對 10/21 方案，全力備戰 12/18 第四次勞資調解。",
    incidents: [
      {
        title: "台灣美光桃園工會幹部 168 小時（滿 7 天）連續絕食（12/14 宣告結束）",
        date: "2026 年 12 月 7 日 10:00 – 12 月 14 日 10:00（滿 7 天／168 小時）",
        location: "台灣桃園市政府前廣場（12/14 台北美國商會前宣告結束）",
        details:
          "雖經濟部已讀不回破千小時、桃市府尚未核發關工證書，工會仍於滿 168 小時後宣布結束絕食以展現善意，同步公布台中廠 4,907 人投票中 4,822 票（98.2%）反對 10/21 方案，全力備戰 12/18 第四次調解。"
      }
    ],
    sources: ["電子業產業工會／桃市產總 12/14 記者會聲明", "中央廣播電台（RTI）", "鏡週刊", "自由時報（LTN）", "公民行動影音紀錄資料庫"]
  },
  {
    id: "nepal",
    country: "尼泊爾",
    countryEn: "Nepal",
    region: "亞太",
    status: "進行中",
    isOngoing: true,
    continuousDays: 4,
    durationDisplay: "第 4 天（進行中）",
    durationNote: "第 26 次絕食自 2026/12/11 15:00 正式啟動（11 月初曾完成第 25 次絕食）",
    documentedCount: 2,
    countDisplay: "2 起連續絕食行動",
    category: "教育與公民改革",
    estParticipants: 20,
    estParticipantsLabel: "Dr. Govinda KC ＋ 丹加地醫科大學學生團體",
    primaryDrivers: "落實醫學教育改革協議、反貪腐與大學法規審查",
    isTaiwan: false,
    summary:
      "知名骨科醫師與醫改倡議者 Dr. Govinda KC 在 11 月 7 日簽署協議結束第 25 次絕食後，因不滿政府延宕落實，於 2026 年 12 月 11 日下午 3 時在 Bardibas 正式展開第 26 次不間斷無限期絕食，截至 12 月 13 日已進入第 3 天。",
    incidents: [
      {
        title: "Dr. Govinda KC 第 26 次無限期絕食（進行中）",
        date: "2026 年 12 月 11 日 15:00 – 進行中（第 3 天）",
        location: "尼泊爾馬霍塔里縣 Bardibas",
        details: "雖經教育部公開呼籲暫緩，仍正式展開第 26 次不間斷絕食，要求政府完全履行第 24、25 次絕食協議並遵守醫科大學設立標準。"
      },
      {
        title: "第 25 次醫改絕食與丹加地學生絕食（已結束）",
        date: "2026 年 11 月初",
        location: "尼泊爾／丹加地（Dhangadhi）",
        details: "11 月 7 日簽署六點協議後落幕；同期當地學生亦曾為醫科大學運作展開連續絕食。"
      }
    ],
    sources: ["OnlineKhabar", "Kathmandu Post", "Hamro Patro", "The Rising Nepal"]
  },
  {
    id: "greece",
    country: "希臘",
    countryEn: "Greece",
    region: "歐洲與歐亞",
    status: "已結束",
    isOngoing: false,
    continuousDays: 140,
    durationDisplay: "約 140 天",
    durationNote: "2026/2/5 – 6 月底（2026 全球已核實最長連續單一絕食）",
    documentedCount: 1,
    countDisplay: "1 起超長期社區絕食",
    category: "居住正義與公民",
    estParticipants: 2,
    estParticipantsLabel: "2 名核心絕食者（代表逾 400 名住戶）",
    primaryDrivers: "反對歷史社會住宅迫遷、難民與弱勢居住權",
    isTaiwan: false,
    summary:
      "2026 年全球已核實持續時間最長的不間斷絕食發生在希臘雅典：行動者 Aristotelis Chantzis 為捍衛收容逾 400 名弱勢與難民的 Prosfygika 歷史社區，自 2 月 5 日起連續絕食近 140 天並一度命危住院，直至 6 月底雅典市議會決議凍結迫遷開發合約才中止。",
    incidents: [
      {
        title: "雅典 Prosfygika 歷史社區反迫遷連續絕食",
        date: "2026 年 2 月 5 日 – 6 月底（近 140 天）",
        location: "希臘雅典",
        details: "Aristotelis Chantzis 連續絕食近 140 天（Suzon Doppagne 於 5/1 加入聲援），直到市政府凍結迫遷與都更合約後宣告停止。"
      }
    ],
    sources: ["Unicorn Riot", "歐洲左翼黨（Party of the European Left）"]
  },
  {
    id: "united-kingdom",
    country: "英國",
    countryEn: "United Kingdom",
    region: "歐洲與歐亞",
    status: "已結束",
    isOngoing: false,
    continuousDays: 73,
    durationDisplay: "70+ 天（最長 73 天）",
    durationNote: "2025/11 月底 – 2026/1 月中旬（1981 年以來英國最大監所絕食）",
    documentedCount: 1,
    countDisplay: "1 起 8 人監所絕食",
    category: "監獄與人權",
    estParticipants: 8,
    estParticipantsLabel: "8 名羈押中抗議者",
    primaryDrivers: "長期審前羈押、監所醫療照護、英國國防採購合約",
    isTaiwan: false,
    summary:
      "8 名因抗議以色列軍工企業 Elbit Systems UK 而遭羈押的社運人士自 2025 年 11 月底起在獄中不間斷絕食至 2026 年 1 月中旬，其中 Heba Muraisi 與 Kamran Ahmed 等人連續絕食超過 70 天，於合約與獄政照護獲得回應後結束。",
    incidents: [
      {
        title: "「Prisoners for Palestine」羈押連續絕食",
        date: "2025 年 11 月 – 2026 年 1 月中旬（60–73 天）",
        location: "英國多處羈押監所",
        details: "8 名在押者連續絕食抗議長期羈押與國防合約，在英國政府未授予 20 億英鎊合約且獄方回應醫療訴求後結束。"
      }
    ],
    sources: ["The Guardian", "CNN", "聯合國人權高專辦（UN OHCHR）", "CTV News"]
  },
  {
    id: "tunisia",
    country: "突尼西亞",
    countryEn: "Tunisia",
    region: "中東與北非",
    status: "已結束",
    isOngoing: false,
    continuousDays: 45,
    durationDisplay: "數週至 45 天（多人送醫）",
    durationNote: "2026 年中 – 9 月（多名社運與在押人士健康危急住院）",
    documentedCount: 3,
    countDisplay: "3 起在押連續絕食",
    category: "監獄與人權",
    estParticipants: 15,
    estParticipantsLabel: "10+ 名社運人士、政治犯與記者",
    primaryDrivers: "審前羈押濫用、危害國安密謀案判決、新聞言論自由",
    isTaiwan: false,
    summary:
      "突尼西亞 2026 年出現多起長期連續在押絕食，包含「Sumud 4」加薩聲援船隊組織者抗議審前羈押至 9 月多人健康急遽惡化送醫，以及反對派政治犯與記者 Zied el-Heni 之獄中絕食。",
    incidents: [
      {
        title: "「Sumud 4」社運組織者長期連續絕食",
        date: "2026 年中 – 9 月",
        location: "突尼西亞拘留設施",
        details: "Wael Naouar、Ghassen Boughdiri 等人長期拒食抗議審前羈押，多人送醫急救。"
      },
      {
        title: "政治犯集團案與記者 Zied el-Heni 獄中絕食",
        date: "2026 年",
        location: "突尼西亞監獄",
        details: "在押反對派、律師與記者抗議隔離關押及言論定罪。"
      }
    ],
    sources: ["The New Arab", "國際特赦組織（Amnesty International）", "保護記者委員會（CPJ）"]
  },
  {
    id: "thailand",
    country: "泰國",
    countryEn: "Thailand",
    region: "亞太",
    status: "已結束",
    isOngoing: false,
    continuousDays: 40,
    durationDisplay: "40 天",
    durationNote: "2026/11/2 – 12/12（期間一度斷水並轉入加護病房）",
    documentedCount: 1,
    countDisplay: "1 起政治犯絕食",
    category: "監獄與人權",
    estParticipants: 1,
    estParticipantsLabel: "1 名在押民主運動者",
    primaryDrivers: "上訴期間憲法交保權、抗議刑法第 112 條（冒犯君主罪）判決",
    isTaiwan: false,
    summary:
      "26 歲泰國民主運動者 Wanwalee 'Tee Phayao' Thammasatya 因冒犯君主罪判刑且交保屢遭駁回，自 2026 年 11 月 2 日起連續絕食 40 天，期間一度拒水、簽署放棄急救並轉進 ICU，最終於 12 月 12 日因家屬憂心健康而停止絕食。",
    incidents: [
      {
        title: "Wanwalee 'Tee Phayao' Thammasatya 40 天獄中連續絕食",
        date: "2026 年 11 月 2 日 – 12 月 12 日（40 天）",
        location: "泰國監獄／醫院加護病房",
        details: "連續絕食 40 天爭取上訴期間交保權，12 月 12 日正式結束絕食。"
      }
    ],
    sources: ["人權觀察（Human Rights Watch）", "曼谷郵報（Bangkok Post）", "The Star"]
  },
  {
    id: "india",
    country: "印度",
    countryEn: "India",
    region: "亞太",
    status: "已結束",
    isOngoing: false,
    continuousDays: 26,
    durationDisplay: "26 天",
    durationNote: "2026/6/28 – 7/24（獲國會究責書面承諾後落幕）",
    documentedCount: 1,
    countDisplay: "1 起全國關注絕食",
    category: "教育與公民改革",
    estParticipants: 1,
    estParticipantsLabel: "1 名核心絕食者 ＋ 全國學生聲援集會",
    primaryDrivers: "NEET-UG 全國大考洩題舞弊、教育改革問責、撤銷學生抗議控訴",
    isTaiwan: false,
    summary:
      "知名教育與環保倡議者 Sonam Wangchuk 於 2026 年 6 月 28 日在新德里 Jantar Mantar 展開 26 天不間斷絕食，聲援反對大考洩題舞弊的青年學生，於 7 月 24 日取得政府書面保證後結束。",
    incidents: [
      {
        title: "Sonam Wangchuk 新德里 Jantar Mantar 26 天連續絕食",
        date: "2026 年 6 月 28 日 – 7 月 24 日（26 天）",
        location: "印度新德里 Jantar Mantar",
        details: "26 天不間斷絕食，促使官方承諾送交國會問責且不起訴抗議學生。"
      }
    ],
    sources: ["The Guardian", "NDTV"]
  },
  {
    id: "venezuela",
    country: "委內瑞拉",
    countryEn: "Venezuela",
    region: "拉丁美洲",
    status: "已結束",
    isOngoing: false,
    continuousDays: 14,
    durationDisplay: "約 14 天（多日至數週）",
    durationNote: "2026 年 2 月底起（逾 200 名政治犯集體連續絕食）",
    documentedCount: 2,
    countDisplay: "2 起集體監獄絕食",
    category: "監獄與人權",
    estParticipants: 220,
    estParticipantsLabel: "逾 200 名政治犯 ＋ 遭拘禁軍職人員",
    primaryDrivers: "特赦法適用範圍受限、政治犯釋放、監獄環境惡化",
    isTaiwan: false,
    summary:
      "2026 年 2 月底起，超過 200 名政治犯（含外籍人士）在 Rodeo I 等監獄展開集體連續絕食，要求擴大特赦落實釋放；另有多名在押軍職人員亦針對監獄條件絕食至體力不支為止。",
    incidents: [
      {
        title: "Rodeo I 監獄逾 200 名政治犯集體連續絕食",
        date: "2026 年 2 月底",
        location: "Rodeo I 監獄及周邊拘留中心",
        details: "抗議特赦條款限制過嚴，集體連續拒食要求全面釋放。"
      },
      {
        title: "在押軍職人員連續絕食",
        date: "2026 年",
        location: "軍事拘留設施",
        details: "抗議拘留處遇惡化，後因健康危急停止。"
      }
    ],
    sources: ["海峽時報（The Straits Times）", "區域安全與人權監測報告"]
  },
  {
    id: "canada",
    country: "加拿大",
    countryEn: "Canada",
    region: "北美",
    status: "已結束",
    isOngoing: false,
    continuousDays: 14,
    durationDisplay: "約 14 天（數日至數週）",
    durationNote: "2026 年中（卡加利國際畢業生 PGWP 抗爭）",
    documentedCount: 2,
    countDisplay: "2 起連續絕食行動",
    category: "移民與政策",
    estParticipants: 30,
    estParticipantsLabel: "數十名國際畢業生與個別醫療倡議者",
    primaryDrivers: "畢業後工作簽證（PGWP）大批遭拒、醫療照護缺口",
    isTaiwan: false,
    summary:
      "2026 年中，加拿大卡加利國際畢業生（如 Portage College 合作學程學生）因畢業後工作簽證遭聯邦移民部大量駁回而發起多日連續絕食抗爭。",
    incidents: [
      {
        title: "卡加利國際畢業生 PGWP 工簽連續絕食",
        date: "2026 年中",
        location: "亞伯達省卡加利",
        details: "國際畢業生連續絕食靜坐抗議 IRCC 大批駁回畢業後工簽申請。"
      }
    ],
    sources: ["Immigration News Canada", "Juno News"]
  },
  {
    id: "south-korea",
    country: "南韓",
    countryEn: "South Korea",
    region: "亞太",
    status: "已結束",
    isOngoing: false,
    continuousDays: 10,
    durationDisplay: "10 天",
    durationNote: "2026/11 月底 – 12/9（體重驟降 13 公斤後中止）",
    documentedCount: 1,
    countDisplay: "1 起國會政治絕食",
    category: "教育與公民改革",
    estParticipants: 1,
    estParticipantsLabel: "1 名國會議員",
    primaryDrivers: "捍衛司法獨立、反對彈劾大法院院長曹喜大",
    isTaiwan: false,
    summary:
      "南韓改革新黨議員李基仁（Lee Ki-in）於首爾國會主樓前帳篷連續絕食 10 天，抗議執政陣營推動彈劾大法院院長曹喜大；因體重驟降 13 公斤、健康急遽惡化，於 12 月 9 日停止絕食轉為全國連署。",
    incidents: [
      {
        title: "國會議員李基仁 10 天國會前連續絕食",
        date: "2026 年 11 月底 – 12 月 9 日（10 天）",
        location: "南韓首爾國會主樓前",
        details: "連續絕食 10 天抗議彈劾最高法院院長，減重 13 公斤後於 12/9 結束。"
      }
    ],
    sources: ["朝鮮日報（Chosun Ilbo）", "每日經濟新聞（MK）"]
  },
  {
    id: "spain",
    country: "西班牙",
    countryEn: "Spain",
    region: "歐洲與歐亞",
    status: "已結束／待查",
    isOngoing: false,
    continuousDays: 7,
    durationDisplay: "多日連續（11/17 啟動）",
    durationNote: "2026/11/17 起於聖海梅廣場／Carrer de la Ciutat 展開，12 月是否延續尚無公開更新",
    documentedCount: 1,
    countDisplay: "1 起 6 人連續絕食",
    category: "居住正義與公民",
    estParticipants: 6,
    estParticipantsLabel: "6 名巴塞隆納居住權行動者",
    primaryDrivers: "反無家可歸危機、加泰隆尼亞廣場營地遭清場、緊急安置訴求",
    isTaiwan: false,
    summary:
      "在加泰隆尼亞廣場 47 天露宿營地遭清場後，6 名居住權行動者自 2026 年 11 月 17 日起於巴塞隆納聖海梅廣場及市政廳旁街道展開連續絕食；因 12 月中旬無後續仍在絕食的媒體確認，暫不列為進行中順位。",
    incidents: [
      {
        title: "巴塞隆納居住權行動者 6 人連續絕食",
        date: "2026 年 11 月 17 日起",
        location: "西班牙巴塞隆納聖海梅廣場／Carrer de la Ciutat",
        details: "6 名行動者抗議廣場清場並要求緊急安置方案，遭警方驅離後移至鄰街持續抗議。"
      }
    ],
    sources: ["Catalan News", "Ara", "Barna News"]
  },
  {
    id: "turkey",
    country: "土耳其",
    countryEn: "Turkey",
    region: "歐洲與歐亞",
    status: "已結束",
    isOngoing: false,
    continuousDays: 5,
    durationDisplay: "數日連續（多起勞權抗爭）",
    durationNote: "4 月煤礦工與 6 月私校教師連續絕食（已排除 10/1 單日 24 小時象徵性絕食）",
    documentedCount: 2,
    countDisplay: "2 起勞權連續絕食",
    category: "勞工與政治",
    estParticipants: 120,
    estParticipantsLabel: "110 名煤礦工 ＋ 私校教師與工會幹部",
    primaryDrivers: "欠薪與補償拖延、公私校同工不同酬與就業保障",
    isTaiwan: false,
    summary:
      "土耳其 2026 年發生多起勞權連續絕食，包括 4 月 110 名煤礦工長征安卡拉欠薪絕食，以及 6 月私校教師在安卡拉公園發動絕食抗爭（兩起均遭警方清場介入）；10 月議員 Can Atalay 之 24 小時象徵性絕食因非多日連續行動已自本口徑排除。",
    incidents: [
      {
        title: "110 名煤礦工長征安卡拉欠薪絕食",
        date: "2026 年 4 月",
        location: "安卡拉（能源與自然資源部前）",
        details: "徒步 200 公里抗議欠薪並轉入絕食，隨後遭警方清場拘留。"
      },
      {
        title: "私立學校教師勞動權益絕食",
        date: "2026 年 6 月",
        location: "安卡拉 Kurtuluş 公園",
        details: "抗議低薪與制度不公，遭警方辣椒水驅離。"
      }
    ],
    sources: ["Bianet", "Turkish Minute"]
  },
  {
    id: "sudan",
    country: "蘇丹",
    countryEn: "Sudan",
    region: "撒哈拉以南非洲",
    status: "已結束",
    isOngoing: false,
    continuousDays: 5,
    durationDisplay: "約 5 天（有條件暫停）",
    durationNote: "2026/8/25 起，83 名在押者獲司法承諾後暫停",
    documentedCount: 1,
    countDisplay: "1 起 83 人集體絕食",
    category: "監獄與人權",
    estParticipants: 83,
    estParticipantsLabel: "83 名國安條款在押者",
    primaryDrivers: "未審先押長達兩年、慢性病醫療忽視、司法審理延宕",
    isTaiwan: false,
    summary:
      "2026 年 8 月 25 日，蘇丹港國家監獄 83 名在押者發起不間斷集體絕食，抗議未經審判關押長達兩年與醫療匱乏，數日後獲地方司法當局承諾指派專責法官加速審理而有條件暫停。",
    incidents: [
      {
        title: "蘇丹港國家監獄 83 人集體連續絕食",
        date: "2026 年 8 月 25 日（約 5 天後暫停）",
        location: "蘇丹港國家監獄（Port Sudan）",
        details: "83 名在押者集體拒食，經檢察與司法當局介入承諾加速審理後暫停。"
      }
    ],
    sources: ["Sudan Tribune", "Committee for Justice（CFJ）"]
  }
];

const HS_WATCHLIST = [
  {
    area: "以色列／巴勒斯坦",
    reason: "零星個人絕食・缺乏核實連續天數",
    details:
      "B'Tselem 與 Addameer 統計 2026 年以色列行政拘留巴勒斯坦人數逾 3,170 人，並指出存在零星個人絕食，但缺乏可核實之 2026 單案起訖日期與連續天數。"
  },
  {
    area: "伊朗個別監獄囚犯",
    reason: "資訊封鎖・個別連續天數難以核實",
    details:
      "除已排除之「每週二反死刑」週期性行動外，Evin 與 Qezel Hesar 等監獄仍有個別政治犯短期絕食，但多缺乏可交叉驗證的連續起訖天數。"
  },
  {
    area: "埃及／西撒哈拉（摩洛哥監獄）",
    reason: "監所資訊受限・缺乏精確天數紀錄",
    details:
      "區域人權媒體於 2026 年接獲零星在押者絕食通報，惟因監所封鎖難以確認是否為多日不間斷絕食及實際天數。"
  }
];

const HS_EXCLUDED = [
  {
    label: "伊朗 —「週二反死刑（No to Executions Tuesdays）」全國 67 座監獄",
    reason: "雖已連續進行 150 週、規模龐大，但屬「每週僅絕食一天（每週二）」之間歇式行動，非連續不間斷（Without Stop）絕食，依本頁口徑予以排除。"
  },
  {
    label: "土耳其 — 議員 Can Atalay 國會開議日絕食（2026/10/1）",
    reason: "僅為單日 24 小時象徵性絕食，非多日不間斷絕食，不計入本排行。"
  },
  {
    label: "喬治亞 — 媒體創辦人 Mzia Amaghlobeli（38 天）",
    reason: "發生於 2025 年 1–2 月，非 2026 年度案件。"
  },
  {
    label: "塞爾維亞 — 前總統 Aleksandar Vučić",
    reason: "僅於 2026/11 底公開「威脅」若遭逮捕將絕食，未實際執行。"
  },
  {
    label: "全球飢餓指數（GHI）／WFP 糧食危機與一般罷工",
    reason: "非自願性飢餓危機或未採絕食形式之一般勞資罷工，均不屬於本排行範疇。"
  }
];
