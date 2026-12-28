# 1.4办公室连续CG与3.3列车窗外景片

作者：wwj

依据原著 `main@36f1fbb` 的 `0004-1.4.md`、`0033-3.3.md`，使用内置 image_gen 生成、逐图检查后接入。PNG原稿保留；生产素材10项均为1440×810 RGB WebP，无补白。

## 第一卷1.4

| 生产文件 | 用途 |
| --- | --- |
| `bg/bg-stewart-office-marble.webp` | 保留办公室左门、文件柜、书架、三幅画、电脑和桌椅，将地面按原文校准为灰白大理石 |
| `bg/bg-stewart-office-after.webp` | 触手攻击后及测试结束，保留左门旁地面的小浅坑 |
| `cg/cg-1-stewart-office-melt.webp` | 史都华解除拟态，面部与下肢像蜡一样融成原生质 |
| `cg/cg-1-stewart-office-body.webp` | 黑色胶质堆的真身，表面浮出苍白眼球与口器 |
| `cg/cg-1-stewart-office-charge.webp` | 黑潮扑来，地面已有浅坑，此时尚无旧印金光 |
| `cg/cg-1-stewart-office-ward.webp` | 邵杨举掌心大小的五角焰眼旧印，金白光束迎向黑潮 |

文件均相对 `assets/`。四张CG参考同一办公室，保留小房间的尺度、矩形窗、台式电脑和文件柜，不再出现哥特大厅。邵杨采用已有学院服装与面容，史都华采用已有背头、西装与围巾。旧印参照已登记物品图；邵杨只有两只手，右手捏住顶部吊环，左手空置。已重绘电脑被嵌入怪物身体、吊坠过大及右侧错误浅坑等问题。

| 原文UTF-16区间 | 注册键与演出 |
| --- | --- |
| 2428–2649 | `stewartMelt`，解除拟态 |
| 2649–3062 | `shoggothWave`，胶质真身 |
| 3062–3402 | `archive-surge`，旧印启动前的黑潮 |
| 3402–3505 | 复用 `elderSign` 物品，举起与念诵，尚不显示光束CG |
| 3505–3634 | `ward`，光束爆发；金光效果及提示音移至该锚点 |
| 3634起 | 撤下CG与物品，回到有地面浅坑的办公室及现场角色 |

原有三个CG键保留，更新资源地址与说明，另增解除拟态键；旧图留档。CG和物品页清空额外立绘，不叠加一份主角，也不执行人物缩放。

## 第三卷3.3

| 生产文件 | 独立景片键 | 透明内饰组合键 |
| --- | --- | --- |
| `bg/bg-train-letse-exterior.webp` | `train_exterior_letse` | `train_view_letse` |
| `bg/bg-train-surface-exterior.webp` | `train_exterior_surface` | `train_view_surface` |
| `bg/bg-train-yoth-exterior.webp` | `train_exterior_yoth` | `train_view_yoth` |

三张景片不含窗框或车厢，复用 `interior-train-alpha.webp`。勒塞为荒废机械堡垒；地面为蔚蓝天空与草原；幽嘶为玫瑰红穹顶、黑色焦土及远方蟾蜍石像，没有活火焰或熔岩。

| 原文UTF-16起点 | 对应原文与景片 |
| --- | --- |
| 5747 | “列车首先短暂地停在了勒塞” → 机械堡垒 |
| 5801 | “接着，列车向上攀爬” → 地面蓝天 |
| 5835 | “而穿过一个山洞后” → 幽嘶红天空，持续至睡去 |
| 6301 | 坠落后撤下透明内饰，切换正面朝上的昏暗包厢与全黑窗外 |

`bg/bg-train-wreck-upright.webp` 更新原有 `train_wreck` 登记，沿用到3.4、3.5相应车厢段。按照原文，列车落下后仍正面朝上，窗外连手机手电也照不到东西，修复旧图持续倾斜及清晰岩壁。蛇人岗哨等外景区间继续使用对应原有场景。

三次换景位于同一段文字，因此为少数显式标记增加 `exact:true` 定位：只在指定锚点精确切页，旧标记继续按整行定位，控制字段不会流入剧情页；正文与UTF-16偏移仍按原文回拼。窗外空镜不残留站立人物，心理活动保留括注与人物头像。

## 来源与验证

- 全部文件、原稿路径、参考图、提示词及修订记录见 [office-train-art-sources.json](office-train-art-sources.json)。
- 登记与演出接入：`js/office-train-art.js`；`js/script.js` 只补充可选精确锚点，原标记逻辑继续保留。
- 浏览器验收工具：`tools/review_office_train.cjs`，覆盖19处桌面剧情、8处鉴赏馆CG/景片、两次真实“下一句”推进，以及390px下10处剧情。截图及断言结果写入系统临时目录 `vivid-office-train-review`。
- 全量120篇原文回拼、资源、演员形态、明暗与禁止人物缩放断言由 `tools/export-story.cjs` 核验；资源尺寸与解码清单更新至 `art-review-1-6.json`。

```sh
node tools/export-story.cjs /tmp/office-train-export
python tools/audit_art.py /tmp/office-train-export --out assets/art-review-1-6.json
# 当前Node环境需已有Playwright与Chrome；启动项目后运行
node tools/review_office_train.cjs http://127.0.0.1:8174/
```

附带用户反馈修复：第六卷6.26送别CG重绘为侧视网面的v3版，修复手臂/铁丝网穿模；验证工具也检查其进入、退出与当前文稿区间，详见 [同人CG修订记录](ART_VOL6_FANFIC_CGS.md)。
