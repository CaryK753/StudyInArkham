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

3. **远程通讯失真处理**
   - 所有电话、专线、对讲机、留声机/远程广播等远端人类语音，在演绎时须呈现**失真/通讯感**。
   - 引擎已通过 [js/scene-acoustics.js](js/scene-acoustics.js) 的 `comms` 声场（`wet: 0.24, decay: 0.65, remote: true`）在运行时自动给 `node.remote` / `node.phoneCall` / `nelson_pickman` / `yith_broadcast` 叠加混响与失真滤波。
   - **音频录制建议**：优先录制**干声（clean/dry）**或极轻室内混响，让失真和空间混响由 `SceneAcoustics` 统一处理，最大化音频跨场景复用率。

4. **中译英（`spokenText`）与邵杨称呼规则**
   - `subtitle` 保留原文中文；`spokenText` 允许合理意译，但必须**地道、自然、口语化、符合角色身份与当下情绪**。
   - 固定译名：`炎国` → `China`、`密大` → `Miskatonic`、`阿卡姆` → `Arkham`、洛夫克拉夫特原著人名沿用原著拼写。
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

- **当前账号额度**：`0 / 10,000` 字符，`voice_limit: 3`（已用 `0/3`），`max_voice_add_edits: 54`/月。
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
| `west` | 韦斯特医生 | `Chris` | `iP95p4xoKVk53GoZ742B` | Premade | `en` | 务实医生 | `Mr. Shao` / `Yang` |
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
| `pickman_dispatch` | 皮克曼零号专线 | `Eric` | `cjVigY5qzO86Huf0OWal` | Premade | `en` | 克制干练远程男声（运行时叠加 `comms` 失真） |
| `yith_1925` / `1096` / `1219` | 伊斯（人类躯壳 vs 锥体） | 已支持自动判断 | — | — | `contextual` | **人类躯壳**走人声；**白垩纪/锥体躯壳**走 `yith_click` 音效 |
| `ulthar_cat` | 乌撒的猫 | 猫叫音效 | — | SFX | — | 优先级低于西蒙传音，**暂用猫叫表示说话** |

---

## 五、已配音章节进度（17 章 / 901 条）

`1.1`, `1.2`, `1.13`, `2.1`, `2.interlude`, `3.1`, `3.14`, `4.1`, `4.17`, `4.28`, `5.1`, `5.2`, `5.3`, `5.4`, `5.6`, `5.7`, `5.12`
