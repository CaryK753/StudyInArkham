# 季节、透明车内与场景声场

作者：wwj

## 接入方式

`js/season-vehicle-scenes.js` 登记景片。背景记录的 `src` 是窗外图片，`interior` 是带真实 alpha 的内饰图片，`interiorTone: 'night'` 可统一压暗夜间内饰。两层同用 16:9 / cover / center，避免宽窄屏裁切错位。车厢下沿另在人物前方遮挡身体，不移动或缩放人物；道具、CG、非具体场景和退出舞台均正确覆盖或清空内饰。

`VEHICLE_INTERIORS` 提供 sedan / bus / rail / train 四种框架。源 PNG 的 alpha 原样保留，生产 WebP 仅缩放至 960×540；没有用黑色窗户冒充透明。窗洞约37%～45%画幅为 alpha=0，边缘保留抗锯齿。

- 第一卷 1.2：区域班车，窗外青绿转金黄的田野。
- 第一卷其余汽车、第二卷镇内行驶：汽车框架＋镇内街道。
- 第二卷 2.5、第四卷 4.2：夜车＋夜间公路。
- 第二卷 2.9：原文的“快车”是三小时客运列车，改用 rail 框架。
- 第三卷 3.1：冬日庄园方向公路；3.3：昆扬木饰列车＋撒托窗景。事故车厢、列车盥洗室继续使用专用背景。
- 第四卷 4.1、4.16：初春塞勒姆公路。
- 第五卷汽车顺带复用透明框架，窗外换为江海夏日街道。

## 季节依据

原著固定读取 `akam refs/heads/main @ 36f1fbb`。

- 4.1 明写“初春，风正凉，叶正疏”“橡树新抽的嫩芽”。4.1/4.2/4.3/4.12/4.15 的冬日校园，以及4.18的3月27日哈尔西广场，均改用春季素材。
- 第四卷沙盘对应三月停靠点同步改为春季且不落雪；六月归来使用草甸山和邵杨单人棋子，隐藏五朔节篝火、赤印、防护环与临时设施，返回五朔节则恢复。
- 4.20 是四五月交接；4.28 是六月初夏，现有六月草甸山景保留。新增初夏校园作为已注册季节变体，未强行插入草甸山段落。
- “盛夏火车站”在第五卷，夏日归乡和夏末告别改用夏季车站。第三卷原有冬雪车站保留。

## 音乐与混响

`js/scene-acoustics.js` 为所有已登记场景设置 `audio: { bgm, reverb }`，并给纳克特、昆扬、五朔节、幻梦境等地点提供人工校准的默认曲目。全部使用项目现有本地配乐库，来源和授权继续见 `assets/bgm/ATTRIBUTION.md`。

- 换到新背景且 cue 没有写 bgm：使用该场景默认。
- cue 写明 bgm：在当前场景内持续，优先于默认；`bgm: null` 明确静音，直到下一次明确换场/音频覆盖。
- 美术演出函数单独指定音乐，也保留为剧情覆盖。
- `node.reverb` 可覆盖场景的声场；`'dry'` 明确关闭混响。
- outdoor/dry 为干声，vehicle 为很短的车内反射，room/hall/cave 依次延长空间余响。
- 卷积只接本地/允许跨域的配音和音效，BGM保持原始混音。未解锁、无WebAudio或无跨域授权时保持原干声；浏览器自带TTS无法提取音频流，仍用干声。

## 生成工具与提示词组

使用内置 imagegen。共12项生产素材：3张季节背景、5张窗外景片、4张透明内饰。原始PNG保存在Codex生成图目录，具体映射见 `SCENE_LAYERS_SOURCES.json`。原有图片未删除。

统一提示词：`illustration-story, production visual novel background, full 16:9 edge-to-edge, fine matte dry gouache and delicate architectural ink, restrained natural colors, clean hard planar shadows, local texture only, no global sepia/grain, no readable text or logos, no blank bottom strip`。

| 生产文件 | 主体提示词 |
| --- | --- |
| bg-campus-early-spring.webp | Miskatonic New England Gothic campus, early March, sparse oak branches with tiny fresh buds, green lawn beginning to return, bright cool afternoon, no snow or autumn leaves |
| bg-campus-early-summer.webp | Same university environment, early summer, lush green oak canopy, warm sun and clear sky; registered variant |
| bg-jianghai-station-summer.webp | Contemporary Chinese station, midsummer, lush plane trees, sunlit paved forecourt, distant small travelers with luggage, clear foreground |
| bg-road-spring.webp | Passenger-eye-level rural New England road, early spring sparse buds and pines, creek valley and pale boulder, no vehicle interior |
| bg-road-night.webp | Moonlit winding New England road, sparse mixed woods, dim distant town lights, no vehicle interior |
| bg-road-golden-fields.webp | Early-autumn countryside, green meadow to ripe golden fields, blue sky and curving road, no vehicle interior |
| bg-road-town.webp | Quiet New England university-town road, redbrick storefronts, distant Gothic roofs and river bend, green-gold foliage |
| bg-road-winter.webp | Winter wooded lane toward distant manor, bare oaks and pines, dormant grass, small shaded snow remnants, dry road |
| interior-sedan-alpha.webp | Empty modest sedan, view forward from rear, gray fabric seat backs, low dashboard, thin roof and A-pillars, windshield/side windows true alpha, no baked landscape |
| interior-bus-alpha.webp | Regional passenger bus, blue-gray seats, simple metal roof and handrails, true alpha side/front windows; corrected to continuous opaque lower bulkhead and floor |
| interior-rail-alpha.webp | Contemporary regional train, gray metal panels and blue seats, broad side windows true alpha, continuous opaque lower wall |
| interior-train-alpha.webp | Knyan steam-train compartment, restrained walnut and oxidized bronze, low blue-gray benches, broad central window true alpha; no excessive gears |
