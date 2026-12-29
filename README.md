# 我在阿卡姆读大学 · 互动视觉小说

> **当前版本：v0.6.0（2026-12-27）** · 已开放原著 **第一至第六卷**（全 110 篇）

基于小说《我在阿卡姆读大学[克苏鲁]》原著 `main` 分支改编的**非商用互动视觉小说演绎网页版**，融合 **3D 章节沙盘**、舞台立绘演出、事件 CG、动态光影特效与古典/环境声景。

---

## 界面展示

| 藏书书架首页 | 苍山镇村与群峰 3D 沙盘 |
| --- | --- |
| ![书架首页](assets/screenshots/bookshelf.jpg) | ![苍山 3D 沙盘](assets/screenshots/cangshan-atlas.jpg) |

| 第五卷 `5.12`《群星之色彩》折射光幕 | 道具特写与对话演出 |
| --- | --- |
| ![群星之色彩 GLSL 光幕](assets/screenshots/colour-shimmer.jpg) | ![道具特写与对话演出](assets/screenshots/stage-dialogue.jpg) |

![配音预生成与接口设置](assets/screenshots/voice-modal.jpg)

---

## 核心特性

- **书架与无 `#` 路由**：支持第一至第六卷独立封面、专属主题开场动画与 History API 直达路由（如 `/atlas/vol6/6.1`、`/play/vol3/3.1`，同时兼容旧版 `/#/...` 跳转），并配备自定义 `404.html` 页面；桌面端操作栏简洁归并为「读取存档」「美术资源」「配音设置」「关于」四枚按钮。
- **3D 章节沙盘**：基于 Three.js 构建阿卡姆与密大、深地昆扬、江海市、白垩纪纳克特、古老者之城、古代炎国苍州、1692 塞勒姆以及 `108×84` 苍山镇村与群峰等区域；支持昼夜/季节/天气切换（含冬雪树冠积雪、灰白雾幕与局部《湮灭》式 GLSL 油膜混沌折射光幕）、人物跌倒状态棋子与暗黑羽化边界限位。
- **忠实原文与舞台演出**：完整保留原著字词、标点与顺序；人工逐句核校对话归属；远程通讯/邮件/聊天记录仅显示方形头像、绝不残留立绘；支持全屏 `cinema` 演出、道具特写、`effectSpan` 持续特效、章节开场预加载与回顾跳转。
- **美术资源鉴赏馆**：古书样式弹窗集成人物（含全形态）、物品、事件 CG 与场景背景，支持检索筛选与鼠标缩放/拖动。
- **配音与预生成绑定（仅限「对话」）**：
  - 严格只合成 `dialogue === true` 且具名说话人的台词（**旁白绝不合成**）；
  - 播放阶段**绝不边读边请求 API**——在设置弹窗按章节**一键预生成**并缓存至浏览器 IndexedDB（也支持静态 `assets/voice/<章ID>/manifest.json` 绑定包），并在每个小章节开场时统一预加载；
  - 深度适配 **ElevenLabs**（`model_id`、`output_format`、`stability`、`similarity_boost`、`style`、`speed`、`use_speaker_boost` 与低延迟 `language_code`）与 **OpenAI 兼容 TTS**（自定义 Endpoint、`gpt-4o-mini-tts` 原生 `instructions`、`response_format`、`speed`），并支持基于台词情绪的自适应参数微调。

---

## 本地运行

```bash
./start.sh
# 通过 serve.py（SPA fallback）打开 http://127.0.0.1:8123/
```

直接点击书架上任意已开放分卷进入对应 3D 沙盘，选择小章节即可开始演绎。阅读时支持点击空白处/对话框、空格或回车推进，右上角可控制暂停、自动、回顾、设置与退出。

---

## 加载与性能

书架先显示并接住点击；正文按小节装配，立绘/背景/CG按出场获取，沙盘在封面悬停或进入时加载。小节只等待开场画面，其余图片低并发补齐，静态配音按当前台词绑定。旧书签保留原文offset，旧索引回顾首次读取会迁移；已读正文可通过PWA缓存恢复。

性能对照、缓存边界及回归命令见 [加载优化报告](docs/LOADING_PERFORMANCE.md)。更换封面后运行 `python3 tools/build_cover_thumbnails.py` 生成书架缩略图，原始封面仍用于动画和高清展示。

## 美术资源与 CG 设计规范

所有新增或重绘的美术资源——包括**角色立绘与形态变体、场景背景、关键物品道具，以及全部事件 CG**——均须严格遵守以下规范：

1. **统一画风**：严格采用《重返未来：1999》伪厚涂写实画风（低饱和复古色调、油画/水粉笔触肌理、克制的暖冷光影对比），详见 [STYLE_GUIDE_R1999.md](STYLE_GUIDE_R1999.md)。
2. **必须参考既有设计（CG 亦不例外）**：生成新事件 CG、换装形态或异化立绘时，**必须将既有对应角色立绘（`assets/sprites/*.webp`）及对应场景背景（`assets/bg/*.webp`）作为视觉参考图传入**，确保人物面容、发型、肤色、瞳色、种族特征与服饰一致。
3. **忠于原著设定**：人物外貌、怪物形态、对阵关系与道具细节严格依据小说原著 `main` 分支（严禁参考 `fanfic/*` 二创分支）。
4. **格式与构图约定**：背景与事件 CG 使用 16:9 横屏构图（不含文字、对话框、水印），转 WebP（`quality=88`）；角色立绘与透明道具抠除纯色底并转 RGBA WebP（`quality=90+`）；书架封面禁止出现中文文字。
5. **立绘出场规则（强制）**：凡已有立绘资源的角色，在面对面出场对话时**必须以舞台立绘形式演出**，不得退化为方形头像（仅电话、邮件、聊天记录等远程通讯或明确画外音例外）。

---

## 版权信息、美术说明与音频署名

### 原作来源与版权声明
- 小说原文本来自晋江文学城：[https://m.jjwxc.net/book2/4368558](https://m.jjwxc.net/book2/4368558)
- 原作文字及相关设定版权归原作者所有。本项目仅作个人学习、致敬与**非商用**阅读体验分享，严禁任何商业用途。

### 原著与同人续写说明
- 第一卷至第六卷 `6.16.alt` 改编自小说原著 `main` 分支。
- **第六卷 `6.16.alt` 之后的全部章节以及后续分卷均为同人续写内容**（非原作者撰写，与官方后续剧情无关）。在沙盘底部导航栏中，同人续写章节统一以**蓝色**标识（原著章节为金色），首次点击时会弹出提示弹窗。

### 美术资源与 AI 配音说明
- 本项目所使用的角色立绘、场景背景、事件 CG、道具图及分卷封面等**美术资源均由 AI 生成**，仅作非商用阅读演绎展示，并尽量贴合原著设定与统一复古手绘油画质感。
- 已绑定章节（如 `3.1`、`5.1`）的角色对话**配音**以及部分新增合成**音效**由 **ElevenLabs** AI 音频模型生成（仅合成具名对话节点，旁白不合成），同样仅作非商用学习与阅读体验展示。

### 音乐与音效提示及署名
- **播放提示**：受浏览器自动播放策略限制，首次点击页面交互后方可解锁配乐与音效；阅读时可在右上角或「配音设置」随时独立开关配乐、音效与语音朗读。
- **配乐署名**：**Kevin MacLeod**（incompetech.com）· [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，含 J. S. Bach / C. Saint-Saëns / E. Satie 等公共领域古典乐曲改编演奏，以及原创室内乐。完整清单见 [assets/bgm/ATTRIBUTION.md](assets/bgm/ATTRIBUTION.md)。
- **音效署名**：主要取自 Freesound / ESC-50 / Wikimedia Commons / BigSoundBank 中明确标注 **CC0 1.0 / 公共领域** 的公开录音与本仓库原创合成 CC0 1.0 音效；另含 22 个通过 **ElevenLabs** AI 合成的氛围与剧情音效。完整清单见 [assets/sfx/ATTRIBUTION.md](assets/sfx/ATTRIBUTION.md)。

## GitHub Pages 与 Vercel 部署

Vercel 继续直接发布仓库根目录，保留 `vercel.json` 重写、History 路由及中间件，无需调整现有项目配置。

GitHub Pages 使用 `.github/workflows/pages.yml`：推送 `main` 或手动触发后，生成独立 `_site/` 发布目录，采用 Hash 路由（如 `/StudyInArkham/#/play/vol1/1.1`）。首次部署前，在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。默认项目地址为 `https://caryk753.github.io/StudyInArkham/`；构建会读取 Pages 提供的站点 URL，兼容自定义域名的根路径。Pages 不执行 Vercel 中间件，章节标题在浏览器内更新，分享抓取器通常只能看到首页元信息。

本地生成 Pages 文件：

```bash
python3 tools/build_pages.py --base /StudyInArkham/
# 根域名部署可使用 --base /
```

脚本只复制站点运行所需的 HTML、CSS、JS、assets、PWA 文件，不发布开发工具和 Git 配置；`_site/` 已加入忽略列表。预览时将 `_site/` 放在静态服务器的 `/StudyInArkham/` 路径下。

## 本地自动更新服务

```bash
./start.sh                          # 8123 端口，每 60 秒检查 origin/main
./start.sh 8123 --update-interval 30 # 自定义检查间隔
./start.sh --no-update              # 仅启动阅读服务
AUTO_UPDATE=0 ./start.sh            # 同上，适合开发时使用
python3 tools/auto_update.py --once # 单次检查
python3 tools/auto_update.py --interval 60 # 独立前台更新服务
```

自动更新随启动脚本运行，按 Ctrl+C 一并停止；独立运行时也保持前台，可交给已有进程管理工具托管。检查周期从每次检查结束后开始计算，Git 操作超时为 45 秒，日志输出到终端。每个工作区只允许一个更新进程。

仅在当前分支为 `main`、工作区干净且没有未完成的 Git 操作时拉取，并通过 `git merge --ff-only` 快进合并。存在未提交文件（含未跟踪文件）、本地领先、分叉、鉴权或网络错误时跳过并记录日志；不会自动 stash、reset、切换分支或创建合并提交。处理本地改动后，下一轮自动重试。Git 使用已有凭据，服务不会弹出终端密码提示。

更新成功后刷新浏览器即可加载新内容；不会主动打断当前阅读。`serve.py`、启动脚本及更新程序自身的代码变化需重启服务生效。请只对可信的远端启用自动更新。

验证更新行为（在临时本地仓库中运行，不修改实际工作区）：

```bash
python3 tools/test_auto_update.py
```
