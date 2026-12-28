# 第六卷原著美术接续（24项）

作者：wwj

依据 `/Users/cary/Desktop/文章/akam` 的 `refs/heads/main @ 36f1fbb`，不采用同人续写作为设定依据。逐图生产文件、原始PNG与尺寸记录见 [来源清单](vol6-canon-art-sources.json)。本批由 `js/volume-six-canon-art.js` 登记并接入，加载于既有西蒙/艾伦校准模块之后。

## 资源与落点

|类型|生产文件（省略目录及.webp）|原著落点|
|---|---|---|
|立绘3项|simon-shao-echo、simon-shao-echo-oldsign、simon-shao-echo-bound|6.15.alt后半与6.16.alt，普通/银链旧印/餐椅受缚|
|立绘1项|randolph-carter|6.14身份揭示页，独立角色，区别于女医生卡特|
|背景2项|bg-arkham-bus-day、bg-arkham-bus-sunset|6.1与6.14阿卡姆汽车站|
|背景1项|bg-arkham-rose-camp|6.10玫瑰色暮夜与帐篷|
|背景1项|bg-sunset-city-terrace|6.14夕阳之城空镜，身份揭示后才出现卡特|
|背景1项|bg-sealed-observation-room|6.extra手表微光下的密封室；蒙眼开头不提前展示|
|背景1项|bg-dream-water-tunnel|6.10开头水流形成的通道|
|背景1项|bg-iron-door-corridor|6.16.alt无尽铁门长廊|
|背景2项|bg-private-study-oldsign、bg-private-study-clear|6.16.alt旧印取走前/后|
|背景2项|bg-apartment-dining-empty、bg-apartment-dining-meal|6.15.alt绑椅与煮面前/后；6.16.alt餐桌|
|物品3项|prop-species-watch-zero、prop-species-watch-back、prop-species-watch-code|6.extra零点/背面SPECIES/23:14:32|
|物品1项|prop-prohibition-newspaper|6.14报纸上的洞，洞内真实透明|
|物品1项|prop-star-seed-textbook|6.14《怪物之锤》星之种印刷插画页|
|物品1项|prop-repeated-diary|6.16.alt相同内容、6月30日/6月23日/5月25日|
|物品1项|prop-species-record|6.16.alt SPECIES医疗中心，邵杨、17岁、男|
|CG1项|cg-6-cat-bites-awake|6.14车站黑猫咬手指醒来|
|CG1项|cg-6-blood-tap|6.16.alt洗碗时水龙头流出红色黏液|

## 西蒙设计

以现有少年邵杨立绘作为面容参照：黑色卷发及额前卷缕、眉骨、长鼻梁、颊面与下颌相近；西蒙为浅琥珀瞳，邵杨保持黑瞳。普通、旧印、受缚三态保持同一张脸与服装。16—17岁外观、浅琥珀瞳与银链旧印依据正文；接近邵杨的外貌依用户要求，蓝灰卷袖长衬衫为改编设计。受缚立绘只用于揭掉胶带之后，不覆盖更早的封口状态。校准坐姿比例，避免坐着的人物头部过小。

第四卷银黑巨蛇、小蛇/角芽与寄生邵杨身体保留各自身份，不被新少年立绘覆盖。鉴赏按形态所属卷筛选，使第四卷首次登场的西蒙也能在第六卷找到其人形。

伦道夫·卡特的具体五官、约40岁外观、浅色旅行西装为改编设计；原著6.14提供身份及夕阳之城关联，未规定这些服装细节。

## 质检与演出

- 11背景与2CG均为1440×810完整16:9；4立绘与7物品为真实RGBA透明图。报纸洞口alpha=0，物品并非贴黑底。
- 重绘初稿的暗室门侧传感器位置、日记误写日文；餐桌删除多余小菜；血水厨房补回水槽中的两只碗与两双筷子。书页插画保持印在纸上，未画成立体怪物穿出书本。
- 空餐桌与面碗状态、书房旧印取走前后独立切换；以原文锚点建立分页边界，避免取走后背景仍残留旧印。图像可见处未发现明显肢体、椅子、碗筷穿模。
- 新背景均绑定既有BGM及混响；未生成或引入新音乐。物品特写与空镜清空不在场立绘，不新增人物突然缩放。
- 6.14沙盘新增夕阳露台停靠，卡特独立棋子；原著喷泉显示清水，退出该停靠可恢复既有地图状态。射线检查头部/躯干无遮挡。

## 验证

24项图片浏览器解码及尺寸/alpha通过；21个事件落点逐页渲染通过；20篇原著页面拼接、说话者形态与非发言者明暗检查通过；本批涉及6个源章节正文与固定main正文一致（忽略Markdown脚注、排版分隔及空白）。鉴赏第六卷筛选能找到西蒙并切换人形；390px页面无横向溢出，单行对白框66px。全项目导出校验通过；并行新增的10篇同人章节不计入20篇原著验收。

浏览器证据位于 `/tmp/vol6-canon-*.jpg`，验收日志 `/tmp/vol6-canon-accept.log`。剩余调查员/宿舍大爷等配角、未列入本批的事件美术、配音与疾飞配乐仍待后续；本记录不代表全roadmap完成或正式发布。
