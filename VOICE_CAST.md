# 配音规范与角色音色档案（VOICE_CAST）

> 本文件为**人类可读的配音策划总表**，运行时绑定仍以 [js/data/voice-cast.js](js/data/voice-cast.js) 为准。
> 绝不在此文件写入任何 API Key。

---

## 一、核心配音规则

1. **配音范围（仅限人类/类人开口对话）**
   - ✅ 人类/类人角色说出的台词（`dialogue === true`）
   - ✅ 伊斯意识寄宿于**人类躯壳**时的对话（如 `4.28` 等）
   - ✅ **昆杨眼神交流术**内容（仅在直接用嘴说出来时按正常对话处理；纯眼神交流优先级较低）
   - ✅ **西蒙·道尔传音**（`6.19–6.26` 括号内对邵杨说话，默认英文；理论上也要配，但**优先级较低**）
   - ❌ 旁白、环境描写、非类人生物（继续走 `nonHumanSfx` 异种音效）
   - ❌ 心理活动 / 内心独白（`thought === true` 一律不配，西蒙传音除外且低优）
   - 🐱 **乌撒的猫（`ulthar_cat`）**：优先级低于西蒙传音，**暂用猫叫音效表示说话**，不消耗 TTS 额度

2. **默认 `native` 语种模式**
   - **邵杨（`shao_yang`）**：与欧美人对话 → **`en`**；与华人对话、私下自言自语 → **`zh`**。
   - **西蒙·道尔（`simon_doyle`）**：默认 **`en`**。
   - **欧美角色**：默认 **`en`**（特殊标注为中文对话的场景除外）。
   - **炎国/华人角色**：默认 **`zh`**（明确在欧美场合说英文时按上下文切换）。
   - **双语/跨界角色**（`ann`、`jean`、`gien_agen`、伊斯人类躯壳等）：结合当下场景与对话对象逐句判定。

   - **远程通讯失真处理**
     - 所有电话、专线、对讲机、留声机/远程广播等远端人类语音，在演绎时须呈现**失真/通讯感**。
     - 引擎已通过 [js/scene-acoustics.js](js/scene-acoustics.js) 的 `comms` 声场（`wet: 0.24, decay: 0.65, remote: true`）在运行时自动给 `node.remote` / `node.phoneCall` / `nelson_pickman` / `yith_broadcast` 叠加混响与失真滤波。
     - **音频录制建议**：优先录制**干声（clean/dry）**或极轻室内混响，让失真和空间混响由 `SceneAcoustics` 统一处理，最大化音频跨场景复用率。
   - **「饥饿的意识」（`hunger`）极端失真混响处理**
     - `speaker === 'hunger'` 的所有台词（含 `1.7`、`2.12`、`3.5`、`3.6`）统一由 [js/scene-acoustics.js](js/scene-acoustics.js) 的 `eldritch` 声场（`wet: 0.92, decay: 3.8, eldritch: true`）实时叠加极重度波形畸变（drive `115`）、低通模糊（`1320 Hz`）、轻微失谐颤动与双重反馈回声，呈现诡异、模糊、难以辨识的非人听感（原始 MP3 保持干声便于随时调参）。
   - **咒语 / 言灵语种规范（强制英文或拉丁文）**
     - 所有施法咒语、言灵与祷词统一采用**英文或拉丁文**配音（如 `Evil, begone!`、`Vorish sign!`、`R'lyeh... fhtagn!`），不得使用中文（明确剧情需要者除外）。

4. **中译英（`spokenText`）与邵杨称呼规则**
   - `subtitle` 保留原文中文；`spokenText` 允许合理意译，但必须**地道、自然、口语化、符合角色身份与当下情绪**。
   - 固定译名：`炎国` → `China`、`密大` → `Miskatonic`、`阿卡姆` → `Arkham`、洛夫克拉夫特原著人名沿用原著拼写。
   - **录前术语核对**：先检索共享库与已配章节的 `subtitle`、`spokenText`，核对同一场景和后文回引。固定咒语保持原词，不同角色用各自声线录制。
     - 旧印咒语「恶物不可侵」→ **Evil, begone!**（共享库、1.4）。拖长音通过演绎体现。
     - 旧印 → **Elder Sign**，黄金蜂蜜酒 → **golden mead**（2.1）。
     - 极乐术 → **Euphoria charm**，蔽目术 → **Veil charm**（1.13）。
     - 第一卷戴尔讲解及邵杨复述的「邪神」→ **Outer Gods**（1.6、1.12）。遇到明确区分神祇类别的上下文另行核对。
     - 原初之水 → **Primordial Waters**，修格斯主宰 → **Shoggoth Lord**，特殊入学 → **special admission**，克系 → **Mythos program**。详见 [1.5 逐句配音稿](docs/voice/1.5.md)。
     - 1.8 神力测试 → **divinity test**。分类教学中外神、旧神、旧日支配者、蕃神分别用 **Outer Gods**、**Elder Gods**、**Great Old Ones**、**Other Gods**。幻梦境用 **Dreamlands**。
   - **邵杨（Shao Yang）称呼规范（会随剧情关系演进）**：
     - **朋友与熟人**（查理、格蕾、丹、约书亚、安妮等）→ 默认简称 **`Yang`**
     - **欧美师长 / 上级 / 正式场合**（戴尔、阿米蒂奇、皮洛森、史都华、沃尔特斯、伦道夫·卡特、里德等）→ 默认 **`Mr. Shao`**
     - **全名强调 / 特定情景** → 也允许 **`Shao Yang`** 或 **`Yang Shao`**（视章节语境、正式程度与人物关系决定）
     - **陌生人 / 初次见面 / 关系未明者** → 视具体语境决定（`Mr. Shao`、`kid`、`young man`、`hey` 等）
     - **关系演进**：同一角色不同卷/章的称呼可随熟络程度变化（如由 `Mr. Shao` 过渡到 `Yang`），逐章核对原文后再定译文。

6. **单句多段拼接播放（`manifest.json` 支持 `files` 数组）**
   - 引擎 [js/voice.js](js/voice.js) 已支持单句台词按顺序拼接播放多段音频，便于把 `assets/voice/shared/` 的高频短句与单章专属后半句组合复用：
     ```json
     "1234": {
       "files": ["assets/voice/shared/charlie_yang_q.mp3", "1234_rest.mp3"],
       "pauseMs": 90,
       "gaps": [120],
       "speaker": "charlie",
       "lang": "en",
       "subtitle": "……",
       "spokenText": "Yang...? ..."
     }
     ```
   - `pauseMs` 为默认段间停顿（毫秒，默认 `90`），也可用 `gaps` 单独指定每段之间的停顿；`stop()` 或跳句时会立即中止后续分段和等待定时器。

5. **严格单章精配流程（禁止批量跑全书）**
   - 每次只处理 **1 个章节**（或 **1 组高频复用短句包**）。
   - 步骤：① 通读该章原文并剔除旁白/心理活动/非人角色 → ② 逐句撰写 `lang`、地道 `spokenText`、音色与情绪/语速/混响配置 + 字符消耗估算 → ③ 经确认后再调用 ElevenLabs 生成 → ④ 更新 `assets/voice/<chapterId>/manifest.json` 与 `VOICE_MANIFEST_CHAPTERS`，并记录剩余额度。

---

## 二、当前优先级：高频可复用短句库

在 10,000 字符免费额度下，**最高优先级**是先用 [tools/voice_freq_analysis.py](tools/voice_freq_analysis.py) 提取高频出现、可跨章节复用的日常短句与咒语/称呼，避免重复消耗额度。

```bash
python3 tools/voice_freq_analysis.py --min-count 3 --max-len 12
python3 tools/voice_freq_analysis.py --split-sentences --min-count 5 --max-len 8
```

### 正篇 110 章统计概览（排除同人续写 6.17–6.26）
- 总引号对白：9,658 条（约 246,734 字符）
- 重复 ≥2 次的整句：263 条，覆盖 1,033 次出现（10.7%）
- 切分短句（≤8 字）Top 100 覆盖 **933 次**出现

### 待优先核查的未配/高频短句示例
- **通用应答（可按角色复用）**：`嗯。`（39）、`好。`（16）、`没有。`（8）、`啊？`（8）、`呃…`（10）、`谢谢。`（7）、`不过，`（7）、`不错。`（6）、`但是…`（6）、`唔…`（6）、`有。`（5）
- **高频质问/反应**：`你说什么？`（8）、`什么意思？`（10）、`怎么了，邵杨？`（7，EN：`What's wrong, Yang?` / `Is something wrong, Mr. Shao?`）
- **高频呼唤**：`邵杨…`（69，已部分配音）、`邵先生？`（11，EN：`Mr. Shao?`）、`查理！`（9）、`格蕾…`（7）、`丹学长。`（5）
- **标志性高频台词**：`这是禁止事项。`（8，待确认是否全为同一角色）、`恶物不可侵！`（12，已有部分配音）、`维瑞之印！`（8，已有部分配音）

---

## 三、Free 档音色槽位策略（`voice_limit: 3`）

- **此前 Free 账号额度**：`10,000 / 10,000` 字符，`voice_limit: 3`（已用 `1/3`），`max_voice_add_edits: 54`/月。
- **内置 Premade 音色（0 槽位）**：欧美角色优先使用 `Charlie`、`Sarah`、`Brian`、`Lily`、`Liam`、`Jessica`、`George`、`Daniel`、`Adam`、`Bill`、`Eric`、`Roger`、`Chris`、`Matilda`、`Alice`、`River`、`Laura`、`Callum`、`Harry`。
- **共享库中文音色（占用 3 槽位）**：固定 **1 个** 主角槽位 `shao_yang`（`Muye`），其余 **2 个** 槽位按当前精配章节所需的中文角色轮换（`Ming` / `Mei` / `Jade` / `Don` / `Xiaoyu` / `Anzhao` / `Sunny` 等）。

---

## 四、角色音色档案

> 注：参数为**默认基准值**，实际单句生成时可按情绪与场景微调（`stability` / `similarity` / `style` / `speed`）。

### 4.1 核心主角团
| 角色 ID | 中文名 | 英文名 | 音色名 | `voiceId` | 槽位 | 默认语种 | 气质/口音 | 基准语速 | 备注 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `shao_yang` | 邵杨 | Yang Shao | `VN_ShaoYang_Muye` | `NQeNmZaYigdXrzsGNA9w` | Shared (固定) | `contextual` | 京腔青年男声，中英自然切换 | 0.88–0.92 | 对欧美→EN，对华人/独处→ZH |
| `charlie` | 查理 | Charlie | `Charlie` | `IKne3meq5aSn9XLyUdCD` | Premade | `en` | 浑厚仗义、精力充沛男大学生 | 0.92 | 称邵杨为 `Yang` |
| `grace` | 格蕾 | Grace | `Sarah` | `EXAVITQu4vr4xnSDxMaL` | Premade | `en` | **偏冷淡、克制、抽离**（伊斯人特质，`stability 0.65–0.75, style 0.0–0.05`）；仅极少数关键剧情略带感情 | 0.89–0.90 | 称邵杨为 `Yang` |
| `joshua` | 约书亚 | Joshua | `VN_Joshua_Theo` | `NyrRLaUa44ITSnjwDo9k` | Shared (按需) | `en` | 沉静温和、年轻清朗美式男声 | 0.88 | 熟络后称 `Yang` |
| `dan` | 丹 | Dan | `Brian` | `nPczCjzI2devNBz1zQrb` | Premade | `en` | 成熟稳重磁性低音 | 0.88 | 称邵杨为 `Yang` |
| `ann` | 安 | Ann | `Lily` | `pFZP5JQG7iQjIQuC4Bku` | Premade | `contextual` | 丝绒般冷艳克制的昆扬女性 | 0.86 | 视场景切 ZH/EN |
| `jean` | 让 | Jean | `Liam` | `TX3LPaxmHKxFdv7VOQHJ` | Premade | `en` | 年轻清朗、敏感倔强（默认英文） | 0.90 | 默认英文（称 `Mr. Shao`） |
| `annie` | 安妮 | Annie | `Jessica` | `cgSgspJ2msm6clMCkdW9` | Premade | `en` | 明快青春的同窗少女 | 0.92 | 称邵杨为 `Yang` |

### 4.2 阿卡姆 / 密大 / 欧美人物
| 角色 ID | 中文名 | 音色名 | `voiceId` | 槽位 | 默认语种 | 气质/口音 | 对邵杨称呼 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `dexter` | 德克斯特 | `VN_Dexter_Benedict` | `oaGwHLz3csUaSnc2NBD4` | Shared (按需) | `en` | 优雅考究英式绅士 | `Mr. Shao` |
| `dyer` | 戴尔教授 | `George` | `JBFqnCBsd6RMkjVDRZzb` | Premade | `en` | 温厚绅士学者 | `Mr. Shao` |
| `armitage` | 阿米蒂奇 | `Bill` | `pqHfZKP75CvOlQylNhV4` | Premade | `en` | 苍老渊博图书馆馆长 | `Mr. Shao` |
| `piloson` | 皮洛森教授 | `George` | `JBFqnCBsd6RMkjVDRZzb` | Premade | `en` | 温雅博学生物教授 | `Mr. Shao` |
| `stewart` | 史都华 | `Daniel` | `onwK4e9ZLuTAKqWW03F9` | Premade | `en` | 严谨冷峻学院派/老管家 | `Mr. Shao` |
| `walters` | 沃尔特斯 | `Daniel` | `onwK4e9ZLuTAKqWW03F9` | Premade | `en` | 冷峻威严行政主任 | `Mr. Shao` |
| `hills` | 希尔斯 | `Adam` | `pNInz6obpgDQGcFmaJgB` | Premade | `en` | 沉重压迫 | `Mr. Shao` |
| `douglas` | 道格拉斯 | `Bill` | `pqHfZKP75CvOlQylNhV4` | Premade | `en` | 苍老沉稳老探长 | `Mr. Shao` |
| `jensen` | 简森 | `Eric` | `cjVigY5qzO86Huf0OWal` | Premade | `en` | 温和带沧桑感 | 视剧情阶段 |
| `larry` | 拉里 | `Roger` | `CwhRBWXzGAHq8TQ4Fs17` | Premade | `en` | 随性幽默 | 视关系 |
| `west` | 韦斯特医生 | `Matilda` | `XrExE9yKIg1WjnnlVkGX` | Premade | `en` | 温柔而坚定的女医生（原文 `2.4.txt:383` 为“她”） | `Mr. Shao` / `kid` |
| `nurse` | 护士 | `Matilda` | `XrExE9yKIg1WjnnlVkGX` | Premade | `en` | 利落专业 | `Mr. Shao` |
| `simon_doyle` | 西蒙·道尔 | `Harry` | `SOYHLrjzK2X1ezoPC6cr` | Premade | `en` | 饥饿阴鸷、冷淡带少年感 | `Yang` / 直呼全名 |

### 4.3 炎国 / 江海 / 苍山人物
| 角色 ID | 中文名 | 音色名 | `voiceId` | 槽位 | 默认语种 | 气质/口音 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `li_hua` | 李华 | `VN_LiHua_Ming` | `wRGvBzuCaQQE2Z3xUMlm` | Shared | `zh` | 沉稳克制、标准普通话中年男声 |
| `gu_xuanhan` | 顾玄寒 | `VN_LiHua_Ming`（暂复用） | `wRGvBzuCaQQE2Z3xUMlm` | Shared | `zh` | 冷静青年男声（后续可独立换音色） |
| `lin_xian` | 林仙 | `VN_Aunt_Mei` | `upsDIwcLEC8zo0iyX5kE` | Shared | `zh` | 清雅沉静普通话女声 |
| `shen_shan` | 沈山 | `VN_Uncle_Don` | `bCzyrf4Q5wSnHrOa6I3u` | Shared | `zh` | 松弛磁性京腔男声 |
| `yan_liang` | 闫良 | `VN_ShaoTang_Anzhao` | `XAV9ErNepIMDFPmlJ3pQ` | Shared | `zh` | 爽朗自然京腔青年 |
| `shao_tang` | 邵堂 | `VN_ShaoTang_Sunny` | `HwCQhUOzGkrJRc3JVghq` | Shared | `zh` | 清亮偏高少年/孩童感 |
| `mother` | 邵母 | `VN_Mother_Jade` | `sWFjfLoPg7p07sMt2Cfl` | Shared | `zh` | 温暖自然普通话母亲 |
| `shao_father` | 邵父 | `VN_LiHua_Ming` | `wRGvBzuCaQQE2Z3xUMlm` | Shared | `zh` | 敦厚沉稳父亲 |
| `qi_yan` | 齐研 | `VN_QiYan_Xiaoyu` | `ROYU5z7ZV4pLveqTU0Do` | Shared | `zh` | 甜美柔和年轻女声 |
| `uncle` | 大伯 | `VN_Uncle_Don` | `bCzyrf4Q5wSnHrOa6I3u` | Shared | `zh` | 朴实醇厚京腔大伯 |
| `aunt` | 伯母 | `VN_Aunt_Mei` | `upsDIwcLEC8zo0iyX5kE` | Shared | `zh` | 温和端庄伯母 |
| `village_chief` | 老村长 | `VN_LiHua_Ming`（待换 `Lianyue`） | `wRGvBzuCaQQE2Z3xUMlm` | Shared | `zh` | 苍老稳重 |
| `zhong_chen` | 钟辰 | `VN_LiHua_Ming` | `wRGvBzuCaQQE2Z3xUMlm` | Shared | `zh` | 克制神秘董事长 |

### 4.4 特殊形态 / 待确认绑定（需在配音前定夺）
| 角色 ID | 中文名 | 当前状态 | 建议方案 |
| :--- | :--- | :--- | :--- |
| `carter` | 瑟蕾娜·卡特 | `Lily` | `pFZP5JQG7iQjIQuC4Bku` | Premade | `en` | 冷艳典雅、圣玛丽医院心理医生（**女**） |
| `randolph_carter` | 伦道夫·卡特 | `Daniel` | `onwK4e9ZLuTAKqWW03F9` | Premade | `en` | 温润考究英式绅士、夕阳之城梦行者（**男**） |
| `aurora` | 奥萝拉 | `Sarah` | `EXAVITQu4vr4xnSDxMaL` | Premade | `en` | 年轻优雅、略带敏感（`Mr. Shao`） |
| `reed` | 亚历山大·里德 | `Adam` | `pNInz6obpgDQGcFmaJgB` | Premade | `en` | 四十余岁冷硬沉稳调查领队 |
| `morris` | 莫里斯 | `Callum` | `N2lVS1w4EtoT3dr4eOWO` | Premade | `en` | 冷冽带神经质兴味的金发清道夫 |
| `wainscott` | 韦恩斯科特 | `Charlie` | `IKne3meq5aSn9XLyUdCD` | Premade | `en` | 三十出头爽利强势年轻校长 |
| `chaos_investigator` | 混沌元素女调查员 | `Alice` | `Xb7hH8MSUJpSbSDYk0k2` | Premade | `en` | 尖锐冷峻问询女声 |
| `joe` | 乔·史杜华 | `Laura` | `FGY2WhTYpPnrIDTdsKH5` | Premade | `en` | 爽朗俏皮、年轻灵动的少女感（**女**） | 0.93–0.96 | 人类少女形态禁用男声 |
| `pickman_dispatch` | 皮克曼零号专线 | `Eric` | `cjVigY5qzO86Huf0OWal` | Premade | `en` | 克制干练远程男声（运行时叠加 `comms` 失真） |
| `yith_1925` / `1096` / `1219` | 伊斯（人类躯壳 vs 锥体） | 已支持自动判断 | — | — | `contextual` | **人类躯壳**走人声；**白垩纪/锥体躯壳**走 `yith_click` 音效 |
| `ulthar_cat` | 乌撒的猫 | 猫叫音效 | — | SFX | — | 优先级低于西蒙传音，**暂用猫叫表示说话** |

---

## 五、主要角色常规语气与语调指导

> 作为单章精配与情绪微调的统一基准。所有参数均为干声基准值，空间混响/远程失真由 `SceneAcoustics` 自动叠加；响度落差由 `VoiceManager` 运行时 RMS 自动均衡。

### 5.1 核心主角团与校园角色
| 角色 | 常规语气与语调特征 | 参数基准（`speed` / `stability` / `style`） | 情绪破例与注意事项 |
| :--- | :--- | :--- | :--- |
| **`shao_yang`（邵杨）** | 年轻机灵、随和爽朗、带点大学生吐槽感与冷幽默；对陌生师长礼貌克制，独处嘟囔松弛自然 | `0.90–0.95` / `0.48–0.55` / `0.12–0.20` | 面对真相/生死时收起玩笑，语速放慢、语气沉稳真诚；遇惊吓/突发事件允许喘息与拔高 |
| **`charlie`（查理）** | 浑厚温暖、憨厚仗义、热心肠且容易担心朋友；日常科普带点兴奋，说到食尸鬼身份会略显自卑与小心翼翼 | `0.89–0.93` / `0.48–0.55` / `0.14–0.22` | 谈及脆弱身世时降速、压轻音量；运行时 RMS 自动补齐约 `+8~10 dB` |
| **`grace`（格蕾）** | **伊斯人特质：偏冷淡、冷静、抽离、惜字如金、逻辑至上**，语调平直克制、很少有起伏 | `0.88–0.90` / **`0.65–0.75`** / **`0.00–0.06`** | 仅在极少数关键剧情（如雪夜打趣/并肩担忧）流露一丝极淡的无奈、温和或关切 |
| **`dan`（丹·道格拉斯）** | 成熟稳重、磁性低音、可靠又有阅历感；说话从容简练，带一点学长的沉着压迫与暗藏的温柔 | `0.86–0.91` / `0.52–0.60` / `0.10–0.18` | 提及外公、莫娜母女或被戳中痛处时语气略低沉沙哑，停顿加长 |
| **`joshua`（约书亚）** | 沉静温和、清朗微带疏离与宿命感；不急不躁，像早已知晓结局的年轻先知 | `0.86–0.90` / `0.55–0.62` / `0.08–0.15` | 警示危机时略收紧、降速，保持克制不歇斯底里 |
| **`annie`（安妮）** | 明快青春、温暖自然、情绪外露但不浮夸 | `0.92–0.96` / `0.46–0.54` / `0.16–0.24` | 惊恐/担忧时气息微颤 |
| **`ann`（安）** | 冷艳克制、丝绒质感、话少但一针见血；带一丝非人般的古雅与距离感 | `0.85–0.89` / `0.60–0.68` / `0.06–0.12` | 涉及让（Jean）或昆扬旧事时微微放柔 |
| **`jean`（让）** | 年轻清朗、敏感倔强、默认英文；带点少年防备心与执拗 | `0.89–0.93` / `0.48–0.56` / `0.14–0.22` | 情绪波动时易紧绷或低落 |

### 5.2 阿卡姆 / 密大 / 欧美关键角色
| 角色 | 常规语气与语调特征 | 参数基准（`speed` / `stability` / `style`） | 情绪破例与注意事项 |
| :--- | :--- | :--- | :--- |
| **`dexter`（德克斯特）** | 温润低沉、考究优雅英式绅士，像带着礼貌微笑的危险诱惑者 | `0.84–0.89` / `0.50–0.58` / `0.14–0.22` | 蛊惑或摊牌时语调更轻慢、近乎耳语 |
| **`dyer`（戴尔教授）** | 温厚绅士学者、沉着靠谱、条理分明，偶尔流露对学生的护短 | `0.88–0.92` / `0.55–0.62` / `0.10–0.16` | 遇紧急冲突时果断硬气 |
| **`armitage`（阿米蒂奇）** | 苍老渊博、厚重审慎、如古老档案馆般稳健 | `0.83–0.88` / `0.58–0.65` / `0.08–0.14` | 涉及禁忌秘辛时压低声线、放慢吐字 |
| **`will`（威尔女士）** | 干练锐利、冷峻严谨、气场极强，典型的“刀子嘴豆腐心”严师 | `0.90–0.94` / `0.56–0.62` / `0.10–0.16` | 认可学生时稍放缓，但仍克制不过分热情 |
| **`gilman`（吉尔曼教授）** | 语速飞快、激情澎湃、略带疲惫与疯狂神经质的天才讲师 | `0.90–0.97` / `0.36–0.44` / `0.26–0.38` | 讲到核心禁忌时会骤然压低成危险的耳语与冷笑 |
| **`douglas`（道格拉斯探长）** | 苍老沙哑、厚重愧疚，带老侦探的克制与长辈的脆弱 | `0.82–0.88` / `0.42–0.52` / `0.16–0.26` | 谈及外孙丹与亡女时可微带颤抖与哽咽停顿 |
| **`randolph_carter`（伦道夫·卡特）** | 温润考究英式/新英格兰绅士，带梦境诗意与从容的书卷气 | `0.85–0.90` / `0.56–0.64` / `0.10–0.16` | 危急时刻依旧镇定平稳 |
| **`carter`（瑟蕾娜·卡特）** | 冷静知性、温和专业又带一丝难以捉摸的距离感（心理医生，女） | `0.87–0.91` / `0.58–0.66` / `0.08–0.14` | 暗流涌动时收冷语气 |
| **`simon_doyle`（西蒙·道尔）** | 冷淡阴鸷、语调平直偏凉、带细微少年骄矜与非人疏离感（默认英文） | `0.84–0.90` / `0.58–0.68` / `0.06–0.14` | 嘴硬护短或嘲讽邵杨时带一点轻哼与无奈；脑内传音为低优先级 |
| **`aurora`（奥萝拉）** | 年轻优雅、偏礼貌克制，初期略带惊惧敏感，后期逐渐坚定 | `0.88–0.92` / `0.48–0.56` / `0.14–0.22` | 遇险时可微颤，称呼可随信任演进 |
| **`reed`（里德）** | 四十余岁冷硬沉稳、公事公办带压迫感的调查领队 | `0.88–0.92` / `0.56–0.64` / `0.10–0.16` | 被打脸/震惊时允许短暂失态 |
| **`morris`（莫里斯）** | 冷冽滑头、带点神经质兴味与职业杀手的松弛狠劲 | `0.89–0.94` / `0.44–0.52` / `0.18–0.26` | 被制服求饶时慌乱沙哑 |
| **`wainscott`（韦恩斯科特）** | 三十出头爽利强势、带点不拘小节的江湖气年轻校长 | `0.92–0.96` / `0.44–0.52` / `0.20–0.28` | 护犊子时豪爽大笑 |

### 5.3 炎国 / 江海 / 苍山核心角色（标准普通话 / 京腔）
| 角色 | 常规语气与语调特征 | 参数基准（`speed` / `stability` / `style`） | 备注 |
| :--- | :--- | :--- | :--- |
| **`li_hua`（李华）** | 沉稳克制、成熟干练、处变不惊的异常事务局负责人 | `0.88–0.92` / `0.56–0.64` / `0.08–0.14` | 查出惊人真相时压低、放慢 |
| **`gu_xuanhan`（顾玄寒）** | 冷静理性、略带紧绷与回忆创伤的年轻调查者 | `0.87–0.92` / `0.50–0.58` / `0.12–0.20` | 触及认知封锁痛苦时短促吸气、停顿 |
| **`yan_liang`（闫良）** | 爽朗接地气、带京腔烟火气的仗义发小 | `0.92–0.96` / `0.46–0.54` / `0.16–0.24` | 紧张战斗时直率利落 |
| **`lin_xian`（林仙）** | 清雅沉静、温柔但有主见 | `0.88–0.92` / `0.56–0.64` / `0.10–0.16` | — |
| **`shen_shan`（神山）** | 松弛磁性、带点懒散幽默与高人感 | `0.87–0.91` / `0.52–0.60` / `0.12–0.18` | — |
| **`shao_tang`（邵堂）** | 清亮活泼、偏少年的直率好奇 | `0.92–0.96` / `0.46–0.54` / `0.16–0.22` | — |
| **`qi_yan`（齐研）** | 甜美柔和、自然清脆的年轻女孩 | `0.90–0.94` / `0.50–0.58` / `0.12–0.18` | — |
| **`mother` / `shao_father`（父母）** | 母亲温暖唠叨、关切直白；父亲敦厚稳重、克制护短 | `0.86–0.91` / `0.50–0.58` / `0.12–0.22` | 1.1 情绪剧烈戏份允许大幅放开 `stability`/`style` |

---

## 六、已精配完整章节进度（全六卷 100% 收官）

- **全站进度（`assets/voice/dialogue-offsets.json` 口径）**：**10,719 / 10,719（100%）**，116 个有对白章节全部登记在 `window.VOICE_MANIFEST_CHAPTERS`。
- **第一卷（13/13 = 100%）**：`1.1`–`1.13`（`858 / 858`）
- **第二卷（17/17 = 100%）**：`2.1`–`2.16` + `2.interlude`（`2,178 / 2,178`）
- **第三卷（15/15 = 100%）**：`3.1`–`3.14` + `3.interlude40`（`1,160 / 1,160`；本机补齐 `3.2–3.13` 共 `890` 句，2027-01-01 按逐页口径补录 10 段长独白的 16 处续页、`3.2` 学期信 4 句与 `3.9`/`3.12`/`3.interlude40` 共 8 句系统播报；续页不再并入首句音轨）
- **第四卷（31/31 = 100%）**：`4.1`–`4.28` + `4.interlude58`（`1,865 / 1,865`）
- **第五卷（14/14 = 100%）**：`5.1`–`5.12` + `5.break` + `5.interlude86`（`1,173 / 1,173`）
- **第六卷（30/30 = 100%）**：`6.1`–`6.26` + `6.15.alt`、`6.16.alt` + `6.interlude104`（`3,485 / 3,485`；2027-01-02 按第六版终稿重录并逐句复核精修 `6.17`–`6.26` 共 **`1,752 / 1,752`** 句：本机 OmniVoice-GGUF 合成 `1,750` 句、复用 `1` 句 `6.26@10890`、音效替身 `1` 句 `6.19@4225`，含人工署名纠偏与 `6.24@7753` / `6.26@4849` 漏句补录共 `63` 句、以及 `6.18` 正文修订后 `73` 句偏移顺延对齐；另有西蒙传音 `thought=true` 统一在 `js/voice.js` 叠加轻柔 `colour_shimmer` 音效）
- 已补齐 `3.3`、`3.12`、`3.interlude40`、`5.break`、`5.interlude86`、`4.6`、`4.7`、`4.9`、`4.27`、`6.15`、`6.17`–`6.24`、`6.25`、`6.26`、`6.interlude104` 在 `window.VOICE_MANIFEST_CHAPTERS` 中的注册。

第一卷 13 章已覆盖 858 个有文字的开口对白节点，另保留 1.13 原有 19 个内心独白录音。纯标点、非人音效及旁白不计入开口对白。本轮使用 Starter 套餐，按原文章节偏移绑定。

|章|新录|复用|合计|新录文本字符|
|---|---:|---:|---:|---:|
|1.4 入学测试|55|6|61|4,684|
|1.5 调查员之路|157|5|162|16,091|
|1.7 夜行|71|2|73|6,763|
|1.8 神力测试|72|1|73|5,686|
|1.9 室友的秘密|44|3|47|4,584|
|合计|399|17|416|37,808|

录制完成时，ElevenLabs CLI 显示 Starter 已用 37,808 / 40,000，剩余 2,192 字符。

1.2 末尾 5114 已补齐戴尔关于暑假未收到邮件的后半句。补录 89 字符，Starter 累计已用 37,897 / 40,000，剩余 2,103。

1.11 审计发现原文存在嵌套双引号 typo（`““明白了——””`），导致 `@3710` 仅匹配到空左引号并被跳过、`@3711` 未配音却显示 100%；已修正 `js/volume-speakers.js` 为 `3711` 并使用 `students`（Liam `TX3LPaxmHKxFdv7VOQHJ`）补录干声 `"Understood!"`（11 字符），`1.11` 进度更新为 **57/57**，已同步刷新 `assets/voice/dialogue-offsets.json`。

第二卷短章补录：`2.11 倒数十秒`（[配音稿](docs/voice/2.11.md)，新录 19 句 / 798 字符 + 复用 11 句，**30/30 = 100%**）与 `2.12 天圣几何`（[配音稿](docs/voice/2.12.md)，新录 18 句 / 1,050 字符 + 复用 1 句，含 `hunger` 与 `larry` 留言、另 2 处纯标点静默，**19/19 = 100%**）均已使用 `eleven_v4` 干声录毕并校验通过。旧账号随后用剩余 244 字符补录 `2.1` 开头 `@859`/`@967`/`@1675`（242 字符，旧账号 `39,998 / 40,000`）。

新账号（Starter `30,000` 字符，统一 `eleven_v4` 干声）：
- `2.1 调查员初体验`（[配音稿](docs/voice/2.1.md)）：补齐剩余 84 句 / **10,083** 字符，**112/112 = 100%**（另有开篇 `@63`/`@404` 两条内心独白与 `@3935`/`@4591` 两处静默）。
- `2.2 辛普森公寓`（[配音稿](docs/voice/2.2.md)）：新录 125 句 / **8,481** 字符 + 复用 5 句，**129/129 = 100%**（另 1 处静默 `@5257`）。
- `2.3 隔壁房客`（[配音稿](docs/voice/2.3.md)）：新录 143 句 / **7,825** 字符 + 复用 3 句，**146/146 = 100%**（`lucia` 改用 `Laura` 与格蕾 `Sarah` 区分）。
- `2.4 暗巷追踪`（[配音稿](docs/voice/2.4.md)）：前半段 82 句 / **3,577** 字符 + 复用 6 句（`@0–@4149`），后半段 114 句由后续 Free 账号补齐（实扣 **6,710 / 10,000**，剩 **3,290** 字符，统一 `eleven_v4` 干声），现进度 **202/202 = 100%**。
- 上述 Starter 账号合计新录 **29,966** 字符（含 26 字符 `v4_turbo` 计费实测，Starter 套餐已用 **29,992 / 30,000**，剩 **8** 字符）。

后续 Free 新账号（`10,000` 字符，统一 `eleven_v4` 干声，已接入 `VN_ShaoYang_Muye`）：
- `2.5 北区地下酒吧`（[配音稿](docs/voice/2.5.md)）：补齐剩余 136 句新录 + 2 句复用，总进度 **187/187 = 100%**（跳过 `@454`/`@5806`/`@6575` 纯标点及全部心理活动）。
- `2.8 鹌鹑乡旧案`（[配音稿](docs/voice/2.8.md)）：补齐剩余 84 句新录（连同原有 6 句复用），总进度 **90/90 = 100%**。
- `2.6`（[配音稿](docs/voice/2.6.md)）：开篇 5 句（`@0`/`@158`/`@186`/`@434`/`@451`，`eleven_v4`）+ 5 句复用，其余 **107 句由本机 VoiceStudio / `OmniVoice-GGUF Q8_0` Metal（`steps=48`，精调时长）补齐**，现进度 **117/117 = 100%**（病房走廊独处 5 句走中文）。
- 合计用满 **10,000 / 10,000** 字符（`2.5` + `2.8` + `2.6` 5 句，零浪费）。

待办术语同步：`1.13` 约书亚 `@952`/`@1138` 仍使用旧译 `fetish`、`@991` 使用 `dowsing spell`、`@1480` 漏译 `dragon-seeking`，因定制音色 `VN_Joshua_Theo`（`NyrRLaUa44ITSnjwDo9k`）不在当前 Starter 账号中（`voice_not_found`），暂保留原音频避免同一章换声线，待原音色可用后一并按 `conduit` / `dragon-seeking` 术语重录。

抽屉按对白节点统计，不能代替逐句内容核验。

正文、说话人或配音范围变动后，运行 `node tools/export-story.cjs --write-voice-index` 刷新抽屉索引。仅补录时，抽屉直接比对章节清单，无需重建索引。

---

## 七、本地配音引擎规范（VoiceStudio / OmniVoice-GGUF）

自 `2.6` 起新增并切换为本机 **Apple Silicon Metal** 本地配音方案（零额度、无云端风控，干声质量与停顿感经精调对齐 `eleven_v4`）：

- **应用与模型**：
  - 应用：`/Applications/VoiceStudio.app`（`v0.6.3`）
  - 权重：`~/.cache/omnivoice-gguf/omnivoice-base-Q8_0.gguf`（`626 MB`）+ `omnivoice-tokenizer-Q8_0.gguf`（`276 MB`）
  - 运行时注记：`v0.6.3` DMG 打包二进制的 `LC_RPATH` 指向 CI 临时目录且启用了 Hardened Runtime，须在独立副本上补加 `@executable_path` rpath 并 ad-hoc 重签后运行（不改动 `/Applications/VoiceStudio.app` 本体）
- **核心精调参数与新规则**：
  - `steps`: 常规 **`48`**，高潮/重情绪句（`痛楚/沉痛/决意/哀/吼/颤抖/自白/告诫/叹息/泪/自责/低哑/战栗/揭露/郑重`）提升至 **`56`**
  - `duration`:
    - **中文（`zh`）**：遵循常规母语者语速 **`hanzi / 4.20 + 标点停顿 + 0.24`**（`……=0.28s`，`，/。=0.14s`，短句下限 `1.0s`），再乘以情景 `pace`（急切/怒 `0.90`、轻松 `0.95`、沉郁/低声 `1.12`）
    - **英文（`en`）**：按角色基础语速（`2.25–2.68 words/s`）叠加句末/破折号/省略号停顿与情景 `pace`
  - **长独白自动分段拼接**：单句自然时长 `>16.0s` 时按句末标点自动拆分、锁定同一 `ref`/`steps` 逐段生成并用 `0.24s` 气口拼接为完整 MP3
  - `output`: 统一转码为 **`44.1 kHz / 128 kbps MP3` 干声**（`ffmpeg -ar 44100 -b:a 128k`），混响/失真仍由 `SceneAcoustics` 运行时叠加，响度落差由 `VoiceManager` 运行时均衡
- **多情绪参考干声库（`ref-wav` + `ref-text`，与既有 `voiceId` 严格一一对应）**：
  - `shao_yang`（`en` × 4）：`shao_en`（`2.5@210`）、`shao_en_calm`（`2.5@1224`）、`shao_en_tense`（`2.4@3242` 急切克制，替代原过亢奋的 `1.10@3044`）、`shao_en_warm`（`2.16@10403` 温和自然，替代原过亢奋的 `1.12@4025`）
  - `shao_yang`（`zh` × 4）：`shao_zh`（`5.12@6899` 沉稳平实）、`shao_zh_grave`（`3.14@4948` 沉郁）、`shao_zh_angry`（`1.1@3885` 怒喝）、`shao_zh_light`（`5.1@3039` 轻快）
  - `grace`（`en` × 3）：`grace_en`（`2.4@176`）、`grace_en_stern`（`2.5@315`）、`grace_en_soft`（`2.5@2972`）
  - `charlie`（`en` × 3）：`charlie_en`（`2.5@3390`）、`charlie_en_exc`（`1.7@3570`）、`charlie_en_weak`（`2.11@4369`）
  - `dan`（`en` × 5）：`dan_en`（`2.interlude@1690` 锋利警告）、`dan_cold`（`2.8@5918` 冰冷幽沉）、`dan_calm`（`2.16@12298` 深沉克制）、`dan_warm`（`2.16@12571` 温和从容）、`dan_panic`（`2.8@4018` 喘息慌乱）
  - `dyer`（`en` × 2）：`dyer_en`（`1.3@1017`）、`dyer_grave`（`1.3@3493`）；`carter`（`en` × 2）：`carter_en`（`1.5@5582`）、`carter_stern`（`1.5@5752`）
  - `li_hua`（`zh` × 3）：`li_hua_zh`（`3.14@993`）、`li_hua_light`（`3.14@736`）、`li_hua_grave`（`3.14@4370`）
  - 其他既有干声：`walters`、`joshua`、`ann`、`joe`、`hunger`（×2）、`shen_shan`（×2）、`qi_yan`（×2）、`zhong_chen`、`aunt`、`uncle`、`shao_father`、`mother`、`shao_tang`、`village_chief`、`gu_daxia`、`armitage`、`dexter`、`piloson`、`stewart`、`hills`、`douglas`、`will`、`annie`、`west`、`nelson_pickman`
  - 固定语音设计参考（`DESIGN_REFS`，无既有录音角色）：`editor`（女）、`nurse`、`jean`、`gien_agen`、`benniu`、`yan_liang`（×3）、`lin_xian`、`kp`、`reporter`、`gu_xuanhan`
  - 2027-01-01 第三卷补录用参考干声：`dexter_en`（`1.1@1775` 既有干声）、`system` 系统播报借用 `reporter_zh`（`4.5@4377` 新闻播报）；`douglas_en`（`2.8@905`，`benniu` 沿用）、`ann_en`（`2.16@10996`）、`jean_en`（`3.5@4581`）、`li_hua_zh`（`3.14@993`）、`yan_liang_tired`（`3.13@4967`）、`yan_liang_mad`（`3.13@5596`）
  - 2027-01-02 第六卷 V6（`6.17`–`6.26`）新增独立 `VoiceDesign` 参考干声（不克隆既有角色）：`beth_en`（年轻干练美式低音女声）、`cressida_en`（沉稳中年英式低音女声）、`chaos_deputy_en`（清亮年轻美式高音男声）、`wainscott_en`（30岁出头利落干脆年轻男校长，彻底区分于纳尔逊·皮克曼）、`reed_en`（40余岁沉稳低音资深男领队）、`chaos_investigator_en`（冷静锐利30+女性调查员）；通用角色独立设计参考：`staff_en`（司机/值班员）、`remote_en`（奥萝拉之父电话）、`attendee_en`（听证会英式提问者/罗先生/混沌元素前辈）、`officer_en`（旁听警官）、`dg_investigator_en`（绿色三角洲平头调查员）、`clerk_zh`（山镇旅馆店主）、`girl_zh`（失踪女生）、`doctor_zh`（医院医生/获救父亲）
- **授权提示**：`VoiceStudio` 应用本体为 `AGPL-3.0`，默认 `k2-fsa/OmniVoice` 权重为非商用许可（`CC-BY-NC`；`Serveurperso/OmniVoice-GGUF` 说明页标注 `Apache-2.0`，公开发布/商用前请以对应模型卡为准）；若未来需公开发布且涉及 ElevenLabs 服务条款顾虑，可将参考干声替换为自录或开源许可音频重跑。
