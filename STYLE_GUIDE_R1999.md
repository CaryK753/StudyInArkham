# 《我在阿卡姆读大学》×《重返未来：1999》美术风格规范与重绘提示词

> 本轮使用本地 Wiki 原图作为风格参考。立绘参考 X、卡卡尼亚、阿莱夫、伊索尔德与 6 的线条、明暗块、剪裁和配色。场景参考《崭新一页》的干笔水粉与「洞穴的囚徒」的印刷质感和空间分层。人物设计、服装、道具和场景构图按阿卡姆原著及本项目剧情设置。
> **立绘使用硬约束**：所有已拥有立绘的角色——尤其是与主角团关系较深的重要人物与常驻配角——在剧情实际出场时都必须调用舞台立绘演出（仅远程通讯/电话或明确画外音使用方形头像）。后续新增高频或关键关联角色应优先补齐独立立绘并注册到 `window.CHARACTERS`。

“20 世纪复古伪厚涂写实”可以作为工作描述。人物保留风格化的五官和修长比例，皮肤用柔和明暗交代骨相，衣褶则多用硬边色块、少量细线与干笔高光。背景用大色块组织光线和纵深，纸纹集中在墙面、天空和边缘，避免全画通用的棕黄色或颗粒罩染。细节以古铜、织带和布料区分人物，尽量避免均匀的油画晕染。

游戏内使用 Canvas 简易模型。眼睑、眉线和唇线按每张立绘标定，情绪参数在切换时平滑过渡，眉眼、唇线与肩颈各自驱动。呼吸留在肩胸区域，配音音量只驱动唇线。场景冲击使用光效与暗角。原有提示词作为初稿存档。

> 参考资料库：`/Users/cary/Desktop/文章/Reverse1999Wiki`
> 已核验并提取核心视觉特征的官方参考图：
> - 立绘：`100-UTTU人物合辑/神秘学家｜Arcanists/assets/X｜X.assets/立绘 X 01.png`
> - 立绘：`100-UTTU人物合辑/神秘学家｜Arcanists/assets/6｜Six.assets/立绘 6 01.png`
> - 立绘：`100-UTTU人物合辑/神秘学家｜Arcanists/assets/卡卡尼亚｜Kakaniya.assets/立绘 卡卡尼亚 01.png`
> - 立绘：`100-UTTU人物合辑/人类｜Human/assets/阿莱夫｜Aleph.assets/立绘 阿莱夫 01.png`
> - 立绘：`100-UTTU人物合辑/神秘学家｜Arcanists/assets/伊索尔德｜Isolde.assets/立绘 伊索尔德 01.png`
> - 心相笔触：`200-相从心生/角色心相/assets/崭新一页｜A New Leaf.assets/心相 崭新一页.png`、`寻入夜深处｜Stray Off the Path.assets/心相 寻入夜深处.png`
> - 海报色调与几何构图：`300-以影像之/301-主线/1.0 生者与余众/assets/今夜星光灿烂｜E lucevan le stelle.assets/1.7版本海报.jpg`、`洞穴的囚徒｜The Prisoner In The Cave.assets/1.4版本海报.jpg`

---

## 一、核心视觉 DNA：**伪厚涂写实画风**（与普通日系赛璐璐的区别）

1. **造型与骨相（半写实 / 伪厚涂）**：立体扎实的头骨与五官转折、柔和克制的鼻梁/颧骨/眼窝明暗交界线，摒弃扁平二次元大眼与纯平色块；保留精致下睫毛与玻璃质瞳孔高光，整体如 **油画写实肖像 × 复古时装插画** 的平衡点。
2. **线稿**：极细、若隐若现的**深褐/炭灰墨色彩线**，仅在轮廓转折、眼睑、衣领缝线处轻点，大量体积依靠厚涂笔触与冷暖明暗塑造，绝不使用粗黑统一外描边。
3. **上色与肌理**：**伪厚涂（semi-impasto painterly realism）**——扎实写实的体积光影（环境光遮蔽 AO、皮肤次表面暖红透色、衣物重量感与真实褶皱）结合可见的干笔水粉/油画笔触与细微排线（cross-hatching）；皮革/黄铜/羊毛可见斑驳做旧质感（patina）与轻微纸纹颗粒。
4. **比例与气质**：修长克制的时装杂志比例，纤细真实骨节的手部，整体气质内敛、忧郁、优雅而微带神秘。
5. **色彩方案**：**低饱和复古美术馆胶片色系**——羊皮纸象牙白、做旧鼠尾草绿、灰蓝青黛、深褐棕榈、氧化暗黄铜、暗牛血红，避免高饱和荧光色和塑料渐变。
6. **服装与光影**：20 世纪早期～中期的**爱德华/Art Deco/暗黑学院剪裁**（不对称翻领、暗纹西装、复古皮扣与钥匙挂链、挂绳铭牌、细窄丝带、几何神秘学徽章）；场景采用电影感明暗对照（chiaroscuro）与柔和尘埃噪点。

> **通用画风关键词（可直接拼在任意角色 Prompt 开头）**：
> `semi-impasto painterly realism, realistic painterly portrait illustration (伪厚涂写实), Reverse: 1999 (重返未来：1999) official art style, refined semi-realistic facial bone structure and natural skin planes with subtle subsurface scattering, painterly oil and gouache brushwork blended with ultra-thin fading dark-sepia ink accents, realistic heavy fabric folds and mottled leather/brass patina, desaturated vintage museum film palette, fine canvas/paper grain, NO flat cel-shading, NO thick black anime outlines, NO generic bright anime eyes.`

---

## 二、7 位主要角色重绘 Prompt（绿幕 `#00CC55`，便于自动抠图）

> 若在支持参考图的工具中生成，建议附上 `立绘 X 01.png` + `立绘 卡卡尼亚 01.png`（男性/学术角色）或 `立绘 阿莱夫 01.png`（神秘/阴郁角色）或 `立绘 6 01.png`（空灵/预言角色）或 `立绘 伊索尔德 01.png`（冷冽复古）。
> 生成后放入 `assets/raw/`，命名与下表一致，执行 `python3 tools/process_sprites.py` 即可自动抠图并更新游戏内立绘。

### 1. `shao_yang.jpg` — 邵杨
- 参考图：`立绘 X 01.png` + `立绘 卡卡尼亚 01.png`
- Prompt:
  `Reverse: 1999 (重返未来：1999) official character portrait style, thighs-up standing tachie of Shao Yang, an 18-year-old Chinese male college freshman. Ultra-thin delicate calligraphic dark-sepia ink lineart (no thick black anime outlines, no flat cel-shading), semi-impasto gouache and watercolor wash shading, subtle cross-hatching in shadows, mottled patina texture on cloth and brass, fine paper grain. Tall slender editorial proportions, messy ink-black hair, delicate lower lashes, crystalline glassy amber-gold eyes with pale flecks, calm guarded half-smile. Modern-vintage dark academia utility coat in muted charcoal-slate and olive-gray over warm ivory high-collar shirt, antique brass five-pointed Elder Sign pendant on a thin cord, vintage woven ID/compass tag, slender fingers lightly touching coat collar. Completely flat solid #00CC55 chroma green background, zero shadows, zero gradients, zero text.`

### 2. `dexter.jpg` — 安布罗斯·德克斯特（奈亚拉托提普）
- 参考图：`立绘 卡卡尼亚 01.png` + `立绘 阿莱夫 01.png`
- Prompt:
  `Reverse: 1999 official character portrait style, thighs-up standing tachie of Ambrose Dexter, tall lean charismatic professor in his early 30s (Nyarlathotep avatar). Ultra-thin delicate dark-sepia ink lineart, semi-impasto gouache and oil-wash shading, mottled leather/wool patina, fine cross-hatching. Warm olive-dark skin, sleek swept-back espresso-black hair with one loose lock, narrow piercing crystalline antique-gold eyes with mocking gleam, aristocratic enigmatic smile. Tailored 1920s Art-Deco obsidian-charcoal pinstripe three-piece suit, tarnished brass pocket-watch chain, muted oxblood-crimson silk cravat, dark leather glove holding a weathered gold-embossed leather brochure. Completely flat solid #00CC55 chroma green background, zero shadows, zero gradients, zero text.`

### 3. `dyer.jpg` — 威廉·阿蒙森·戴尔教授
- 参考图：`立绘 卡卡尼亚 01.png`
- Prompt:
  `Reverse: 1999 official character portrait style, thighs-up standing tachie of Professor William Amundsen Dyer, scholarly late-40s geology professor. Ultra-thin sepia ink lineart, semi-impasto gouache/watercolor texture, mottled tweed and aged leather patina. Neatly trimmed graying chestnut hair, tired intelligent hazel eyes behind thin tarnished-brass round spectacles, gentle weary sighing smile. Vintage herringbone umber tweed jacket over faded sage-olive waistcoat, cream shirt, dark patterned tie, worn brown leather expedition satchel strap, holding a rolled antique Antarctic map tied with twine. Completely flat solid #00CC55 chroma green background, zero shadows, zero gradients, zero text.`

### 4. `stewart.jpg` — 波尔波·史都华
- 参考图：`立绘 阿莱夫 01.png` + `立绘 卡卡尼亚 01.png`
- Prompt:
  `Reverse: 1999 official character portrait style, thighs-up standing tachie of Borough Stewart, sleek 30s archive administrator (secretly a Shoggoth master). Ultra-thin charcoal-sepia ink lineart, painterly gouache shading with uncanny deep-slate washes. Slicked-back jet-black hair, pale refined angular face, cold narrow steel-gray glassy eyes, impeccably polite detached faint smile. Tailored vintage charcoal formal tailcoat-suit, tarnished silver tie bar, white kid-leather gloves folded politely in front, very faint dark ink-like tendrils barely curling at cuff edges. Completely flat solid #00CC55 chroma green background, zero shadows, zero gradients, zero text.`

### 5. `charlie.jpg` — 查理·皮克曼
- 参考图：`立绘 X 01.png`
- Prompt:
  `Reverse: 1999 official character portrait style, thighs-up standing tachie of Charlie Pickman, 18-year-old broad-shouldered warm-hearted freshman. Ultra-thin sepia ink lineart, semi-impasto painterly gouache and soft watercolor wash, textured knitwear and flannel patina. Soft tousled chestnut-brown hair, unblemished porcelain-warm skin, boyish earnest round face, gentle dark-umber eyes, shy reassuring smile. Vintage burgundy and faded pine-slate cardigan over muted tartan shirt and ivory undershirt, holding a translucent pale quartz crystal pendant on a leather cord. Completely flat solid #00CC55 chroma green background, zero shadows, zero gradients, zero text.`

### 6. `grace.jpg` — 格蕾·匹斯里
- 参考图：`立绘 卡卡尼亚 01.png` + `立绘 伊索尔德 01.png`
- Prompt:
  `Reverse: 1999 official character portrait style, thighs-up standing tachie of Grace Peaslee, 18-year-old stoic female freshman (secretly a Yithian observer). Ultra-thin delicate sepia ink lineart, painterly gouache/watercolor wash, subtle mottled wool patina. Crisp short dark-chestnut bob hair, sharp calm slate-blue glassy eyes, serene unreadable expressionless poise. Refined vintage dark-academia slate-navy knit vest over aged ivory collared blouse with narrow silk ribbon tie, antique brass brooch, holding a weathered linen-bound field notebook and fountain pen. Completely flat solid #00CC55 chroma green background, zero shadows, zero gradients, zero text.`

### 7. `joshua.jpg` — 约书亚·沃特雷
- 参考图：`立绘 6 01.png` + `立绘 伊索尔德 01.png`
- Prompt:
  `Reverse: 1999 official character portrait style, thighs-up standing tachie of Joshua Whateley, 18-year-old albino male freshman (touched by Yog-Sothoth). Ultra-thin pale-sepia ink lineart, ethereal painterly gouache and translucent watercolor washes. Moon-pale silky shoulder-length white hair, alabaster skin, haunting delicate pale rose-pink glassy eyes with subtle crimson depth, serene prophetic gaze. Long Edwardian-modern charcoal wool coat over high-collar black knit sweater, slender antique silver geometric key/sphere lapel pin. Completely flat solid #00CC55 chroma green background, zero shadows, zero gradients, zero text.`

---

## 三、7 张 16:9 背景重绘 Prompt（博物馆级复古油画/水粉）

统一风格后缀：
`in the exact painterly vintage museum art direction of Reverse: 1999 (重返未来：1999), semi-impasto gouache and oil-wash background illustration, fine architectural ink drafting lines, visible dry-brush canvas and paper grain, desaturated antique film palette (aged ivory, sage-slate, ochre brass, deep sepia), cinematic chiaroscuro lighting, poetic dark-academia melancholy, NO people, NO readable text, NO logos.`

1. `bg_fair.png` — 炎国六月午后高中实验楼一楼报考咨询会大厅，暖灰斜阳穿过高窗，远处褪色布幔与咨询桌虚化，前景右下角孤零零一张冷青色阴影中的木质空桌。
2. `bg_plane.png` — 深夜国际航班椭圆形舷窗视角，冷蓝微暗机舱内景，窗外翻涌的靛青色风暴云海中隐约浮现巨大不可名状的阴影轮廓与微弱星芒。
3. `bg_dream_cosmos.png` — 借鉴 `1.4版本海报.jpg` 的石版画几何气质，灰青与深黛星云间漂浮着非欧几何石拱残垣，中央悬浮暗金色细线星象与几何旧印图案。
4. `bg_arkham_gate.png` — 秋日薄雾暮色中的密斯卡托尼克大学锻铁拱门与爬满锈红常春藤的哥特石塔，湿润鹅卵石道映出暗黄铜路灯的暖赭色微光。
5. `bg_archive.png` — 幽深典雅的哥特式档案馆大厅，两层深胡桃木书架与肋拱石顶，高窄柳叶窗倾泻冷月光与尘埃，抛光暗石板地面倒映复古绿罩黄铜台灯。
6. `bg_dorm.png` — 新英格兰复古男生宿舍夜晚，深木护墙板与两张木床，右侧墙上挂着一把旧木吉他，绿罩银行家黄铜台灯温暖亮起，哥特拱窗外是雾气缭绕的月夜校园。
7. `bg_campus.png` — 清朗而克制的复古秋晨哈尔西广场，大面积灰绿草坪、金赭与锈红枫叶飘落，中景大理石雕像基座，四周红砖与常春藤哥特校舍环绕。
