## 接手复核记录

- 六卷共 110 篇，前两卷保留已有对白表。后四卷已接入书架、卷首、地图与正文，仍在校对。卷三至六的地图地点和出场队伍是初排，章节锚点和专属美术仍需精修。
- 后四卷保留未署名引语和待核实归属，含书名、反讽用语及嵌套引文。运行 `node tools/export-story.cjs` 校验文本回拼、演员、镜头和资源，最后一列为待核页数。指定独立输出目录可生成六卷 JSON 和素材表。
- 已接入四名角色、五种异态、八张背景和四张 CG。角色姓名、素材路径以原作 main 和实际注册表为准。
- 18 首配乐已转为 96 kbps。24 个 WAV 可解码，授权分别见 CC0 与公共领域署名记录。快捷档外新增五个书签槽，书架可进入鉴赏。
- 本地模拟配音已测，外部声线尚待授权实测。暂缓引擎迁移。

# VividNovel《我在阿卡姆读大学》项目路线图与交接文档

> 最后更新：2026-12-25  
> 适用对象：后续接手的开发者 / AI Agent  
> 核心红线：**严格仅改编原著 `main` 分支（`/Users/cary/Desktop/文章/akam`，项目内替身 `akam的替身`），严禁读取 `fanfic/*` 二创分支。**

---

## 一、项目现状总览（已完成）

| 模块 | 当前状态 | 关键指标 / 说明 |
| :--- | :--- | :--- |
| **可玩剧情范围** | 第一卷（`1.1`–`1.13`）+ 第二卷（`2.1`–`2.16` + `2.interlude`）共 **30 篇** | 全量 **6,155 个演出节点**；原文导航尾注已彻底清理 |
| **精确对白归属** | 两卷均采用**逐句原文通读精确 UTF-16 偏移表** | 第一卷 `js/volume-speakers.js` + 第二卷 `js/volume2-speakers.js`（2,164 句对白 / 22 位说话人 / 0 启发式猜词 / 0 偏移错位） |
| **舞台动态出场** | 第二卷接入 `refineVol2Cast()` 分场景动态裁剪 | 自动按 `————` 与场景切换刷新出场人物；0 提前站场、0 长期僵立 |
| **多形态角色架构** | 已在 `characters.js` / `live2d.js` / `engine.js` 实装 `forms` | 支持查理（食尸鬼血脉）、丹（廷达罗斯异化）、史都华（修格斯异变）、格蕾（伊斯共鸣）；含独立立绘热插拔与实时绘画级气场渲染 |
| **剧场排版动画** | 已实装无对话框全屏剧场文字层 `#cinema-text-layer` | 5 种剧情预设（`dossier` / `impact` / `dream` / `arcane` / `epilogue`），已在第二卷 5 处关键剧情实装 |
| **闪回回忆动画** | 已实装 `flashback` 胶片回忆转场与常驻滤镜层 | 暖白光爆切入/切出 + 16mm 复古棕调滤镜、上下影院黑边、动态胶片划痕与顶部回忆眉标，已在 `2.8` / `2.11` / `2.16` 接入 |
| **3D 沙盘地图** | `124×92` 阿卡姆全城环抱密大校区 + `42×30` 鹌鹑乡 + 多套室内剖面 | 支持昼夜/冬日/晨雾光照、拖动/滚轮缩放、**「全城鸟瞰」**、公开**「考据图纸」**（Lovecraft 1934 原图）、小节抽屉与自动顺延下一章 |
| **美术与资源体积** | 11 名主要角色 Live2D 透明立绘 + 6 卷封面 + 19 背景 + 9 CG + 道具 | 全量 81 个视觉资产已转为高画质 **WebP**，总 `assets/` 从 `275.06 MB → 114.60 MB`（视觉资源压缩 89.3%） |
| **音频与配音** | 18 首 CC-BY BGM + 24 个 CC0 WAV 音效 + TTS 引擎 | 书架/地图/演绎独立 BGM 切换；支持浏览器语音、ElevenLabs API 与 OpenAI 兼容 TTS |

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

### P0 · 图像生成配额恢复后优先补齐的美术资源

> 说明：生成新立绘前**务必先核对原著 `main:02-人物/` 设定**，统一采用《重返未来：1999》伪厚涂写实画风 + 纯中灰 `#808080` 棚拍背景，抠图后转 RGBA WebP（`quality=92`）并在 `js/characters.js` 校准 `face` / `avatar` 坐标。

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
- [ ] **第二卷精细情绪与特效标注**：在 `js/story-dialogue.js` 的 `utterances` 中为第二卷高潮对白（`2.5` 酒吧对峙、`2.10` 卡特公馆混战、`2.13` 守秘人揭秘）补充逐句情绪（`shock` / `angry` / `uneasy` / `happy`）与音效微调。
- [ ] **第三卷《寒假生活007》~ 第六卷《猫与死灵之书》制作**：
  - 为第 III–VI 卷生成无中文纯艺术书架封面（仅保留罗马数字 `III`–`VI`）；
  - 按标准流程清洗原文 → 人工级逐句标注 `volume3-speakers.js` … → 编写 `story-cues-volume3.js` … → 扩展 3D 沙盘新区域与专属卷首开场动画。

---

### P2 · 音频优化、配音接入与体验打磨

- [x] **音频资源瘦身**：18 首 MP3 均为 96 kbps，合计约 32 MiB。
- [ ] **AI 配音联调**：使用 ElevenLabs 或 Fish Audio 实测主要角色声线，填入推荐 `providerVoiceId` 并验证自动播放节奏与口型同步。
- [ ] **附加体验功能**：新增「CG / 道具鉴赏画廊」、多槽位手动存档管理、移动端竖屏与平板端触控细节打磨。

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
