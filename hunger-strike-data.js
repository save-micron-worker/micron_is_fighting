// 2026 全球絕食抗議活動排行資料集（已核實公開紀錄）
// 更新日期：2026 年 12 月 13 日
// 說明：由於全球並無單一官方機構統一登錄所有絕食行動，本排行依國際媒體與人權監督組織公開報導，
// 統計各國／地區於 2026 年度「有明確紀錄之絕食抗議場次或參與監所／設施數」作為最低可驗證基準。

const HS_META = {
  lastUpdated: "2026 年 12 月 13 日",
  coveragePeriod: "2026 年 1 月 1 日 – 12 月 13 日",
  methodologySummary:
    "全球並無統一官方資料庫追蹤各地絕食抗議，本排行彙整國際主流媒體、人權監督組織（如國際特赦組織、人權觀察、Detention Watch Network 等）及台灣公開新聞報導，依各國於 2026 年「公開可查證之絕食行動場次或串聯設施數」排序。跨監所同步行動（如伊朗 67 座監獄每週串聯、美國 16+ 處移民拘留設施串聯）以已確認參與設施數加計獨立事件計算，並清楚標註口徑差異與媒體報導限制。"
};

const HS_COUNTRIES = [
  {
    id: "iran",
    country: "伊朗",
    countryEn: "Iran",
    region: "中東與北非",
    documentedCount: 70,
    countDisplay: "67+ 座監獄串聯",
    countUnit: "67 座監獄參與每週串聯行動 ＋ 3 起以上獨立監獄／個人絕食案",
    category: "監獄與人權",
    status: "進行中",
    peakDurationDays: 345,
    peakDurationLabel: "全年每週固定絕食（12 月達連續第 150 週）",
    estParticipants: 1000,
    estParticipantsLabel: "數百至數千人（遍及 67 座監獄）",
    primaryDrivers: "反對死刑激增、政治犯拘押、醫療保外與假釋訴求",
    isTaiwan: false,
    summary:
      "伊朗高居 2026 年全球紀錄首位，主因「週二反死刑（No to Executions Tuesdays）」全國監獄串聯絕食行動持續擴大，至 2026 年 12 月已邁入連續第 150 週、橫跨 67 座監獄；此外 Qezel Hesar 與 Evin 等監獄亦有多起針對死刑與醫療權的個別絕食。",
    incidents: [
      {
        title: "「週二反死刑」全國監獄每週串聯絕食",
        date: "2026 全年進行中（12/8 達第 150 週）",
        location: "伊朗全國 67 座監獄",
        details:
          "死刑犯、政治犯與一般受刑人每週二同步絕食，抗議伊朗當局處決人數激增與監所人權侵害。"
      },
      {
        title: "Qezel Hesar 監獄反死刑專項絕食",
        date: "2026 年",
        location: "卡拉季 Qezel Hesar 監獄",
        details: "受刑人針對毒品罪相關死刑激增發動多波抗議絕食。"
      },
      {
        title: "Evin 監獄政治犯與外籍被拘留者絕食",
        date: "2026 年",
        location: "德黑蘭 Evin 監獄等設施",
        details: "多名抗爭被捕者（如 Mahsa Nouri）及外籍拘留人士為爭取醫療保外、假釋或釋放談判展開絕食。"
      }
    ],
    sources: ["Iran Human Rights", "自由歐洲電台（RFE/RL）", "Iran International", "NCRI"]
  },
  {
    id: "united-states",
    country: "美國",
    countryEn: "United States",
    region: "北美",
    documentedCount: 17,
    countDisplay: "16+ 處拘留設施",
    countUnit: "2026 年至少 16 處 ICE 移民拘留設施絕食 ＋ 喬治亞州尋求庇護者案",
    category: "移民拘留",
    status: "進行中",
    peakDurationDays: 30,
    peakDurationLabel: "最長約 30 天（個人與跨州連波）",
    estParticipants: 300,
    estParticipantsLabel: "數百名被拘留者（11–12 月波及 8–10+ 處設施）",
    primaryDrivers: "長期任意拘留、醫療疏失、飲食衛生惡劣、交保遭拒",
    isTaiwan: false,
    summary:
      "根據 Detention Watch Network 等民間團體統計，美國 2026 年已有至少 16 起 ICE 移民拘留中心絕食事件，並在 11 至 12 月爆發跨州串聯浪潮，涵蓋路易斯安那、紐澤西、維吉尼亞、德州與威斯康辛等州多座設施。",
    incidents: [
      {
        title: "2026 年底跨州 ICE 移民拘留中心絕食潮",
        date: "2026 年 11 月 – 12 月",
        location: "路易斯安那、紐澤西（Delaney Hall）、維吉尼亞（Farmville）、德州、威斯康辛",
        details:
          "數百名移民在 River Correctional、Winn、Jackson Parish 等多處拘留中心拒食，抗議長期拘押、醫療忽視與食物不潔；部分人絕食逾兩至三週。"
      },
      {
        title: "俄籍尋求庇護者拘留所絕食",
        date: "2026 年",
        location: "美國喬治亞州移民拘留設施",
        details: "一群遭美方拘押的俄羅斯籍尋求庇護者發動長達一個月的絕食抗議，訴求改善拘留處遇。"
      }
    ],
    sources: ["The Guardian", "Detention Watch Network", "El País", "Verite News", "WHRO", "Meduza"]
  },
  {
    id: "turkey",
    country: "土耳其",
    countryEn: "Turkey",
    region: "歐洲與歐亞",
    documentedCount: 4,
    countDisplay: "4+ 起行動",
    countUnit: "礦工與私校教師勞權絕食、國會議員絕食與監獄聲援行動",
    category: "勞工與政治",
    status: "間歇發生",
    peakDurationDays: 14,
    peakDurationLabel: "1 天至數週不等（含聲援接力）",
    estParticipants: 130,
    estParticipantsLabel: "110 名礦工 ＋ 私校教師與政治犯",
    primaryDrivers: "欠薪與補償拖延、公私校待遇不公、政治監禁、監獄隔離制度",
    isTaiwan: false,
    summary:
      "土耳其 2026 年的絕食抗議橫跨勞工與政治領域：4 月逾百名煤礦工長征安卡拉並展開絕食、6 月私校教師在安卡拉公園絕食抗爭、10 月遭監禁的反對黨議員 Can Atalay 發動開議日絕食，另有監獄隔離制度聲援絕食。",
    incidents: [
      {
        title: "煤礦工長征安卡拉欠薪絕食",
        date: "2026 年 4 月",
        location: "安卡拉（能源與自然資源部前）",
        details: "約 110 名煤礦工徒步 200 公里抗議積欠薪資與補償金並轉入絕食，隨後遭警方清場拘留。"
      },
      {
        title: "私立學校教師勞動權益絕食",
        date: "2026 年 6 月",
        location: "安卡拉 Kurtuluş 公園",
        details: "私校教師與工會代表發動絕食抗議低薪與同工不同酬，現場遭警方動用辣椒水驅離。"
      },
      {
        title: "在監反對黨議員 Can Atalay 象徵性絕食",
        date: "2026 年 10 月 1 日",
        location: "監獄（配合國會開議日）",
        details: "遭監禁的議員發起 24 小時絕食，抗議非法拘押並要求恢復國會代表權。"
      },
      {
        title: "監獄隔離處遇聲援絕食",
        date: "2026 年",
        location: "多處監所與聲援據點",
        details: "國內外團體發起聲援絕食，支持抗議隔離監禁制度的受刑人。"
      }
    ],
    sources: ["Bianet", "Turkish Minute", "BirGün"]
  },
  {
    id: "tunisia",
    country: "突尼西亞",
    countryEn: "Tunisia",
    region: "中東與北非",
    documentedCount: 3,
    countDisplay: "3+ 起行動",
    countUnit: "Sumud 4 社運人士絕食、政治犯集團案絕食與記者絕食",
    category: "監獄與人權",
    status: "間歇發生",
    peakDurationDays: 45,
    peakDurationLabel: "數週長期絕食（多人送醫急救）",
    estParticipants: 15,
    estParticipantsLabel: "10+ 名社運人士、政治犯與記者",
    primaryDrivers: "審前羈押濫用、危害國安密謀案判決、新聞言論自由",
    isTaiwan: false,
    summary:
      "突尼西亞 2026 年出現多起高關注度的在押絕食事件，包含加薩聲援船隊組織者（Sumud 4）抗議審前羈押並導致多人健康惡化送醫、反對派政治犯抗議孤立關押，以及記者 Zied el-Heni 遭再次逮捕後的絕食行動。",
    incidents: [
      {
        title: "「Sumud 4」社運人士審前羈押絕食",
        date: "2026 年中 – 9 月",
        location: "突尼西亞拘留設施",
        details: "Wael Naouar、Ghassen Boughdiri 等 4 名組織者針對羈押展開長期絕食，至 9 月多人健康急遽惡化住院。"
      },
      {
        title: "「密謀危害國安案」政治犯與律師絕食",
        date: "2026 年",
        location: "突尼西亞監獄",
        details: "最高法院維持有罪判決後，多名在押反對派與律師絕食抗議隔離關押與限制律見。"
      },
      {
        title: "記者 Zied el-Heni 絕食抗議",
        date: "2026 年",
        location: "拘留所",
        details: "因社群發言再度遭逮捕後發動絕食抗議。"
      }
    ],
    sources: ["The New Arab", "國際特赦組織（Amnesty International）", "保護記者委員會（CPJ）"]
  },
  {
    id: "venezuela",
    country: "委內瑞拉",
    countryEn: "Venezuela",
    region: "拉丁美洲",
    documentedCount: 2,
    countDisplay: "2+ 起集體行動",
    countUnit: "Rodeo I 逾 200 名政治犯集體絕食 ＋ 軍職受刑人絕食",
    category: "監獄與人權",
    status: "已結束",
    peakDurationDays: 14,
    peakDurationLabel: "數日至數週（因健康惡化結束）",
    estParticipants: 220,
    estParticipantsLabel: "逾 200 名政治犯 ＋ 遭拘禁軍職人員",
    primaryDrivers: "特赦法適用範圍受限、政治犯釋放、監獄環境惡化",
    isTaiwan: false,
    summary:
      "2026 年初政局變動後，逾 200 名政治犯（含外籍人士）自 2 月底起於 Rodeo I 監獄發動大規模集體絕食，要求擴大特赦落實真正釋放；另有多名在押軍人就拘留條件發動絕食。",
    incidents: [
      {
        title: "Rodeo I 監獄政治犯大規模絕食",
        date: "2026 年 2 月底",
        location: "Rodeo I 監獄及周邊拘留中心",
        details: "超過 200 名政治犯集體拒食，抗議特赦條款設限過嚴並要求全面釋放。"
      },
      {
        title: "在押軍職人員絕食行動",
        date: "2026 年",
        location: "軍事拘留設施",
        details: "抗議拘留環境惡化，後因身體狀況惡化而中止。"
      }
    ],
    sources: ["海峽時報（The Straits Times）", "區域安全與人權監測報告"]
  },
  {
    id: "nepal",
    country: "尼泊爾",
    countryEn: "Nepal",
    region: "亞太",
    documentedCount: 2,
    countDisplay: "2+ 起行動",
    countUnit: "Dr. Govinda KC 醫改絕食 ＋ 丹加地醫科大學學生絕食",
    category: "教育與公民改革",
    status: "進行中",
    peakDurationDays: 10,
    peakDurationLabel: "多波接續（11 月結束第 25 次、12 月預告再啟）",
    estParticipants: 20,
    estParticipantsLabel: "Dr. Govinda KC 與醫科大學學生團體",
    primaryDrivers: "醫學教育改革、大學治理、反貪腐協議落實",
    isTaiwan: false,
    summary:
      "知名骨科醫師與改革倡議者 Dr. Govinda KC 於 2026 年 11 月與政府達成六點協議後結束第 25 次絕食，12 月因落實延宕再度發出第 26 次絕食通牒；同時丹加地地區亦發生醫科大學學生絕食抗議。",
    incidents: [
      {
        title: "Dr. Govinda KC 第 25 次醫改絕食與後續施壓",
        date: "2026 年 11 月 – 12 月",
        location: "尼泊爾",
        details: "11 月就醫科大學法規達成六點協議後結束第 25 次絕食，12 月因進度落後警告重啟第 26 階段絕食。"
      },
      {
        title: "丹加地（Dhangadhi）醫科大學學生絕食",
        date: "2026 年",
        location: "遠西省丹加地",
        details: "學生絕食要求落實區域醫科大學運作，促使政府部長直接介入協商。"
      }
    ],
    sources: ["OnlineKhabar", "The Rising Nepal", "Nepal News", "Ratopati"]
  },
  {
    id: "canada",
    country: "加拿大",
    countryEn: "Canada",
    region: "北美",
    documentedCount: 2,
    countDisplay: "2+ 起行動",
    countUnit: "卡加利國際畢業生工簽絕食 ＋ 醫療政策個人絕食",
    category: "移民與政策",
    status: "已結束",
    peakDurationDays: 14,
    peakDurationLabel: "數日至數週抗議",
    estParticipants: 30,
    estParticipantsLabel: "數十名國際畢業生與個別倡議者",
    primaryDrivers: "畢業後工作簽證（PGWP）大批遭拒、醫療照護缺口",
    isTaiwan: false,
    summary:
      "2026 年中，加拿大亞伯達省卡加利出現國際畢業生抗議聯邦移民部（IRCC）大量駁回畢業後工簽（PGWP）而發動絕食；另有個案針對慢性病與退伍軍人醫療缺口展開絕食倡議。",
    incidents: [
      {
        title: "卡加利國際畢業生 PGWP 工簽絕食抗議",
        date: "2026 年中",
        location: "亞伯達省卡加利",
        details: "來自 Portage College 合作學程等校的國際畢業生透過靜坐與絕食，抗議 IRCC 集體駁回工簽申請。"
      },
      {
        title: "醫療與退伍軍人照護個人絕食",
        date: "2026 年",
        location: "加拿大各地",
        details: "個別倡議者透過絕食凸顯醫療體系缺口。"
      }
    ],
    sources: ["Immigration News Canada", "Juno News"]
  },
  {
    id: "taiwan",
    country: "台灣（本案）",
    countryEn: "Taiwan",
    region: "亞太",
    documentedCount: 1,
    countDisplay: "1 起勞工工會絕食",
    countUnit: "桃園美光工會幹部無限期絕食靜坐（12/7 起進行中）",
    category: "勞工與政治",
    status: "進行中",
    peakDurationDays: 7,
    peakDurationLabel: "邁入第 7 天／逾 135 小時（12/7 起持續中）",
    estParticipants: 2,
    estParticipantsLabel: "2 名工會幹部絕食（背後獲 8,817 名跨廠員工連署關工）",
    primaryDrivers: "核發關係企業工會（關工）立案證書、獎金公式透明化、刪除 8+2 年禁罷工和平義務條款",
    isTaiwan: true,
    summary:
      "台灣美光桃園廠工會理事長林哲瑞與秘書陳彥凱因關係企業工會（8,817 名跨廠員工連署）立案延宕逾 40 天及第三次調解破局，自 2026 年 12 月 7 日起於桃園市政府前展開無限期絕食靜坐，截至 12 月 13 日已邁入第 7 天（逾 135 小時），成為 2026 年年底亞太區最受矚目的科技業勞權絕食事件之一。",
    incidents: [
      {
        title: "台灣美光桃園工會幹部桃園市政府前無限期絕食",
        date: "2026 年 12 月 7 日 – 進行中（截至 12/13 逾 135 小時）",
        location: "台灣桃園市政府前廣場",
        details:
          "訴求經濟部儘速函復持股審查、桃園市政府核發「台灣美光關係企業工會」立案證書，並於 12/18 第四次調解中推動獎金算式透明化與刪除限縮言論及罷工權之和平義務條款。"
      }
    ],
    sources: ["台灣公開新聞報導", "焦點事件", "桃園市政府與經濟部公開回應", "工會陳情紀錄"]
  },
  {
    id: "united-kingdom",
    country: "英國",
    countryEn: "United Kingdom",
    region: "歐洲與歐亞",
    documentedCount: 1,
    countDisplay: "1 起大型監所絕食",
    countUnit: "8 名羈押中社運人士長達 60–70+ 天絕食",
    category: "監獄與人權",
    status: "已結束",
    peakDurationDays: 73,
    peakDurationLabel: "70+ 天（2025/11 – 2026/1 中旬）",
    estParticipants: 8,
    estParticipantsLabel: "8 名羈押中抗議者",
    primaryDrivers: "長期審前羈押、監所醫療照護、英國國防採購合約",
    isTaiwan: false,
    summary:
      "被譽為自 1981 年愛爾蘭絕食抗議以來英國最大規模的監獄絕食事件：8 名因抗議以色列軍工企業 Elbit Systems UK 而遭羈押的行動者自 2025 年 11 月底絕食至 2026 年 1 月中旬，部分人絕食逾 70 天，於政府合約與監所照護出現進展後落幕。",
    incidents: [
      {
        title: "「Prisoners for Palestine」羈押絕食行動",
        date: "2025 年 11 月 – 2026 年 1 月中旬",
        location: "英國多處羈押監所",
        details:
          "包含 Heba Muraisi 與 Kamran Ahmed 在內 8 名在押者絕食逾 60–70 天；在英國政府未授予 Elbit Systems UK 20 億英鎊合約且獄方回應醫療訴求後，於 1 月中旬結束絕食。"
      }
    ],
    sources: ["The Guardian", "CNN", "聯合國人權高專辦（UN OHCHR）", "CTV News"]
  },
  {
    id: "sudan",
    country: "蘇丹",
    countryEn: "Sudan",
    region: "撒哈拉以南非洲",
    documentedCount: 1,
    countDisplay: "1 起集體監獄絕食",
    countUnit: "蘇丹港國家監獄 83 名在押者集體絕食",
    category: "監獄與人權",
    status: "已結束",
    peakDurationDays: 5,
    peakDurationLabel: "數天（獲司法介入後有條件暫停）",
    estParticipants: 83,
    estParticipantsLabel: "83 名國安條款在押者",
    primaryDrivers: "未審先押長達兩年、慢性病醫療忽視、司法審理延宕",
    isTaiwan: false,
    summary:
      "2026 年 8 月 25 日，蘇丹港國家監獄 83 名依國安條款被長期關押的拘留者發動無限期絕食，抗議未經審判遭關押最長達兩年與醫療匱乏，數日後在地方檢察與司法當局承諾指派專責法官加速審理後暫停。",
    incidents: [
      {
        title: "蘇丹港國家監獄 83 人集體絕食",
        date: "2026 年 8 月 25 日（數日後有條件暫停）",
        location: "蘇丹港國家監獄（Port Sudan）",
        details: "83 名在押者抗議長期未審先押與慢性病醫療疏失，經司法單位承諾加速卷宗審理後暫停行動。"
      }
    ],
    sources: ["Sudan Tribune", "Committee for Justice（CFJ）"]
  },
  {
    id: "greece",
    country: "希臘",
    countryEn: "Greece",
    region: "歐洲與歐亞",
    documentedCount: 1,
    countDisplay: "1 起超長期社區絕食",
    countUnit: "雅典 Prosfygika 反迫遷絕食（近 140 天）",
    category: "居住正義與公民",
    status: "已結束",
    peakDurationDays: 140,
    peakDurationLabel: "近 140 天（2026/2/5 – 6 月底）",
    estParticipants: 2,
    estParticipantsLabel: "2 名核心絕食者（代表逾 400 名住戶）",
    primaryDrivers: "反對歷史社會住宅迫遷、難民與弱勢居住權",
    isTaiwan: false,
    summary:
      "2026 年全球已核實單一持續時間最長的絕食抗議發生在希臘雅典：行動者 Aristotelis Chantzis 為捍衛收容逾 400 名弱勢與難民的 Prosfygika 歷史社區，自 2 月 5 日起絕食近 140 天並一度命危住院，直到 6 月底雅典市政府決議凍結開發迫遷合約才中止。",
    incidents: [
      {
        title: "雅典 Prosfygika 歷史社區反迫遷絕食",
        date: "2026 年 2 月 5 日 – 6 月底",
        location: "希臘雅典",
        details: "Aristotelis Chantzis 絕食近 140 天、Suzon Doppagne 於 5 月 1 日加入聲援；雅典市議會通過凍結合約決議後宣布停止絕食。"
      }
    ],
    sources: ["Unicorn Riot", "歐洲左翼黨（Party of the European Left）"]
  },
  {
    id: "india",
    country: "印度",
    countryEn: "India",
    region: "亞太",
    documentedCount: 1,
    countDisplay: "1 起全國關注絕食",
    countUnit: "Sonam Wangchuk 聲援青年考招改革絕食（26 天）",
    category: "教育與公民改革",
    status: "已結束",
    peakDurationDays: 26,
    peakDurationLabel: "26 天（2026/6/28 – 7/24）",
    estParticipants: 1,
    estParticipantsLabel: "1 名核心絕食者 ＋ 全國青年學生集會聲援",
    primaryDrivers: "NEET-UG 全國大考洩題舞弊、教育改革問責、撤銷學生抗議控訴",
    isTaiwan: false,
    summary:
      "知名環保與教育倡議者 Sonam Wangchuk 於 2026 年 6 月底在新德里 Jantar Mantar 發起 26 天無限期絕食，聲援不滿全國醫學入學考（NEET-UG）洩題舞弊的學生運動，獲政府書面承諾送交國會究責且不起訴學生後落幕。",
    incidents: [
      {
        title: "Sonam Wangchuk 新德里 Jantar Mantar 絕食",
        date: "2026 年 6 月 28 日 – 7 月 24 日",
        location: "印度新德里 Jantar Mantar",
        details: "歷時 26 天無限期絕食，促成政府書面承諾在國會處理考招舞弊問責並保障抗議青年免於刑事追訴。"
      }
    ],
    sources: ["The Guardian", "NDTV"]
  },
  {
    id: "thailand",
    country: "泰國",
    countryEn: "Thailand",
    region: "亞太",
    documentedCount: 1,
    countDisplay: "1 起政治犯絕食",
    countUnit: "民主運動者 Wanwalee 第 112 條抗議絕食（40 天）",
    category: "監獄與人權",
    status: "已結束",
    peakDurationDays: 40,
    peakDurationLabel: "40 天（2026/11/2 – 12/12）",
    estParticipants: 1,
    estParticipantsLabel: "1 名在押民主運動者",
    primaryDrivers: "上訴期間憲法交保權、抗議刑法第 112 條（冒犯君主罪）判決",
    isTaiwan: false,
    summary:
      "26 歲泰國民主運動者 Wanwalee 'Tee Phayao' Thammasatya 因冒犯君主罪判刑且屢遭駁回交保，於 2026 年 11 月 2 日起在獄中絕食 40 天（期間一度斷水、簽署放棄急救並轉入加護病房），於 12 月 12 日因家屬憂心健康狀況而結束絕食。",
    incidents: [
      {
        title: "Wanwalee 'Tee Phayao' Thammasatya 獄中絕食",
        date: "2026 年 11 月 2 日 – 12 月 12 日",
        location: "泰國監獄／醫院加護病房",
        details: "絕食 40 天爭取上訴期間交保權利，期間健康重創送進 ICU，於 12 月 12 日正式結束絕食。"
      }
    ],
    sources: ["人權觀察（Human Rights Watch）", "曼谷郵報（Bangkok Post）", "The Star"]
  },
  {
    id: "spain",
    country: "西班牙",
    countryEn: "Spain",
    region: "歐洲與歐亞",
    documentedCount: 1,
    countDisplay: "1 起團體絕食",
    countUnit: "巴塞隆納居住權倡議者市中心絕食紮營",
    category: "居住正義與公民",
    status: "進行中",
    peakDurationDays: 21,
    peakDurationLabel: "持續數週（2026 年 11 月起）",
    estParticipants: 10,
    estParticipantsLabel: "居住權倡議團體成員",
    primaryDrivers: "反無家可歸危機、加泰隆尼亞廣場營地遭驅離、緊急安置訴求",
    isTaiwan: false,
    summary:
      "2026 年 11 月加泰隆尼亞廣場長期露宿抗議營地遭清場後，一批巴塞隆納居住權行動者在聖海梅廣場周邊發動絕食與紮營抗議，要求市、區與中央政府提出緊急居住解方。",
    incidents: [
      {
        title: "巴塞隆納居住權行動者絕食紮營",
        date: "2026 年 11 月起",
        location: "西班牙巴塞隆納市中心（聖海梅廣場周邊）",
        details: "抗議廣場營地遭驅離與無家者危機，訴求政府緊急安置措施。"
      }
    ],
    sources: ["Catalan News"]
  },
  {
    id: "south-korea",
    country: "南韓",
    countryEn: "South Korea",
    region: "亞太",
    documentedCount: 1,
    countDisplay: "1 起國會政治絕食",
    countUnit: "改革新黨議員李基仁（Lee Ki-in）國會前絕食（10 天）",
    category: "教育與公民改革",
    status: "已結束",
    peakDurationDays: 10,
    peakDurationLabel: "10 天（2026/11 月底 – 12/9）",
    estParticipants: 1,
    estParticipantsLabel: "1 名國會議員",
    primaryDrivers: "捍衛司法獨立、反對彈劾大法院院長曹喜大",
    isTaiwan: false,
    summary:
      "南韓改革新黨議員李基仁於 2026 年 11 月底在首爾國會大廈前發起無限期絕食，抗議執政陣營推動彈劾大法院院長曹喜大（Cho Hee-dae），歷經 10 天後在跨黨派議員探視勸說下於 12 月 9 日結束絕食。",
    incidents: [
      {
        title: "國會議員李基仁司法獨立絕食",
        date: "2026 年 11 月底 – 12 月 9 日",
        location: "南韓首爾國會主樓前",
        details: "絕食 10 天抗議推動彈劾最高法院院長，12 月 9 日宣布結束絕食但持續政治抗爭。"
      }
    ],
    sources: ["每日經濟新聞（Maeil Business Newspaper / MK）"]
  }
];

const HS_WATCHLIST = [
  {
    area: "以色列／巴勒斯坦",
    reason: "零星個人絕食・缺乏公開年度總數",
    details:
      "B'Tselem 與 Addameer 等人權團體統計 2026 年以色列行政拘留巴勒斯坦人數約 3,176–3,198 人，並指出獄政緊縮常態化及零星行政拘留者個人絕食，但缺乏可核實之 2026 全年場次總計。"
  },
  {
    area: "埃及",
    reason: "間歇發生・資訊與採訪受限",
    details:
      "區域人權媒體於 2026 年持續接獲零星在押者抗議長期審前羈押與獄中條件的絕食通報，惟因監所封鎖難以確認精確總數。"
  },
  {
    area: "摩洛哥／西撒哈拉",
    reason: "政治犯聲援報告・無統一統計",
    details:
      "2026 年多份歐洲法律人權簡報提及遭摩洛哥關押的撒哈拉威政治犯與學生發起獄中絕食，但未有完整年度彙整數字。"
  }
];

const HS_EXCLUDED = [
  {
    label: "喬治亞 — 獨立媒體創辦人 Mzia Amaghlobeli",
    reason: "該 38 天絕食行動發生於 2025 年 1–2 月，非 2026 年度案件，故不計入本年排行。"
  },
  {
    label: "塞爾維亞 — 前總統 Aleksandar Vučić",
    reason: "僅於 2026 年 11 月底公開「威脅」若遭逮捕將絕食，並未實際展開絕食行動。"
  },
  {
    label: "全球飢餓指數（GHI）／WFP 糧食危機（如肯亞、蘇丹饑荒）",
    reason: "屬戰爭與氣候導致之「非自願飢餓與營養不良」，與自願性政治／勞權「絕食抗議」性質不同。"
  },
  {
    label: "一般罷工與街頭抗爭（法、義、德、哥倫比亞、秘魯、孟加拉等）",
    reason: "2026 年雖有大規模總罷工與勞資抗議，但未以絕食為主要抗爭形式。"
  }
];
