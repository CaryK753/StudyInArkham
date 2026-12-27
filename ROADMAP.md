## 接手复核记录

- 六卷共 110 篇，前两卷保留已有对白表。后四卷已接入书架、卷首、地图与正文，仍在校对。卷三至六的地图地点和出场队伍是初排，章节锚点和专属美术仍需精修。
- 第二卷卡特公馆线（2.9–2.12）的背景与 CG 时机已精修；2.13 开头接入犹格·索托斯头像（`assets/portraits/yog-sothoth.webp`）与专属宇宙背景（`assets/bg/bg-yog-cosmos.webp`）。路线图所列第三卷立绘/换装、背景、CG 与道具已补齐并登记，第三卷现已开放游玩。
- 第三卷演出预排完成一轮精修：15 篇逐句重排场景/配乐/音效/闪回/剧场排版（清除不存在的 `eldritch_horizon` 配乐引用），新增 7 张专属背景并接入冬装、昆扬礼服、信徒异化形态与 3 张 CG、3 件道具；第三卷现已开放游玩。
- 美术第二轮补充：第三卷 7 名角色头像由 SVG 占位换为正式绘制（吉因阿耿、纳尔逊·皮克曼、管家、奔牛、蛇人、顾玄寒、天选者系统），新增 4 套角色状态服设、2 张背景（宾格镇/昆扬列车）、2 张 CG（兰·提戈斯/奈亚黑袍人）与 1 件道具；并为第四至六卷补入 3 张背景、3 张 CG、4 件道具的已完成素材。
- 第三轮精修：补充 13 首公共领域配乐与 12 个 CC0 音效；新增 `arcane` / `omen` / `echo` / `fire` / `rift` / `quake` / `system` / `flash` 全屏特效与 `snow` / `embers` / `mist` / `bubbles` 粒子；校准第三卷发言归属（3.2 奈亚来信改旁白、3.9 李华独白、3.8/3.10/3.11/3.13 银黑意识、间章档案批注）并统一 3.10–3.13 邵杨深夜状态。
- 第四轮精修（第三卷）：补齐 15 篇音效节拍与道具焦点（折刀/通行证/护身符按动作页出现）；3.3 初见撒托城、3.4 时间倒回、间章警局案卷分别接入 `epilogue` / `dream` / `dossier` 剧场排版；3.13 破晓改 `gymnopedie_no1`、起火转 `anguish` 并加晨光 `flash`；新增专属背景 `bg-gallery-clock.webp` 江海艺术馆时间展厅，替换 3.11 后半与 3.12–3.13 对正厅背景的复用。
- 第五轮精修（第三卷）：新增 `bg-train-wreck.webp` 脱轨列车昏暗车厢、`bg-train-washroom.webp` 盥洗室（3.4 全章与 3.5 让醒来的车厢段不再复用荒原外景）、`bg-jianghai-teahouse.webp` 车站旁茶餐厅（3.9 两日前回忆，街头段另用 `jianghai_winter`）、`bg-jianghai-ward.webp` 江海医院单人病房（3.14 全章不再借用第二卷圣玛丽医院背景）。
- 第六轮精修与解锁（第三卷）：新增 `bg-gallery-dark.webp` 断电深夜正厅（3.10 全章）、`bg-security-room.webp` 午夜监控室（间章监控记录）、`bg-surface-night.webp` 星夜荒原（3.8 离开昆扬重返地面）；3.1 结尾回寝室改用 `dorm`。`volumes.js` 将第三卷置为 `playable`、`register-volumes.js` 仅锁定第四至第六卷，书架第三卷卡片改为可进入沙盘。
- 第七轮精修（全局交互 + 3D 沙盘 + 花园咖啡 + 第三卷心理/战损校准）：修复 Safari 美术鉴赏馆居中与按钮原生白底样式，鉴赏馆新增「场景背景」分页与 `#/gallery/bg` 路由；新增 `js/volume3-thoughts.js` 人工逐条绑定第三卷全部 217 处 `（）` 心理描写；实装通话远程演绎规则（展示通讯手机道具、隐藏远方立绘、对话框显示远方头像）；新增点击舞台空白处推进与「回顾」弹窗点击直跳；全部 3D 房间模型补齐左右满高侧墙（仅挖空天花板与正面墙）；第一卷沙盘地区名统一改用原著说法「炎国 · 江海」；补齐花园咖啡背景 `bg-garden-cafe.webp` 与严格按既有立绘重绘的 2 张剧情 CG（`cg-garden-cafe-ann.webp`、`cg-garden-cafe-trio.webp`）；收紧第三卷邵杨战损立绘至仅真正受伤/透支的节点。让·雅布兽形伊莫比合 3 张图因图像配额暂时耗尽，已记入 P0 待配额恢复后按 `jean-profile.webp` 重绘。
- 后四卷保留未署名引语和待核实归属，含书名、反讽用语及嵌套引文。运行 `node tools/export-story.cjs` 校验文本回拼、演员、镜头和资源，最后一列为待核页数。指定独立输出目录可生成六卷 JSON 和素材表。
- 已接入四名角色、五种异态、八张背景和四张 CG。角色姓名、素材路径以原作 main 和实际注册表为准。
- 31 首配乐已转为 96 kbps（新增 13 首 Kevin MacLeod CC BY 4.0 曲目）。36 个 WAV 音效可解码（新增 12 个 ESC-50 CC0 音效），授权分别见 CC0 与公共领域署名记录。
- 本地模拟配音已测，外部声线尚待授权实测。暂缓引擎迁移。

# VividNovel《我在阿卡姆读大学》项目路线图与交接文档

> 最后更新：2026-12-26  
> 适用对象：后续接手的开发者 / AI Agent  
> 核心红线：**严格仅改编原著 `main` 分支（`/Users/cary/Desktop/文章/akam`，项目内替身 `akam的替身`），严禁读取 `fanfic/*` 二创分支。第四至第六卷在完成逐句精修前保持 `upcoming` 锁定状态（第一卷至第三卷已开放游玩）。**

---

## 一、项目现状总览（已完成）

| 模块 | 当前状态 | 关键指标 / 说明 |
| :--- | :--- | :--- |
| **可玩剧情范围** | 第一卷（`1.1`–`1.13`）+ 第二卷（`2.1`–`2.16` + `2.interlude`）+ 第三卷（`3.1`–`3.14` + `3.interlude40`）共 **45 篇** | 全量 **8,400 个演出节点**；原文导航尾注已彻底清理 |
| **精确对白归属** | 两卷均采用**逐句原文通读精确 UTF-16 偏移表** | 第一卷 `js/volume-speakers.js` + 第二卷 `js/volume2-speakers.js`（2,164 句对白 / 22 位说话人 / 0 启发式猜词 / 0 偏移错位） |
| **舞台动态出场** | 第二卷接入 `refineVol2Cast()` 分场景动态裁剪 | 自动按 `————` 与场景切换刷新出场人物；0 提前站场、0 长期僵立 |
| **多形态角色架构** | 已在 `characters.js` / `live2d.js` / `engine.js` 实装 `forms` | 支持查理（食尸鬼血脉）、丹（廷达罗斯异化）、史都华（修格斯异变）、格蕾（伊斯共鸣）；含独立立绘热插拔与实时绘画级气场渲染 |
| **剧场排版动画** | 已实装无对话框全屏剧场文字层 `#cinema-text-layer` | 5 种剧情预设（`dossier` / `impact` / `dream` / `arcane` / `epilogue`），已在第二卷 5 处关键剧情实装 |
| **闪回回忆动画** | 已实装 `flashback` 胶片回忆转场与常驻滤镜层 | 暖白光爆切入/切出 + 16mm 复古棕调滤镜、上下影院黑边、动态胶片划痕与顶部回忆眉标，已在 `2.8` / `2.11` / `2.16` 接入 |
| **3D 沙盘地图** | 已建成 **10 座大区域沙盘**（含 3–6 卷预建）+ 多套室内剖面 | `124×92` 阿卡姆全城环抱密大 + `42×30` 鹌鹑乡 + 上海/太平洋/东海岸 + 预建 **6 座后续卷大型沙盘**（深地昆扬撒托城 `depths`、白垩纪纳克特 `cretaceous`、1692 塞勒姆 `salem`、炎国苍山 `mountain`、炎国江海大学 `jianghaiUni`、深海沉船 `wreck`）与 **1920s 艺术馆展厅**室内剖面 `galleryHall` |
| **UI、路由与部署** | 完整 Hash SPA 路由 + 美术鉴赏馆 + Vercel 公开部署 | 支持 `#/bookshelf`、`#/atlas/<vol>`、`#/play/<vol>/<ch>`、`#/gallery`、`#/inspector`；六卷专属居中开场动画与匹配 BGM；小节半透明主场景开篇卡 + 3 秒倒计时自动返图；已公开部署至 `https://studyinakam.vercel.app/` |
| **美术与资源体积** | 11 名主要角色 Live2D 透明立绘 + 6 卷封面 + 19 背景 + 9 CG + 道具 | 全量 81 个视觉资产已转为高画质 **WebP**，总 `assets/` 从 `275.06 MB → 114.60 MB`（视觉资源压缩 89.3%） |
| **音频与配音** | 31 首 CC-BY BGM + 36 个 CC0/公共领域 WAV 音效 + TTS 引擎 | 书架/地图/演绎独立 BGM 切换；支持浏览器语音、ElevenLabs API 与 OpenAI 兼容 TTS |

---

## 二、核心代码与资源索引（交接速查）

- **入口与样式**：[index.html](index.html)、[css/interface.css](css/interface.css)、[css/book.css](css/book.css)、[css/atlas.css](css/atlas.css)
- **画风规范**：[STYLE_GUIDE_R1999.md](STYLE_GUIDE_R1999.md)（《重返未来：1999》伪厚涂写实画风）
- **角色与背景注册**：[js/characters.js](js/characters.js)、[js/dialogue-avatar.js](js/dialogue-avatar.js)
- **分卷与剧本流水线**：
  - [js/data/volumes.js](js/data/volumes.js)（全 6 卷元数据与开场/尾声配置）
  - [js/volume-speakers.js](js/volume-speakers.js) / [js/volume2-speakers.js](js/volume2-speakers.js)（逐句精确说话人偏移表）
  - [js/story-dialogue.js](js/story-dialogue.js) / [js/story-direction.js](js/story-direction.js) / [js/script.js](js/script.js)（对白切分、内心独白、分页与 `refineVol2Cast`）
  - [js/story-cues.js](js/story-cues.js) / [js/story-cues-volume1-tail.js](js/story-cues-volume1-tail.js) / [js/story-cues-volume2.js](js/story-cues-volume2.js)（场景、BGM、SFX、CG、道具与 `cinema` 剧场文字提示）
- **Live2D 与演出引擎**：[js/live2d.js](js/live2d.js)、[js/live2d-pose.js](js/live2d-pose.js)、[js/engine.js](js/engine.js)、[js/volume-opening.js](js/volume-opening.js)
- **3D 沙盘模块**：[js/atlas/world-blueprint.js](js/atlas/world-blueprint.js)、[js/atlas/places.js](js/atlas/places.js)、[js/atlas/scenery.js](js/atlas/scenery.js)、[js/atlas/models.js](js/atlas/models.js)、[js/atlas/atlas.js](js/atlas/atlas.js)
- **考据图纸存档**：[assets/maps-ref/](assets/maps-ref/)（含 Lovecraft 1934 阿卡姆原图与 `arkham-blueprint.json`）

---

## 三、待办事项清单（ROADMAP）

### P0 · 美术资源补齐

> 说明：生成新立绘或事件 CG 前**务必先核对原著 `main:02-人物/` 设定，并将既有角色立绘作为视觉参考图传入**，统一采用《重返未来：1999》伪厚涂写实画风；立绘采用纯白/纯中灰棚拍背景抠图后转 RGBA WebP（`quality=90+`）并在 `js/characters.js` 校准 `face` / `avatar` 坐标。

#### 0. 让·雅布兽形伊莫比合改造系列（已重绘并接入）
- [x] **让·雅布 · 兽形伊莫比合常态立绘** → `assets/sprites/jean-imobihuo.webp`
  - **必须参考既有立绘** `assets/sprites/jean-profile.webp`：保留原立绘的橄榄灰/青铜调昆扬肤色、短黑碎发、锐利眉形与琥珀金瞳（改为失神空洞态），杜绝偏欧化棕发白皮。
  - **改造造型**：接近兽形的夸张佝偻体态，背部与双肩铆接青铜带刺机械骨架，双臂整体替换为粗大畸长的斑驳青铜/黑铁兽爪机械前肢与活塞连杆，残破蓝金昆扬衣襟下露出瘦削伤痕躯干。
- [x] **让·雅布 · 兽形伊莫比合绷带态立绘** → `assets/sprites/jean-imobihuo-bandaged.webp`
  - 与上条保持完全一致的面容（参考 `jean-profile.webp`）与兽形机械改造轮廓，在躯干、颈部、机械接口与额头缠绕渗血粗麻绷带。
- [x] **撒托斗兽场掀盔 CG（让 vs 另一具伊莫比合）** → `assets/cg/jean-unmask.webp`
  - 让的面容、短黑碎发与橄榄灰肤色严格对齐 `assets/sprites/jean-profile.webp`，身体为夸张兽形伊莫比合；
  - **关键修正**：斗兽场中拎起让并掀飞其古典铁头盔的对手改为**另一具更庞大的重装机械改造伊莫比合**（而非有角猿猴兽形怪物）。
- [ ] **第四卷《他来自白垩纪》美术、配乐与音效需求总表（主要人物与场景已接入，服装状态继续细化）**
  - **画风约束**：所有立绘、形态变体、背景、道具**及事件 CG** 须严格遵守 [README.md](README.md) 与 [STYLE_GUIDE_R1999.md](STYLE_GUIDE_R1999.md)（《重返未来：1999》伪厚涂写实画风，强制传入既有立绘/背景作为视觉参考图，严禁脱离既有设计）。
  - **新增角色立绘与头像（`assets/sprites/` / `assets/portraits/`，当前用 `extra.svg` 或既有立绘暂代，待配额恢复后独立绘制）**：
    - `yith_1219`（“伊斯1219”，圆锥体暂共用 `yith-cone.webp`）、`yith_1925`（伊斯1925，圆锥体暂共用 `yith-cone.webp`）、`yith_1096`（伊斯1096）、`yith_admin`（纳克特管理者）、`yith_soldier`（伊斯士兵）、`yith_broadcast`（纳克特广播）
    - `yith_shao`（注册名：**“伊斯1219”**，自 `4.19 @3602` 格蕾揭穿后即刻切为 `伊斯1925`）：必须基于既有 `assets/sprites/shao-academy.webp` 重绘独立新立绘（严禁用滤镜敷衍），外貌/发型/校服与邵杨常态高度一致，但神态更克制冷静、少活泼开朗感。
    - `cotton_mather`（现代的小柯顿·马瑟，随查理误入1692；不是1692年的审判者）、`salem_mather`（马瑟大人，1692）、`salem_guard`（塞勒姆警卫）、`keziah`（凯夏·梅森，含蛇人真身）、`black_man`（黑皮肤的男人，奈亚化身）、`oberon`（奥伯伦·詹金，教团祭司）、`brown_jenkin`（布朗·詹金，人面鼠妖）、`simon_doyle`（西蒙·道尔，银黑蛇龙低语）
    - `jensen`（简森·德雷克，密大高年级学生）、`xiaowei`（维莱娜/小维）、`mazurewicz`（马祖尔维奇）、`ellie`（艾莉·德斯罗切斯）、`wilmarth`（威尔玛斯教授）、`miskatonic_boy`（后桌男生）、`dark_voice`（黑暗中的声音）、`outsider`（1935 澳洲神秘男子）、`ancient_girl`（苍山女孩）、`taxi_driver`（马瑟先生 · 出租车司机）、`freeborn`（弗利伯恩教授）
    - `elder_thing`（古老者，桶形星首海星辐射对称体）、`shoggoth`（修格斯/修叽）、`flying_polyp`（飞天水螅，半隐形肉质风啸生物）
    - *(已复用既有正式立绘/头像：`younger` 小皮洛森教授、`stewart`、`dan`、`charlie`、`grace`、`joshua`、`annie`、`hills`、`dexter`、`dyer`、`li_hua`、`lin_xian`、`ann`)*
  - **新增场景背景（`assets/bg/`，16:9 WebP）**：
    - 白垩纪线：`bg-pnakotus-citadel.webp`（纳克特砂岩巨城与黑玄武岩高塔全景）、`bg-gondwana-coast.webp`（一亿年前冈瓦纳/澳洲与南极海岸丛林）、`bg-polyp-ruins.webp`（飞天水螅封锁的地下玄武岩裂隙）、`bg-elder-city.webp`（古老者星形极地高塔与白雾边界）
    - 现代与历史线：`bg-meadow-hill.webp`（阿卡姆北郊草甸山、溪谷白石与五朔节石阵）、`bg-exhibition-hall.webp`（五朔节展览馆毒尘战厅）、`bg-salem-prison.webp`（1692 塞勒姆石牢内部）、`bg-australia-1935.webp`（1935 澳洲赤红荒漠废墟）、`bg-ancient-yan-shao.webp`（古代炎国苍州邵家与苍山夜星）
  - **新增事件 CG（`assets/cg/`，16:9 WebP，强制参考既有立绘）**：
    - `cg-4-pnakotus-sunset.webp`（白垩纪落日下初醒纳克特巨城）
    - `cg-4-polyp-ambush.webp`（电击炮撕裂地下裂隙中的飞天水螅）
    - `cg-4-prophecy-painting.webp`（约书亚展示预言画《邵杨在纳克特》）
    - `cg-4-salem-trial.webp`（1692 塞勒姆火把夜林逃亡与查理退回人形）
    - `cg-4-dan-toxic-dust.webp`（五朔节展览馆中被毒尘限制、无法变回本体的丹以人形硬抗蓝绿结晶）
    - `cg-4-1935-ruins.webp`（1935 年澳大利亚遗迹重见天日与时间落幕）
    - `cg-4-cangshan-promise.webp`（古代炎国苍山夜星下 1925 与小女孩立约）
  - **新增关键道具（`assets/props/`，透明 RGBA WebP）**：
    - `prop-pnakotic-manuscript.webp`（《纳克特抄本》残页）、`prop-prophecy-sketch.webp`（《邵杨在纳克特》预言素描）、`prop-recording-tape.webp`（简森/1925 跨时空录音磁带）、`prop-tzetza-bell.webp`（特兹查波特尔银铃）
  - **配乐与音效（✅ 已完成落地）**：
    - ✅ 新增 4 首 Kevin MacLeod CC BY 4.0 配乐（`echoes_of_time.mp3`、`unseen_horrors.mp3`、`rites.mp3`、`ancient_rite.mp3`），已转 96 kbps 并登记进 `js/audio.js`、`assets/bgm/ATTRIBUTION.md` 与 `js/story-cues-volume4.js`。
    - ✅ 新增 7 个原创 CC0 合成音效（`yith_swap.wav`、`lightning_gun.wav`、`polyp_whistle.wav`、`toxic_hiss.wav`、`ritual_drum.wav`、`rope_bind.wav`、`tape_click.wav`），已登记进 `js/audio.js`、`assets/sfx/ATTRIBUTION.md` 与 `js/story-cues-volume4.js`。

#### 第四卷后续美术补齐（本批）

- [x] 新增12张完整16:9背景：玄武岩交换室、移动储藏间大图书馆、医疗点及破坏态、李华办公室、五朔节夜祭、马瑟地窖、白垩纪风暴林与内海夜航、纳克特电弧城防、恐怖猎手围攻光罩、林缘赛特之光。按原文换场，分别替换日景/通用室内占位。
- [x] 扩展小柯顿·马瑟、卡莎、奥伯伦与凯夏完整立绘；补查理脱险破损衣装、格蕾卸装、1096停滞块固定伤处、凯夏蛇人、邵杨/1925翼龙形态。卡莎隔墙说话时使用头像，看到牢房内部后才显示受伤坐姿；按共同舞台标尺校准新立绘大小。
- [x] 新增 `cg-4-pterosaur-flight.webp`（双翼龙吊运三具伊斯躯体）与 `cg-4-dexter-bargain.webp`（德克斯特与拒绝离去的银黑蛇龙），正文动作页接入；翼龙夜航不再显示直立伊斯立绘。新增手电筒式小型电击炮，不再用现代手持电击器冒充野外炮台。
- [x] 顺带补第三卷安为让包扎CG/医疗包，第五卷夏日江海/大学/仓库/工作室背景与角色状态、蝴蝶镇纸等筹备美术。第五卷保持未开放，齐颜外貌注明为改编设计。
- [x] 校正 `4.3:4686` 的预言台词归属为奥伯伦（原文“在战斗中，他说了一句话”指向奥伯伦）；校准查理破墙半兽化、林中完全兽化及展览馆丹的结晶人形。25个关键场面/形态浏览器检查通过，356张登记图片解码无失败；鉴赏馆检索、大图及蛇人形态切换通过。原文完整拼接与未署名对白检查继续通过。
- [ ] 第四卷总项继续保留：支线人物完整立绘、更多表情服装与其他事件CG仍需逐批补充。

#### 第二至第五卷美术精修：丹、关键物品与第三卷风格

- [x] 本批新增22张、重绘8张生产用图片，统一登记进正文或美术鉴赏馆；无新增配乐。
- [x] 丹保留黑发、蓝绿流转虹膜、桀骜骨相与调酒师服装识别，重做克制常态，补递出物品、戒备与怀疑动作；完全兽化/结晶状态仍按原著独立使用。
- [x] `2.16` 河岸新增“这不是烟”CG与含糖缠结储存条特写。原著只写细长、加糖、味似饼干；具体外形为改编设计，无点燃、烟灰或燃烧烟雾。
- [x] 第三卷重绘5张CG：撒托城门、恩凯心口白光、三眼六螯兰·提戈斯、李华火场救援、黑袍人心口银黑物质；替换3张背景并增补夜间展灯/火场版本。原著艺术馆是郊外小型私人展览馆，已去掉宫殿式连续拱顶。银黑异变来自黑袍人的心口，不是展柜爆出人形。
- [x] 第四卷新增五朔节风衣/最后对峙形态、“空枪”CG、改装M1911、偏方三八面体复制品、地窖笔记与银色金属条。纠正M1911物品图持续覆盖十几页的问题；白垩纪野外炮台、手电筒式电击炮与改装手枪不混用。
- [x] 第五卷新增仓库生活区、桌球馆、仓库起火、星之彩离去、无光废墟5张背景与背出沈山CG；新增钟辰站姿/跪拜。黄金蜂蜜酒复用已有物品美术。新资源可在鉴赏馆第五卷筛选查看；保持筹备状态，不把未完成的对白提前开放。钟辰的具体五官为改编设计。
- [x] 浏览器28处关键场面/形态切换及第五卷筛选、大图、姿态切换通过；377张登记图片解码无失败。已开放卷原文完整拼接、说话人登记、形态与非说话者暗化检查通过。
- [ ] 后续继续细化第三卷昆扬列车、议会/客房等存量美术及第四、五卷其他支线资源；不把本批结果记为全卷美术全部完成。

#### 第三、四卷本轮接手核验

- [x] 浏览器遍历 4,463 次角色、形态或场景组合切换，未发现页面异常或资源请求失败。
- [x] 第三卷 25 个、第四卷 51 个停靠点校正默认视角站位，头部和身体射线检查、棋子包围盒重叠检查通过。
- [x] 让的两种兽形机械改造态及斗兽场掀盔 CG 已重绘并接入原有动作页。
- [x] 伊斯1219、1096、1925、管理者独立本体图，伊斯邵独立立绘，更新三眼球形头部的沙盘棋子。
- [x] 新增简森、马瑟、凯夏/卡莎、詹金、古老者、人面鼠等独立头像。4.16 使用卡莎名牌与囚禁中的年轻形象。
- [x] 修复伊斯邵对白与邵杨身体高亮、口型和身份名牌绑定，保留 4.19 的揭露时点。
- [x] 新增并登记冈瓦纳湖畔、纳克特巨城、塞勒姆地牢、1935澳洲遗迹、地下裂隙、古老者城、草甸山、毒尘展览厅与古代苍州背景；按原文地点接入。
- [x] 银铃、跨时空录音道具与电击炮突围、塞勒姆脱险、苍山约定 CG 已接入。
- [x] 预言画按 4.2 的白色椭球石、十三人、摊开书本与红点重绘，接入 4.2:4577。
- [x] 新增古代苍州空背景、丹毒尘战、1935遗迹、纳克特落日及新版伊斯群像插图。
- [x] 伊斯士兵独立装备图已接入；原著未明确描述的次要角色五官和配饰按时代与项目既有画风补绘。
- [x] 裁除 `assets/props/prop-pnakotic-manuscript.webp` 右侧孤立细白边。
- [x] 补全第四卷 3 个剩余 `extra.svg` 占位头像（`4.4` `voice` → `night-hunger.webp`、`4.5` `junior_voice` → `v4-miskatonic_boy.webp`、`4.24` `dark_voice` → `v2-shade.webp`）。
- [x] 实装第四卷幕间专属演出层 `#transmission-layer`：`4.interlude51`（跨时空 `T:`/`R:` 通讯终端 + `ERROR` 故障闪动 + 手记 + 残卷 + 1925 独白）与 `4.interlude58`（简森·德雷克磁带双盘旋转播放机 + `DATA 01`–`DATA 17` 轨号与损坏态）。
- [x] 本地解封第五卷《清凉一夏》路由与书架入口（`5.4`–`5.6`/`5.interlude86` 接入 `cangshan_temple`，`5.11`–`5.12` 指向 `jianghaiUni` 3D 沙盘）。
- [x] 已完成：3.7 `jeanUnmask` CG 抬高避开对话框、让（改造形态）立绘脚部与人类角色齐平、3.8 越洋来电远方角色只显示头像不再残留立绘、小章节结束黑场（`to be continued...` / `The End.`）过渡 3D 沙盘防闪烁淡出（含 `outroFadeTimer` 防竞态）。
- [x] 已完成：书架首页合并为单个「美术资源」按钮，重绘为古书样式（书签切换 `人物 35` / `物品 41` / `CG 54` / `背景 84`、关键词检索 + 卷别/多形态筛选、左页全资源含人物立绘滚轮缩放/拖拽平移/双击放大、右页档案与全部形态切换）；顺手裁除 `prop-tzetza-bell.webp` 底部残留的抄本裁边。
- [x] 已完成：2.15（`n >= 1052`）与 2.16 邵杨/格蕾/查理冬季服装切换；3.1 纳尔逊·皮克曼留声装置头像与远端标识；3.2 奈亚拉托提普来信全篇（556–927）展示信件物品图与 `dexter` 头像。
- [x] 已完成（2026-12-27 生图恢复后）：
  - 局部修复 `assets/cg/dexter-encounter.webp` 德克斯特左手腕穿入木桌面的穿模问题（左手臂/五指自然平放于完整木桌面，其余构图、光照与人物完全保持不变）。
  - 参考 `assets/portraits/annie.webp` 生成安妮（`annie`）独立立绘 `assets/sprites/annie-profile.webp`（`832×1248` RGBA，面部与头像坐标校准完成），已注册进 `js/characters.js` 接入 `1.13` / `4.1` / `4.18` / `4.21` 舞台立绘与古书「美术资源」（总计 36 位角色）。
- [ ] 配角服装、表情、受伤状态的进一步扩充继续按原文出场推进。
- [ ] **新增专属 CG（配额恢复后补绘）**：
  - `assets/cg/cg-4-white-stone-vision.webp`（`4.1` 邵杨经草甸山溪谷时的朦胧幻觉：月下溪谷中心光滑白石祭石、十余名隐于阴影的兜帽斗篷教徒、铁扣黑皮古籍、新鲜血迹与被束缚的祭品轮廓；当前暂以 `meadow_hill` 背景 + `warp` 扭曲 + `mind_surge` 音效过渡）。
  - `assets/cg/cg-4-jensen-window.webp` / `assets/bg/bg-st-mary-window.webp`（`4.3` 圣玛丽医院红砖窗外仰视：初春枯枝下的病房玻璃窗，窗内反射出简森·德雷克锐利平静的目光与窗外等候的邵杨；当前暂以 `hospital` 背景 + `jensen` 远端头像过渡）。
  - `assets/cg/cg-4-jensen-cult-trio.webp`（`4.3` 简森眼神传视画面一：佝偻老妇人凯夏·梅森、身旁人面鼠布朗·詹金与身后背对画面的黑袍高大男子“黑色之人”奈亚拉托提普）。
  - `assets/cg/cg-4-pickman-hotel-purple.webp`（`4.3` 简森眼神传视画面二：七年前夜晚寂静的皮克曼街东197号豪华旅馆，顶层窗口透出诡异幽紫光芒）。
  - `assets/cg/cg-4-hotel-hypergeometry.webp`（`4.3` 简森眼神传视画面：豪华旅馆顶层标间天花板角落出现令人窒息的倾斜非欧几里得夹角线条与空间缝隙；不再复用卡特地下室 `carter-geometry.webp`，当前暂用房间背景 + `warp` 扭曲过渡）。
  - `assets/cg/cg-4-jensen-attic-oberon.webp`（`4.3` 简森回忆：狭小木质夹层阁楼、地面三角形深坑、受缚第一视角下奥伯伦·詹金摘下面罩兜帽露出湛蓝双眸与颈部蔓延黑纹）。
  - `assets/cg/cg-4-vicena-purple-eyes.webp`（`4.3` 简森回忆：紫雾中现身并显出蛇人真身的维茜娜/小维睁开紫色双眼，匕首与三角形深坑的终局一幕）。
  - `assets/props/prop-witch-ritual-bowl.webp`（`4.3` 关键物品：刻满华丽诡异花纹、碗口留有干涸血迹的祭祀碗）。
  - `assets/props/prop-witch-ritual-dagger.webp`（`4.3` 关键物品：夹层密室中反着冷光的祭祀匕首；区别于邵杨的现代折刀 `prop-nyarlathotep-knife.webp`）。
- [ ] **载具 Foley 音效细化（待补）**：当前无 `elevenlabs` CLI 环境，暂复用 `door.wav` / `engine.wav` / `steps.wav`；后续可生成独立 `car_door_open.mp3`、`car_door_close.mp3` 区分上下车开关车门。
- [ ] **全局硬规则（长期约束）**：所有已拥有立绘的角色（尤其与主角团关系较深者）在剧情实际出场时必须使用舞台立绘，不得仅展示方形头像；后续需继续排查各卷仅用头像且戏份较重的人物（如安妮、简森、小维、艾莉、卡莎等）并按优先级补绘独立立绘注册进 `window.CHARACTERS`。

#### 1. 第二卷缺失重要人物立绘
- [x] **哈维·沃尔特斯（`walters`）** → `assets/sprites/walters-profile.webp`
  - 原著设定：面容英俊、身材高大、略显肥胖但带几分病态虚弱感；前记者出身、纽约私家侦探社负责人，1920s 粗花呢西装与风衣、随身皮面笔记本。
- [x] **亨利·阿米蒂奇教授（`armitage`）** → `assets/sprites/armitage-profile.webp`
  - 原著设定：矮胖秃顶、两侧蓬松银发、戴圆框眼镜、极其热情健谈的奥恩图书馆馆长，怀抱古旧皮面典籍。
- [x] **乔·史都华（`joe`）** → `assets/sprites/joe-profile.webp`
  - 原著设定：修格斯主宰独立分裂体，外表为小巧可爱、健谈轻快的密大女生，气质中暗藏一丝非人疏离感。
- [x] **瑟蕾娜·卡特医生（`carter`）** → `assets/sprites/carter-profile.webp`
  - 原著设定：圣玛丽医院精神科女医生（伦道夫·卡特侄孙女），温和而直率，1920s 医师白袍与知性装束。

#### 2. 多形态角色专属异化立绘（`forms.*.sprite` 热插拔位已就绪）
- [x] **丹·道格拉斯 · 廷达罗斯异化态** → `assets/sprites/dan-tindalos.webp`（非欧几何锐角晶格、冰蓝/翠绿双瞳辉光、时空裂隙雾气）
- [x] **查理·皮克曼 · 食尸鬼血脉态** → `assets/sprites/charlie-ghoul.webp`（冷白肤色、竖瞳微光、森寒临战压迫感）
- [x] **波尔波·史都华 · 修格斯异变态** → `assets/sprites/stewart-shoggoth.webp`（礼貌西装崩解为漆黑原生质潮水与多眼微光）
- [x] **乔·史都华 · 修格斯原生质态** → `assets/sprites/joe-shoggoth.webp`（暗色半透明原生质触须与虹彩微光）
- [x] **格蕾·匹斯里 · 伊斯精神共鸣态** → `assets/sprites/grace-yith.webp`（跨越时间洪流的琥珀金微光与冷峻观测者姿态）

#### 3. 第二卷专属场景背景与关键 CG 补全
- [x] **新背景（`assets/bg/`）**：低地南区阴雨暗巷、辛普森公寓室内、北区地下酒吧内景、鹌鹑乡白雾小镇街道、道格拉斯老宅客厅、旧卡特公馆外观（夜雨）、密斯卡托尼克冬夜河畔（赛船餐厅）。
- [x] **新事件 CG（`assets/cg/`）**：`2.4` 暗巷电击炮追击、`2.10` 破门而入与吊灯坠落激战、`2.15`/`2.16` 赛船冬夜河岸对话。

---

### P1 · 剧情演出精修与后续卷制作

- [x] **剧场排版动画（`cinema`）扩展**：
  - 在第二卷 `2.16` 冬夜河畔结尾接入 `epilogue` 电影字幕风；
  - 评估在第一卷 `1.2` 高空深渊梦境、`1.4` 档案馆旧印爆发、`1.7` 午夜饥饿独白中引入 `dream` / `impact` / `arcane`。
- [x] **公共领域配乐、音效与演出特效扩展**：新增 13 首 Kevin MacLeod（CC BY 4.0）配乐、12 个 ESC-50（CC0）音效，扩展 `SceneEffects`（`arcane` / `omen` / `echo` / `fire` / `rift` / `quake` / `system` / `flash`）与粒子模式（`snow` / `embers` / `mist` / `bubbles`），并接入第三卷场景。
- [ ] **第二卷精细情绪与特效标注**：在 `js/story-dialogue.js` 的 `utterances` 中为第二卷高潮对白（`2.5` 酒吧对峙、`2.10` 卡特公馆混战、`2.13` 守秘人揭秘）补充逐句情绪（`shock` / `angry` / `uneasy` / `happy`）与音效微调。
- [x] **第三卷《寒假生活》精修完成并开放游玩**；- [ ] **第四至第六卷筹备**（第四卷已开放，第五至第六卷保持 `upcoming` 锁定）：
  - [x] 无中文纯艺术书架封面 `III`–`VI` 与 6 卷专属开场动画（SVG + Canvas + 主题 BGM）已就绪；
  - [x] **7 座后续卷核心 3D 沙盘区域与室内剖面**已建成：
    - `depths`（`48×36`，`subterranean_blue`）：第三/六卷深地昆扬撒托城三层黑玄武岩神殿、荧光地下冥河、石桥、晶簇与石笋；
    - `cretaceous`（`56×42`，`cretaceous_amber`）：第四卷白垩纪纳克特大图书馆三层砂岩巨构、伊斯黄金时间环尖塔、古河道与巨型桫椤林；
    - `salem`（`44×32`，`salem_night`）：第四卷 1692 塞勒姆古镇夜色、清教尖顶石教堂、广场篝火、殖民地暗木民居与枯黑橡树林；
    - `mountain`（`48×36`，`alpine_mist`）：第五卷炎国苍山群峰、瀑布玉带溪、朱红山门牌坊、黛瓦古观、东侧八角亭与青松红枫；
    - `jianghaiUni`（`48×36`，`summer_sun`）：第五卷炎国江海大学夏日校区、红砖钟塔主教学楼、生物学系玻璃顶实验楼、图书馆、喷泉广场与梧桐大道；
    - `wreck`（`48×36`，`abyss_indigo`）：第六卷幽蓝海底倾斜古帆船残骸、幽紫《死灵之书》船长室、断裂主桅帆布与珊瑚暗礁；
    - `galleryHall`（室内剖面，`indoor_dim`）：第三/四卷 1920s 典雅艺术馆展厅、红毯展道、镀金微光画框与丝绒围栏雕像台。
  - [ ] 后续 3D 沙盘精细化（按解锁进度补齐）：
    - 解锁每一卷前，按原著时间线为其全部小节补齐公历日期（`YYYY.MM.DD`）与精确 `STOP_ANCHORS` 棋子站位。
  - [ ] 剧本与演出精修流水线（每卷解锁前必做）：清洗原文 → 人工级通读标注 `volume3-speakers.js`…`volume6-speakers.js`（清零 `unassigned`）→ 编写富演出 `story-cues-volume3.js`…`volume6.js`（场景、CG、道具、闪回、`cinema` 剧场文字、BGM/SFX）→ 实装分场景出场裁剪。

#### 后续卷（第三至第六卷）美术资源规划总表

> 统一画风：**《重返未来：1999》伪厚涂写实画风**（详见 [STYLE_GUIDE_R1999.md](STYLE_GUIDE_R1999.md)）；立绘采用纯中灰 `#808080` 棚拍底抠图转 RGBA WebP（`quality=92`），背景与 CG 输出 16:9 WebP（`quality=88`）；生成任何新角色前**务必先核对原著 `main` 分支人物描写**。

| 卷次 / 篇幅 | 新增角色立绘与形态 (`assets/sprites/`) | 新增场景背景 (`assets/bg/`) | 规划关键事件 CG (`assets/cg/`) | 关键物品道具 (`assets/props/`) |
| :--- | :--- | :--- | :--- | :--- |
| **第三卷《寒假生活》**<br>（`3.1`–`3.14` + `3.interlude40`，共 15 篇，已开放游玩） | • ✅ `yan-liang-profile.webp` **闫良**（已接入）<br>• ✅ 邵杨第三卷已接入剧情态换装（`heart` 银黑同化、`tired`、`ward` 病号服）<br>• ✅ `li-hua-profile.webp` **李华**、`jean-profile.webp` **让·雅布**、`lin-xian-profile.webp` **林娴**（均已登记进 `CHARACTERS`）<br>• ✅ 角色头像 7 张：`gien-agen.webp` 吉因阿耿、`nelson-pickman.webp` 纳尔逊·皮克曼、`pickman-butler.webp` 管家、`benniu.webp` 奔牛、`serpent-man.webp` 蛇人、`gu-xuanhan.webp` 顾玄寒、`system.webp` 天选者系统（替换原 SVG 占位）<br>• ✅ 特殊服设：`shao-winter.webp` / `charlie-winter.webp` / `grace-winter.webp`（冬装大衣态）、`ann-knyan.webp`（昆扬礼服）/ `ann-explorer.webp`（探险装）、`yan-liang-cultist.webp`（兰·提戈斯信徒异化态）、`ann-winter.webp`（安·冬装）、`lin-xian-home.webp`（林娴·居家便装）、`li-hua-worn.webp`（李华·火场战损）、`jean-resonance.webp`（让·柱神余晖），作为 `forms` 登记，并已接入第三卷演出（冬装用于 3.1/3.9，安在 3.2 用探险装、3.3/3.7/3.8 用昆扬礼服，闫良信徒异化态用于 3.11–3.13） | • ✅ `bg-knyan-tsath.webp` 昆扬撒托城地下荧光大街与神殿<br>• ✅ `bg-miskatonic-winter.webp` 冬雪夜密大钟楼庭院<br>• ✅ `bg-art-gallery.webp` 深夜江海艺术馆展厅<br>• ✅ `bg-pickman-manor.webp` 皮克曼庄园会客室（留声机与肖像画）、`bg-jianghai-station.webp` 冬雪江海火车站、`bg-jianghai-winter.webp` 冬夜江海老街烧烤摊<br>• ✅ `bg-pickman-hall.webp` 皮克曼庄园正厅、`bg-yoth-wasteland.webp` 幽嘶红光荒原（坠毁列车）、`bg-nkai-temple.webp` 恩凯黑玄武岩神庙、`bg-tsath-arena.webp` 撒托斗兽场、`bg-tsath-palace.webp` 撒托王城客房、`bg-tsath-council.webp` 最高议会厅、`bg-jianghai-roof.webp` 江海医院星空天台、`bg-binger-town.webp` 宾格镇红土小街、`bg-knyan-train.webp` 昆扬地下蒸汽列车包厢、`bg-gallery-clock.webp` 江海艺术馆时间展厅（3.11–3.13）、`bg-train-wreck.webp` 脱轨列车车厢、`bg-train-washroom.webp` 列车盥洗室、`bg-jianghai-teahouse.webp` 江海茶餐厅、`bg-jianghai-ward.webp` 江海医院病房（3.4/3.5/3.9/3.14）、`bg-gallery-dark.webp` 断电正厅（3.10）、`bg-security-room.webp` 午夜监控室（间章）、`bg-surface-night.webp` 归途星夜荒原（3.8） | • ✅ `cg-3-gallery-anomaly.webp` 深夜艺术馆座钟与液态金属异变（已用于 3.13 结尾）、`cg-3-lang-tergos.webp` 象牙王座上的兰·提戈斯（3.11）、`cg-3-nyarlathotep.webp` 火场黑袍人（3.13）<br>• ✅ `cg-3-tsath-vista.webp` 深入地底初见撒托城全景、`cg-3-nkai-rift.webp` 恩凯祭坛时空裂隙（均已登记进 `storyIllustrations`） | • ✅ `prop-knyan-coin.webp` 昆扬青铜古币（章鱼头铸币）<br>• ✅ `prop-nyarlathotep-knife.webp` 奈亚拉托提普折刀<br>• ✅ `prop-talisman.webp` 玄君护身符箓、`prop-knyan-pass.webp` 昆扬青铜通行证（均已登记进 `storyProps`） |
| **第四卷《他来自白垩纪》**<br>（`4.1`–`4.28` + 3 篇番外/间章，共 31 篇） | 复用格蕾（含已就绪的 `grace-yith.webp` 伊斯共鸣态）、查理、戴尔、约书亚、史都华；按需评估补齐 **白垩纪学者/伊斯实验袍形态** | • ✅ `bg-pnakotus-library.webp` 白垩纪纳克特大图书馆宏景<br>• `bg-pnakotus-citadel.webp` 白垩纪纳克特砂岩巨城<br>• ✅ `bg-yith-chamber.webp` 伊斯精神交换仪室<br>• ✅ `bg-salem-1692.webp` 1692 年塞勒姆木屋夜雨古镇（已接入 4.23） | • `cg-4-pnakotus-sunset.webp` 白垩纪巨蕨荒原与纳克特大图书馆落日<br>• ✅ `cg-4-yith-conclave.webp` 伊斯伟大种族圆锥体群像与时间光环<br>• `cg-4-salem-trial.webp` 1692 塞勒姆火把夜影回溯 | • ✅ `prop-yith-tablet.webp` 伊斯金属时间刻板<br>• `prop-pnakotic-manuscript.webp` 《纳克特抄本》残页 |
| **第五卷《清凉一夏》**<br>（`5.1`–`5.12` + `5.interlude86` + `5.break`，共 14 篇） | **炎国篇全新立绘（替换 `extra.svg` 占位）**：<br>• ✅ `shao-tang-profile.webp` **邵堂**<br>• ✅ `shen-shan-profile.webp` **沈山**<br>• `yan-liang-profile.webp` **闫良**<br>• `leader-li-profile.webp` **李组（李华）** | • ✅ `bg-cangshan-temple.webp` 苍山云雾山门、古观与瀑布<br>• `bg-jianghai-summer.webp` 炎国夏日江海街景与梧桐蝉鸣<br>• `bg-jianghai-uni.webp` 江海大学夏日林荫道/实验室 | • ✅ `cg-5-cangshan-mist.webp` 苍山云雾瀑布与古观遇险<br>• `cg-5-jianghai-incident.webp` 江海大学暑夜异变现场 | • ✅ `prop-cangshan-talisman.webp` 苍山旧木符/调查徽记<br>• `prop-summer-dossier.webp` 炎国特别调查档案袋 |
| **第六卷《猫与死灵之书》**<br>（共20篇，仍在筹备） | ✅ 邵杨狸花猫、乌撒黑猫、夏塔克鸟；邵杨青灰短袖/丝绸袍/防风斗篷与猫挎兜；约书亚神甫袍、奥萝拉·阿斯平沃尔 | ✅ 虚空大理石台阶、江海中学记忆教室、奥拉索尔白色废墟/避风神庙、雪原黑帆商船/厨房/客舱、圣玛丽心理咨询室、夕阳公路后排<br>待补：夜魇围堵、水流通道、夕阳之城、后期律所与车站等 | ✅ 狸花猫照镜、神庙取暖、夏塔克飞行训练<br>待补：记忆中仪式、后期冲突与结尾关键画面。旧“海底船长室发现死灵书”不符合6.7，撤下登记，保留原文件 | ✅ 月亮果、夏塔克鸟蛋、黑檀黄金漩涡纹章、原初之水<br>继续对照原著补具体线索，避免无依据的深海罗盘等道具 |

> **制作批次建议**：
> 1. **第一批（结构优先）**：第五卷 4 位无立绘新角色（`shao_tang`、`shen_shan`、`yan_liang`、`leader_li`）→ 消除后续卷人物占位剪影；
> 2. **第二批（地标背景）**：每卷先出 2 张占比最高的代表性背景（昆扬撒托城、纳克特大图书馆、苍山古观、海底沉船），兼作小节开篇半透明背景卡；
> 3. **第三批（高潮 CG 与道具）**：配合每卷逐句精修逐一落地，并同步登记进 `js/data/repertoire.js` 供书架「美术资源鉴赏馆」展示。

---

### P2 · 音频优化、配音接入与体验打磨

- [x] **音频资源瘦身**：31 首 MP3 均为 96 kbps，合计约 70 MiB。
- [ ] **AI 配音联调**：使用 ElevenLabs 或 Fish Audio 实测主要角色声线，填入推荐 `providerVoiceId` 并验证自动播放节奏与口型同步。
- [x] **附加体验功能**：已完成「CG / 道具美术资源鉴赏馆」（支持大图灯箱）、角色全形态预览、5 槽位手动存档管理与 Hash SPA 路由；后续持续打磨移动端竖屏与平板端触控细节。

---

### P3 · 长期演进：3D 沉浸式视觉小说原型（《巫师三》式对话演出）

- [x] **剧本数据导出器**：运行 `node tools/export-story.cjs 输出目录`，导出六卷标准 JSON 和资源清单。
- [ ] **UE5 最小可行原型（MVP）**：选用 `1.3「旧印」` 制作 5 分钟可玩 Demo（UE5 + 2 个 MetaHuman 角色 + Fab 公共 1920s 图书馆盒庭 + Mixamo 免费骨骼动画 + Audio2Face 自动口型 + 三机位程序化过肩切镜）。

---

## 四、项目铁律与验收检查清单（交接必读）

1. **绝不触碰二创**：所有文本与人设只认原著 `main` 分支，禁止读取 `fanfic/*`。
2. **禁止突然缩放人物**：演出过程中严禁对舞台立绘或 CG 做突然放大聚焦。
3. **UI 极简规范**：书架封面不放中文或多余文案；HUD 按钮只用正经 SVG 图标不用 Emoji；底部对话框保持简洁无冗余底栏；眨眼动画默认关闭（可在设置中开启）；书架 hover 无浮动变形。
4. **导航层级一致**：演绎页「退出」返回对应大卷 3D 沙盘；小节结束 `To be continued` 自动回到沙盘并选中下一章、展开右侧抽屉；大卷终章显示 `The End`。
5. **每次改完必须跑真机验证**：使用无头 Google Chrome（Playwright + SwiftShader WebGL）验证：
   - 0 控制台报错、0 页面异常、0 HTTP 4xx/5xx；
   - `window.loadOriginalStory()` 严格通过全部偏移校验；
   - 视觉截图人工目视检查，确认无穿模、无灰边、无错位。


### 昆扬与第四、五卷重点美术补充（本轮）

- [x] **昆扬与让·雅布重绘**：撒托街道、议会房间、圆形斗兽场、住处、列车包厢/脱轨/盥洗室、幽嘶岩地、恩凯祭坛共 9 个背景；让的戒备、防御、自责、希望，以及机械四肢/包扎形态。重绘揭盔、地板包扎、祭坛白光 CG；新增圣玛丽特护病房 CG。
- [x] **第四卷白垩纪与草甸山**：湖岸考察驻地、古老者河谷城市、黑土白石清场、六月搜寻林径；新增湖岸考察、塔顶协商、威尔玛斯活火焰 CG。
- [x] **第四卷结尾 4.27 / 4.28 与番外**：毁城后的文明离去、1935 地下风墙、新生1925、苍山约定、银黑茧归来、录音告别。古代炎国改用1925的人类身体、顾大侠本人和伊斯来使的人类身体；录音无现场立绘。
- [x] **第五卷本批补充**：苍山陡坡、大伯家、伊斯陵墓背景；倒下的伊斯石像与灰色停滞块棺/古代电击炮 CG；蠃鱼玻璃水容器、大夏龙印物品图。资源已登记鉴赏馆并绑定相应正文。
- 本批共 **42 个生产美术文件（新增25、替换17）**，原始生成 PNG 保留；未新增音乐。
- 验证：四卷导出正文及偏移校验通过、对白未归属为0；第五卷14篇只读编排正文一致；Chrome中400张登记图片成功解码，并复查关键画面。

### 第五卷《清凉一夏》本地开发推进（本轮）

- [x] **本地解锁与路由**：`js/data/volumes.js`、`js/register-volumes.js`（`.slice(5)`）、`index.html` 本地解锁第五卷，第六卷继续保持 `upcoming` 锁定。
- [x] **开场动画升级**：重绘 `js/volume-opening.js` 的 `VOL5_SVG`（星之彩棱镜晕光、仲夏血月、左侧苍山与伊斯圆锥石碑、右侧江海远轮与钟楼天际线），居中对齐。
- [x] **3D 沙盘地图（`fifthVolume`）**：在 `js/atlas/places.js` 补齐 14 篇停靠点、夏日/高山雾光影、站位与简介（同步修正 `5.1` 为《归乡与求救》）。
- [x] **人工逐句对白绑定（零盲配）**：
  - 修复 `assets/story/5.8.txt` 两处缺失右引号（全卷 14 篇引号 `“”` 全部配平）；
  - 重写 `js/volume5-speakers.js`，完成全部 14 篇 **1,185 句人工核校对白绑定**，**`unassigned: 0`**；
  - 「李组」统一映射至立绘角色 `li_hua`；`5.break` 中邵杨的括号内心独白接入 `thought` 样式；`5.5`/`5.9`/`5.10`/`5.11` 的邮件、聊天记录与论坛回复标记 `remote: true`。
- [x] **分章演出表与状态换装**：
  - 升级 `js/story-cues-volume5.js` 全部 14 章场景切换、BGM/SFX 与效果（保留全部 Codex 美术钩子）；`js/knyan-epilogue-art.js` 恢复 `5.4`/`5.6` 首屏背景；
  - 清理 `assets/sprites/shen-shan-weary.webp` 底部边缘残影（1,105 个 stray alpha 像素）；
  - 注册 `mother` 独立立绘（`assets/sprites/cast-mother.webp`，用于 `5.1` 江海家中）；
  - 在 `js/art-refinement.js` 完成第五卷全角色**逐幕形态切换**：
    - `shao_yang`：`5.1` 住院 `ward` → 密大 `default` → 归国 `summer`；`5.3` 墓穴银黑溢体 `heart`；`5.10` 病房 `ward` → `summer`；`5.11` 熬夜汇报/赛后 `tired` 与球馆 `summer`；`5.12` 疲惫与火场 `tired`；
    - `shao_tang`：`5.2` 持停滞块探险 `default` → 惊恐噩梦 `worried`，其余出场统一 `worried`；
    - `shen_shan`：`5.7` 展示蝴蝶镇纸与 `5.8`/`5.12` 寒暄时用 `default`，疲惫/摊牌/临终用 `weary`；
    - `yan_liang`：`5.11` 夏日便装 `summer`；
    - `li_hua`：`5.12` 赶赴救援 `worn`（战损）→ 腹部出血 `field_injury`（野外负伤）；
    - `zhong_chen`：`5.12` 系鞋带与请罪两处精确切 `reverence`（跪拜）。
- [x] **新增剪影配角登记**：在 `js/dialogue-avatar.js` 登记 `uncle` / `aunt` / `village_chief` / `villager` / `doctor` / `kp` / `reporter` / `staff` / `girl`。
- [x] **全卷沙盘边界、日期与章节更名**：
  - 底部导航栏 `date` 字段全面清理为纯时间/时间间隔格式，未知时间统一使用 `████.██.██` / `████–2026.06`；
  - 章节更名：`4.27` → **`风吹澳洲`**，`5.12` → **`群星之色彩`**；
  - 全局 3D 沙盘统一深黑虚空（`#050709`）+ 单张圆角矩形 sRGB SDF 无缝羽化裙边（消除四角接缝与色偏）+ `clampCameraTargets()` 严格拖拽/缩放边界限位；
  - 修复 `5.6`“我喃喃自语道”后的 `cinema: whisper` 清除逻辑。
- [x] **第五卷星之彩 3D 异象与棋子跌倒状态（《湮灭》油膜折射版）**：
  - 全部异常效果（树木异变、地面油膜折射池、孢子云与升空光幕）严格锚定在**受影响的小块局部区域**（`anomalyCenter` + `anomalyRadius`），改用**逐树克隆材质**（每棵树统一一种深渊翡翠/紫外/靛蓝/苔绿莹光色系），远处树木与其余场景完全不受影响，切回其他卷后 100% 还原；
  - 孢子浓度与地面微光按时间线**逐章递增**（`sporeLevel`：`5.7` `0.18` → `5.8` `0.34` → `5.10` `0.54` → `5.11` `0.74` → `5.12` 首段 `0.88` → `5.12` 升空 `1.0`），通过 `setDrawRange` 动态控制粒子数量、粒径与透明度；
  - **`5.12`《群星之色彩》**（已确认非 `4.27`）：
    - 停靠点 1「江海 · 沈山仓库火场」：`yoth_crimson` + 局部异变增生 + 拓宽中央街区避免前景遮挡，**沈山棋子跌倒（`fallen`）**；
    - 停靠点 2「江海 · 星之彩升空」：深青黑森林暗调（`colour_storm`）+ 局部枯萎灰败萎缩树木（`withered`）+ **电影《湮灭》式自定义 GLSL 域扭曲 fBM 油膜混沌折射光幕**（`NormalBlending` + 边缘视角羽化，电光蓝/虹青/紫外洋红/酸绿/珊瑚橙交错升腾，零硬边零过曝）+ 地面油膜污染池，**李华棋子跌倒（`fallen`）**；
  - `5.2`「苍山 · 墓口昏迷」（**邵堂 `fallen`**）与 `5.6`「苍山 · 废墟脱力」（**邵杨 `fallen`**）。
- [x] **苍山 3D 沙盘全面扩展（`108×84` 炎国 · 苍山镇村与群峰）**：依据 `5.1`–`5.6` 与 `5.interlude86` 原著补全南部**苍山镇**（汽车站与班车、镇主街、镇卫生院、镇中心小学与操场）、中南**苍山村**（蜿蜒苍山河与三座桥、大伯家河边农院、成片麦苗/韭菜田地、村口牌坊与粉墙黛瓦民居）、中段**泥石流冲沟**（长长泥条、散落巨石与折断树干）及北部**巍峨群峰**（缠绕“围脖”状薄雾带、高崖飞瀑幽潭、西主峰悬崖古墓洞口/残碑/倒下伊斯石像/黄色保护线、东崖古观与夜星亭）；新增 `cangshanTown`/`cangshanVillage`/`cangshanSlope`/`cangshanTomb` 四个精准停靠视角。
- [x] **第五卷配乐、音效全面补充与接入**：
  - 新增 4 首 Kevin MacLeod（CC BY 4.0 / 公共领域古典曲目）配乐至 `assets/bgm/` 并登记署名：`colorless_aura.mp3`（星之彩核心曲）、`cambodian_odyssey.mp3`（苍山群峰与古墓）、`gymnopedie_no2.mp3`（萨蒂公共领域古典钢琴，深夜日志与休幕复盘）、`shadowlands_horizon.mp3`（废墟余烬与升空后荒芜）；
  - 新增 4 个原创 CC0 1.0 合成音效至 `assets/sfx/` 并登记署名：`colour_shimmer.wav`（星之彩异界泛音）、`billiard_clack.wav`（桌球馆碰撞）、`dice_roll.wav`（终章跑团骰子）、`msg_ping.wav`（邮件/聊天/论坛/短信提示）；
  - 全面接入 `js/story-cues-volume5.js` 全部 14 章（同步盘活 `plane` / `train` / `rain` / `thunder` / `crickets` / `frogs` / `lightning_gun` / `pour` / `engine` / `fire` / `typing` 等既有音效）。
- [x] **已生成并接入第五卷新头像**：`assets/portraits/aunt.webp`（伯母）、`assets/portraits/village-chief.webp`（村长），已注册进 `js/dialogue-avatar.js`（邵杨父母 `mother.webp` / `shao-father.webp` 已复用现有资源）。
- [ ] **第五卷后续美术与打磨**：
  - 已补：大伯独立立绘、鸟嘴面具KP立绘、桌游店烛光圆桌背景及人物卡/纸笔/骰子物品图。
  - 实机逐章通读抽查立绘站位、情绪与节奏；
  - 决定是否随下次推送开放线上 `vol5`（或仅推送代码而在生产保持锁定）。

### 1925与詹金、角色形象及物品专项（本批）

- [x] **11项人物/形态美术**：安·雅布的常服、冬装、昆扬披肩礼装、探险装统一面容；优化道格拉斯探长与安妮·毕夏普；升级奥伯伦·詹金常态、补充黑纹赤印施法立绘；补1925脱去风衣的战斗形态、重伤后银黑修补状态，以及西蒙·道尔的银黑蛇形龙。
- [x] **4项CG**：1925与星之种维持身体的对詹金战斗、重伤后夜魔的蝠翼/猩红眼轮廓、德克斯特与蛇形龙的交易（替换旧图）、苍山陵墓内将邵堂护入停滞块棺中。夜魔登场图中的无人机曾与其他图不一致，已重绘统一。
- [x] **7项物品美术**：旧印重绘为原著的扭曲五角星与中央焰眼；新增灰底红字停滞块、相机式古代电击炮、星之彩三枚条纹胚芽、塞埃格眼球触手蜡像、电浆无人机、苍山黑色碑文碎片。均已登记鉴赏馆并绑定正文物品展示落点。
- [x] **第五卷环境**：新增江海西区异变虎尾草夜景，绑定5.8与5.11；本批合计23项生产美术。
- [x] **显示校准**：詹金施法双人镜头向内站以保留手掌；银黑修补状态延后到4.25实际修补开始；心口低语保留为画外意识，避免提前显示蛇形龙；不对人物突然缩放。
- 验证：当前第一至第五卷导出正文、偏移、对白归属与资源引用校验通过；Chrome/SwiftShader成功解码415项图片引用，复查21个针对性剧情画面及詹金/安/西蒙的鉴赏馆形态切换。第五卷已由并行工作开放，本批保持其现有开放状态；此记录只验收上述新增美术，未宣称第五卷全部制作事项结束。
- 旧印形态考证与原著章节依据：`assets/props/ELDER_SIGN_REFERENCE.md`；原始PNG与生产文件映射见`.codex/tasks/vol45-battle-objects.md`。


### 第五、六卷美术接续（28项）

- [x] **第五卷缺口4项**：大伯、鸟嘴面具KP独立立绘，桌游店烛光圆桌背景，人物卡/纸笔/骰子物品图；全部接入正文与鉴赏馆。
- [x] **第六卷人物与形态8项**：灰毛黑纹狸花猫邵杨、乌撒小黑猫、带鞍夏塔克鸟；邵杨青灰短袖、商船丝绸袍、防风斗篷与猫挎兜；约书亚黑色神甫袍、奥萝拉银藤蔓西装。
- [x] **第六卷场景9项**：虚空大理石台阶、江海中学记忆教室、奥拉索尔白色废墟、避风神庙、雪原黑帆商船、厨房、黄金螺旋床柱客舱、圣玛丽心理咨询室、夕阳公路后排座位。
- [x] **第六卷物品4项与CG3项**：月亮果、夏塔克蛋、黑檀黄金漩涡纹章、原初之水；狸花猫照镜、神庙取暖、夏塔克飞行训练。原著未明确的果实/蛋壳外形标注为改编设计。
- [x] **原著纠偏与目视复查**：6.7沉船位于雪原广场，非海底；撤下旧深海背景/罗盘/船长室发现死灵书CG登记，保留文件。狸花猫耳尖裁切与过大的客舱神像已重绘；使用后排车内视角避免仪表盘穿插，区分室内神庙与室外雪原，调整KP坐姿与夏塔克落地高度。
- 验证：第一至第五卷导出正文、偏移、对白归属与资源引用检查通过；第六卷20篇草稿编排正文拼接一致，6.1至6.14与原著main正文逐字核对一致。Chrome全量图片解码、18个针对性画面、终轮角色显示和鉴赏馆检索通过。
- **第六卷保持筹备/锁定**：只补录本批覆盖片段的人工对白归属；其余未核定项、后期CG、全卷沙盘与演出验收继续保留为待办。

### 第六卷全卷脚本精修与待补美术/音效清单（本地已解锁，线上仍锁定）

- [x] **全卷 20 篇脚本与对白 100% 人工绑定**：`6.1`–`6.16.alt`（含 `6.interlude104`、`6.extra`、`6.ne1`）共 `2,202` 条对白全部 `unassigned = 0`、`missingPortrait = []`、`dups = []`；`6.10`/`6.11`/`6.13`/`6.interlude104` 中占据邵杨身体的意识统一署名为 **`“星之种”`**（`star_seed`）。
- [x] **全卷多场景演出、通话失真与零空背景审计**：`badBg: []`、`badCg: []`、`badProp: []`、`remoteWithActors: 0`、`missingSpriteOnStage: 0`、`vol6NullBgChapters: {}`；`6.11` 与 `6.13` 通话段已标记 `remote = true` 走头像 + `comms` 混响失真；`6.9` 回归现世切 `geology`、`6.8` 往事切 `memory_classroom`/`hospital`、`6.9` 夜航切 `dream`。
- [x] **3D 沙盘 `sixthVolume` 逐章校准**：已依据原著核对全部 20 篇摘要与多停靠点路线（补齐 `6.9` 戴尔办公室、`6.12` 哈佛修复室、`6.interlude104` 北荒市、`6.14` 图书馆/河畔、`6.15` 山间、`6.16.alt` 江海夜景等），底部日期严格保持时间或 `████.██.██`。
- [ ] **第六卷后续待补美术资源（需严格遵守 `STYLE_GUIDE_R1999.md` 复古厚涂风格）**：
  - **独立头像/立绘**：`juno`（朱诺 · 混沌元素修复员，`6.12` 暂用 `clerk`）、`zhong_chen`（钟辰立绘强化，`6.interlude104` 暂用 `outsider`）、`chaosium_agent`（混沌元素调查员，`6.interlude104` 暂用 `clerk`）、`dorm_guard`（北荒宿舍大爷，`6.interlude104` 暂用 `mazurewicz`）。
  - **专属场景背景**：芝加哥西班牙餐厅二楼夜景（现复用 `garden_cafe`）、哈佛死灵书玻璃展柜与地下修复室（现复用 `library`）、阿斯平沃尔律所大厅（现复用 `archive`）、北荒市高校宿舍楼下夜景（现复用 `jianghai_summer`）、玄武岩海洞与终极深渊边界（现复用 `dream`）、`6.extra` 未知暗室（现复用 `dream_marble_steps`）。
  - **关键事件 CG**：`6.9` 夜魇群追击与玄武岩海洞俯冲、`6.12` 圣玛丽副楼滚落的苹果与空病房、`6.14` 奥恩图书馆《怪物之锤》星之种插画页与夕阳车站黑猫咬醒、`6.16.alt` 水龙头血水与重复日记（`6月30日/6月23日/5月25日`）。
  - **配音与配乐**：待 ElevenLabs 月度额度重置后，优先补录 `6.1`（新学期返校）、`6.6`（神庙取暖日常）、`6.12`（咨询室对话）及 `6.13`（奥萝拉公路推理）；考虑新增一首幻梦境高空疾飞交响配乐替代 `6.9` 通用战斗曲。
- [ ] **上线前最终确认**：用户审阅本地 `http://localhost:8123` 全卷演出无误后，再将 `js/data/volumes.js` 的 `vol6.status` 与 `index.html` `#volume-6` 切换为正式开放。
