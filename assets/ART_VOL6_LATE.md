# 第六卷后半段美术与场景校准

作者：wwj

本批使用内置 imagegen 生成13项生产素材，源PNG保留，映射见 `vol6-late-art-sources.json`。全部背景/CG为1440×810完整16:9；立绘与物品保留真实alpha。生产图均登记鉴赏馆并绑定正文，没有只留在生成目录中。

## 原著依据与落点

读取 `/Users/cary/Desktop/文章/akam` 的 `refs/heads/main @ 36f1fbb`，核对6.9、6.12、0104幕间；仅忽略文本导入时的排版空白差异。

| 类型 | 生产文件 | 原文与接入 |
| --- | --- | --- |
| 立绘 | sprites/juno-conservator.webp | 6.12朱诺31句对白替换通用clerk。初次自报姓名前称“混沌元素的女子”；与查理、格蕾同场且未发言者暗下。外貌、年龄、盘发、工作围裙为改编设计。 |
| 背景 | bg/bg-widener-library-front.webp | 6.12威德纳门前会合及离开后的交谈，不再显示密大校园。 |
| 背景 | bg/bg-harvard-secure-vault.webp | 6.12换乘电梯后进入宽敞灰色地下书库，纵向书架与中央竖直玻璃展柜。书籍封面已修复，非破损状态。 |
| 背景 | bg/bg-harvard-conservation-room.webp | 6.12进入约50平米工作室；工具多已搬走，工作台、空书柜、电脑、摄像头，无展柜或古书。 |
| 背景 | bg/bg-aspinwall-law-lobby.webp | 6.12下午两点年轻访客推门进入律所大堂，从叙述开始切换，不等到前台对白。 |
| 背景 | bg/bg-chicago-spanish-restaurant.webp | 0104幕间餐厅二楼对谈。 |
| 背景 | bg/bg-chicago-restaurant-washroom.webp | 0104幕间男洗手间，不再复用档案馆。 |
| 背景 | bg/bg-beihuang-dorm-night.webp | 0104幕间北荒高校宿舍门前。 |
| 背景 | bg/bg-dreamlands-abyss-sea.webp | 6.9:8040原文正式看见玄武岩柱后的海上空洞时切入；海水向下倾泻，非山壁洞穴。 |
| 物品 | props/prop-harvard-restored-book.webp | 哈佛已修复复本及6.13奥萝拉手里的同一外观；暗色羊皮封面、烫金标题、加固书芯。未在图名中揭示真伪。 |
| 物品 | props/prop-bookbinding-tools.webp | 6.12监控回放提到装订胶与透明薄膜时展示；其余普通修复工具为职业道具设计，不声称均在原文列举。 |
| CG | cg/cg-6-apples-empty-ward.webp | 6.12:4523开门确认空病房后展示，避免提前泄露。腐败苹果、裂纹地板、纸箱、木板封窗，无病床或病人。之后短区间复用为背景以维持场景。 |
| CG | cg/cg-6-nightgaunt-chase.webp | 6.9:7824玄武岩柱间躲避利爪并俯冲；沿用邵杨斗篷/猫挎兜与夏塔克鞍具。夜魇面部无五官。 |

威德纳入口的台阶、柱廊及红砖立面参考[哈佛图书馆官方建筑介绍](https://library.harvard.edu/libraries/widener/about)。地下书库及工作室为原著的虚构场景，不当作真实建筑内部调查结果。

## 沙盘与演出

- 哈佛保持一张大沙盘，新增独立开放书库剖面，修复室与书库分开；无侧面封墙或天花遮挡人物。
- 玻璃展柜和古书只在书库，工作室保留空书柜、工作台、椅子与电脑；删除原模型错误的发光古书和激活法阵。
- 门前、书库、工作室均增加朱诺棋子，按立绘采用灰绿工作服/棕发；三人位置分开，门前棋子移出阶梯，避免陷入石阶。
- 场景分别绑定餐厅、房间、大厅、室外声场和项目已有配乐。未新增音乐或调用配音生成API。
- 复核短对白仍有固定高度空白，改用完整文本预估高度并考虑头像，逐字显示时不反复改变高度。

## 最终提示词组

统一：`illustration-story, refined matte dry gouache, delicate architectural ink, clean planar shadows, restrained natural colors, local texture only, no global sepia/grain, no readable logos, no blank bottom strip`。

- 朱诺：`female professional book conservator, welcoming observant smile, individual narrow face, pinned dark auburn hair, dusty teal rolled-sleeve blouse and gray linen apron, folder held low, knees-up, true alpha`；以既有奥萝拉立绘作画风参考，不设定为同一人物。
- 威德纳入口：`red brick library, monumental pale Corinthian colonnade, straight entablature, broad stone stairs, early autumn afternoon, clear foreground`。
- 哈佛书库：`wide modern gray secure underground vault, longitudinal shelf rows, central person-height upright glass cabinet, small restored dark-bound book on cradle, no Gothic public reading hall`。
- 修复室：`50 square meter gray workshop, most tools removed, empty worktable, three chairs, empty cupboard, computer desk, silver security door, evenly spaced CCTV`。
- 律所：`prestigious contemporary Chicago lobby at two PM before explosion, sunlit glass doors, reception, restrained ArtDeco heritage, no bookshelves`。
- 餐厅/洗手间：`Chicago Spanish restaurant second floor at night, modest ceramic accents, amber lamps`；`practical narrow tiled washroom with sinks and stalls, no occult archive`。
- 北荒宿舍：`ordinary northern Chinese university residence at night, green trees, guard window, quiet forecourt, no Western Gothic buildings`。
- 海上深渊：`huge black opening in ocean beyond columnar basalt, water pours down rim in endless waterfall, white spray, not mountain cave or sky portal`。
- 修复后复本：`intact dark parchment binding, restrained gold NECRONOMICON title, reinforced spine, old cream page edges, small protective film edge, book cradle, true alpha`；初稿破损封皮与书库内小书外观已分别重绘统一。
- 装订工具：`archival glue and brush, clear protective film, bone folder and binding tape, separated objects, true alpha`。
- 苹果空病房：`low floor-level camera, dozens red/gold apples some mildly rotten, offscreen flashlight, derelict empty ward through open door, boarded window, cartons, no gore or people`。
- 夜魇追击：`existing saddled Shantak and Shao cloak/cat pouch designs, rider properly astride with reins, low ocean dive between basalt pillars, featureless rubbery horned bat-winged pursuers stay above sea, no character/object intersections`。
