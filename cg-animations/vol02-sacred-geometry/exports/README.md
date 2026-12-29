# 天圣几何 · 白光之后
作者：wwj

[播放 v04](v02-sacred-geometry-v04.mp4) · F79–82 睁眼，裂隙覆盖面部前保持白光。网页端独立演出颂词与署名，转黑 0.68 秒，约 1.05 秒时启动视频并用 0.55 秒淡入。当前脚本输出 v04。

[播放 v03](v02-sacred-geometry-v03.mp4) · 13 秒。F91 裂隙初开，F116 犹格全景，F177 地下爆裂，F249 切阿卡姆。新增 source/yog.png 与 gate.js，混音使用同一 Serafin 分轨 0.270–13.270 秒，署名见 04-music-edit.md。当前脚本输出 v03，以下为早期版本记录。

[播放 v02](v02-sacred-geometry-v02.mp4) · 24 fps，十秒，沿用 B 版。source/base1–3.png 为无手、空角隅、瓦砾底图。source/motion.js 负责三个镜头。当前重制命令输出 v02。

- F0–28 粉笔沿曲线留痕，腕部转动，F19 后抬手。
- F29–104 爪先搭住裂缝，头颈探出，F61 后舌尖伸向邵杨，遇强光收回。
- F105–144 地下爆光，门廊先断，两翼与残顶分批落下，尘土扫过废墟。
- F145 起保留救援和城市远景。手指保持握姿，楼体采用分块运动近似。


[正式美术合成 v01](v02-sacred-geometry-v01.mp4) · 1920×1080，24 fps，10 秒。五张手绘风格关键画面，人物采用有限动画。A、B 两份 animatic 为此前的节奏比较稿。

| 起始帧 | 动作 |
|---|---|
| 0 | 粉笔末笔接通，亮纹沿弧线扩散 |
| 29 | 闭目的邵杨与角隅中的猎犬 |
| 63 | 乳白粉屑、虹色球体升起 |
| 105 | 强奏、爆裂、白光转外景 |
| 113 / 119 / 128 | 左翼、门廊、右塔先后沉降 |
| 145 | 救援者伏身，砖块擦过镜头 |
| 177–239 | 远望阿卡姆，爆光扩散至半城，余辉停留。按导演要求增加的外景补间 |

沿用 B 版 [Serafin 录音与署名说明](../04-music-edit.md)，音乐原速。音效采用项目的 ink、monster_growl_deep、colour_shimmer、burst、glass、thunder、wind，裁剪并混音。见[项目音效来源](../../../assets/sfx/ATTRIBUTION.md)。未接入游戏。

重制时从本片项目目录运行，依赖 Playwright、Chrome 与 FFmpeg。

```sh
frames=$(mktemp -d)
node source/render.cjs "$frames"
bash source/mix.sh "$frames"
```
