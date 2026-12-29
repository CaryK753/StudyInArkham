/**
 * VolumeOpening — 分卷专属剧场开场动画（每卷拥有完全独立的主题视觉、动态画布与 SVG 构图）
 *
 * - 第一卷《欢迎来到密大》：暗红日蚀、反向旋转黄铜星盘、密大尖塔剪影、发光旧印与浮升金尘
 * - 第二卷《调查员初体验》：1920s 阿卡姆斜雨、暖黄街灯晕光、廷达罗斯非欧几何锐角晶裂与暗红调查丝线
 * - 第三至六卷：亦预置各自独立的主题构图（雪夜密道 / 白垩纪时间螺旋 / 碧海深渊 / 新月猫瞳死灵书）
 *
 * 仅在对应大卷第一小节开始时触发；点击画面或按 Esc / Space / Enter 可随时跳过。
 */

const VOL1_SVG = `
  <defs>
    <radialGradient id="op-eclipse" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#050809"/>
      <stop offset="68%" stop-color="#0b0f12"/>
      <stop offset="84%" stop-color="#b84a36"/>
      <stop offset="94%" stop-color="#e5b86e" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#e5b86e" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g class="op-ring-outer" transform-origin="600 280">
    <circle cx="600" cy="280" r="210" fill="none" stroke="#d5b68c" stroke-width="1" stroke-dasharray="6 8" opacity="0.5"/>
    <circle cx="600" cy="280" r="184" fill="none" stroke="#d5b68c" stroke-width="0.8" opacity="0.32"/>
    <polygon points="600,72 612,94 588,94" fill="#d5b68c" opacity="0.65"/>
    <polygon points="600,488 612,466 588,466" fill="#d5b68c" opacity="0.65"/>
    <polygon points="392,280 414,268 414,292" fill="#d5b68c" opacity="0.65"/>
    <polygon points="808,280 786,268 786,292" fill="#d5b68c" opacity="0.65"/>
  </g>
  <g class="op-ring-inner" transform-origin="600 280">
    <circle cx="600" cy="280" r="136" fill="none" stroke="#e5c27d" stroke-width="1.2" stroke-dasharray="18 6 2 6" opacity="0.65"/>
    <circle cx="600" cy="280" r="106" fill="none" stroke="#9b4331" stroke-width="1" opacity="0.55"/>
  </g>
  <circle class="op-eclipse-orb" cx="600" cy="280" r="74" fill="url(#op-eclipse)"/>
  <g class="op-elder-sign" stroke="#f0d394" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <polygon points="600,236 613,274 652,274 620,296 632,334 600,311 568,334 580,296 548,274 587,274"/>
    <path d="M600 262 L600 306 M588 282 Q600 274 612 282"/>
  </g>
  <g class="op-spires" fill="#0b1215" stroke="#d5b68c" stroke-opacity="0.28" stroke-width="1">
    <path d="M240 640 L240 500 L264 468 L288 500 L288 640 Z"/>
    <path d="M312 640 L312 480 L345 436 L378 480 L378 640 Z"/>
    <path d="M402 640 L402 520 L488 520 L488 640 Z"/>
    <path d="M512 640 L512 460 L548 410 L560 426 L600 374 L640 426 L652 410 L688 460 L688 640 Z"/>
    <path d="M712 640 L712 520 L798 520 L798 640 Z"/>
    <path d="M822 640 L822 480 L855 436 L888 480 L888 640 Z"/>
    <path d="M912 640 L912 500 L936 468 L960 500 L960 640 Z"/>
  </g>
`;

const VOL2_SVG = `
  <defs>
    <radialGradient id="op-tindalos-core" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3cd8be" stop-opacity="0.45"/>
      <stop offset="48%" stop-color="#194e5a" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#070d14" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="op-shard-edge" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8ef3e1"/>
      <stop offset="55%" stop-color="#d8b578"/>
      <stop offset="100%" stop-color="#b64838"/>
    </linearGradient>
  </defs>
  <!-- 暗红调查线索网（以 600,280 严格左右对称） -->
  <g stroke="#a84132" stroke-width="1" opacity="0.48" stroke-dasharray="5 5">
    <line x1="180" y1="120" x2="600" y2="280"/>
    <line x1="1020" y1="120" x2="600" y2="280"/>
    <line x1="210" y1="470" x2="600" y2="280"/>
    <line x1="990" y1="470" x2="600" y2="280"/>
    <circle cx="180" cy="120" r="4" fill="#c95642"/>
    <circle cx="1020" cy="120" r="4" fill="#c95642"/>
    <circle cx="210" cy="470" r="4" fill="#c95642"/>
    <circle cx="990" cy="470" r="4" fill="#c95642"/>
  </g>
  <!-- 廷达罗斯非欧几何锐角折光核心（严格居中于 600,280） -->
  <circle cx="600" cy="280" r="168" fill="url(#op-tindalos-core)"/>
  <g class="op-ring-outer" transform-origin="600 280" fill="none" stroke="url(#op-shard-edge)">
    <polygon points="600,88 766,280 600,472 434,280" stroke-width="1.4" opacity="0.72"/>
    <polygon points="600,124 736,202 736,358 600,436 464,358 464,202" stroke-width="1" stroke-dasharray="10 6" opacity="0.52"/>
  </g>
  <g class="op-ring-inner" transform-origin="600 280" fill="none" stroke="#85e9d6">
    <polygon points="600,158 706,340 494,340" stroke-width="1.5" opacity="0.78"/>
    <polygon points="600,402 706,220 494,220" stroke-width="1.1" opacity="0.48"/>
  </g>
  <!-- 1920s 侦探放大镜刻度与天圣几何内印 -->
  <g class="op-elder-sign" fill="none" stroke="#f0d9a8" stroke-width="1.6" stroke-linecap="round">
    <circle cx="600" cy="280" r="62" opacity="0.88"/>
    <circle cx="600" cy="280" r="40" stroke="#6ee7d2" stroke-dasharray="4 6" opacity="0.8"/>
    <line x1="600" y1="204" x2="600" y2="236"/>
    <line x1="600" y1="324" x2="600" y2="356"/>
    <line x1="524" y1="280" x2="556" y2="280"/>
    <line x1="644" y1="280" x2="676" y2="280"/>
    <path d="M644 324 L692 372" stroke="#d5b68c" stroke-width="3.2" opacity="0.84"/>
  </g>
  <!-- 阿卡姆低地街巷剪影（以 600 居中对称分布） -->
  <g class="op-spires" fill="#080e14" stroke="#8ab7cc" stroke-opacity="0.22" stroke-width="1">
    <path d="M120 640 L120 510 L210 510 L210 470 L320 470 L320 520 L420 520 L420 490 L500 490 L500 640 Z"/>
    <path d="M700 640 L700 490 L780 490 L780 520 L880 520 L880 470 L990 470 L990 510 L1080 510 L1080 640 Z"/>
    <circle cx="368" cy="492" r="5" fill="#f3c677" opacity="0.85"/>
    <circle cx="832" cy="492" r="5" fill="#f3c677" opacity="0.85"/>
  </g>
`;

const VOL3_SVG = `
  <defs>
    <radialGradient id="op3Glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#58e0cc" stop-opacity="0.34"/>
      <stop offset="52%" stop-color="#1c4a4c" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#070d0e" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="op3Brass" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f4dca6"/>
      <stop offset="50%" stop-color="#c69b54"/>
      <stop offset="100%" stop-color="#6ce2cf"/>
    </linearGradient>
  </defs>
  <!-- 昆扬荧光青绿与子夜寒雾晕影（严格居中 600, 280） -->
  <circle class="op-eclipse-glow" cx="600" cy="280" r="230" fill="url(#op3Glow)"/>
  <!-- 外圈：深夜艺术馆「时间展厅」复古座钟刻度与黄铜齿环 -->
  <g class="op-ring-outer" fill="none" stroke="url(#op3Brass)">
    <circle cx="600" cy="280" r="206" stroke-width="1.5" opacity="0.72"/>
    <circle cx="600" cy="280" r="184" stroke-width="1" stroke-dasharray="10 7" opacity="0.58"/>
    <g stroke="#e8cf98" stroke-width="1.6" opacity="0.78">
      <line x1="600" y1="74" x2="600" y2="96"/>
      <line x1="600" y1="464" x2="600" y2="486"/>
      <line x1="394" y1="280" x2="416" y2="280"/>
      <line x1="784" y1="280" x2="806" y2="280"/>
      <line x1="703" y1="102" x2="692" y2="120"/>
      <line x1="778" y1="177" x2="760" y2="188"/>
      <line x1="778" y1="383" x2="760" y2="372"/>
      <line x1="703" y1="458" x2="692" y2="440"/>
      <line x1="497" y1="458" x2="508" y2="440"/>
      <line x1="422" y1="383" x2="440" y2="372"/>
      <line x1="422" y1="177" x2="440" y2="188"/>
      <line x1="497" y1="102" x2="508" y2="120"/>
    </g>
    <polygon points="600,62 607,74 600,86 593,74" fill="#f0d494" opacity="0.88"/>
    <polygon points="600,474 607,486 600,498 593,486" fill="#6ce2cf" opacity="0.82"/>
  </g>
  <!-- 内圈：反向旋转的昆扬玄武岩八芒星印与荧光罗盘 -->
  <g class="op-ring-inner" fill="none" stroke="#6ce2cf">
    <rect x="506" y="186" width="188" height="188" stroke-width="1.3" opacity="0.62"/>
    <rect x="506" y="186" width="188" height="188" transform="rotate(45 600 280)" stroke-width="1.3" stroke="#d8b46e" opacity="0.66"/>
    <circle cx="600" cy="280" r="102" stroke-width="1.1" stroke-dasharray="5 6" opacity="0.72"/>
  </g>
  <!-- 核心：凝滞于零点的座钟双针、朱砂符印与折刀菱芒 -->
  <g class="op-elder" fill="none" stroke-linecap="round">
    <circle cx="600" cy="280" r="64" stroke="#f0d8a2" stroke-width="1.6" opacity="0.86"/>
    <polygon points="600,196 626,280 600,364 574,280" stroke="#76eee0" stroke-width="1.4" fill="#5ce0cc" fill-opacity="0.08"/>
    <!-- 指向零点（12:00）的复古座钟指针 -->
    <line x1="600" y1="280" x2="600" y2="210" stroke="#f6e3b8" stroke-width="2.6"/>
    <line x1="600" y1="280" x2="600" y2="232" stroke="#c8523f" stroke-width="1.8"/>
    <!-- 居中朱砂宝石轴心 -->
    <circle cx="600" cy="280" r="8" fill="#0c1517" stroke="#e4b86a" stroke-width="2"/>
    <circle cx="600" cy="280" r="3.5" fill="#d95842"/>
  </g>
  <!-- 底部左右建筑剪影：左侧昆扬黑玄武岩祭坛，右侧上海/江海复古天际线与艺术馆穹顶 -->
  <g class="op-spires">
    <!-- 左侧：昆扬深地祭坛（双尖碑、阶梯祭台与青蓝荧光火盆） -->
    <g fill="#071012" stroke="#62dac8" stroke-opacity="0.34" stroke-width="1.15">
      <!-- 主阶梯祭台 -->
      <path d="M96 640 L96 584 L132 584 L132 556 L176 556 L176 532 L324 532 L324 556 L368 556 L368 584 L404 584 L404 640 Z"/>
      <!-- 祭坛中央弧形石龛与供台 -->
      <path d="M214 532 L214 494 Q250 472 286 494 L286 532 Z"/>
      <!-- 左右两座昆扬尖碑 -->
      <polygon points="146,556 154,468 164,454 174,468 182,556"/>
      <polygon points="318,556 326,468 336,454 346,468 354,556"/>
      <!-- 祭坛火盆荧光青焰与红光幽嘶微芒 -->
      <ellipse cx="250" cy="516" rx="22" ry="6" fill="#5ce8d4" fill-opacity="0.45" stroke="none"/>
      <path d="M238 516 Q250 486 262 516 Z" fill="#7af4e2" fill-opacity="0.62" stroke="none"/>
      <circle cx="164" cy="448" r="4" fill="#68f0dc" stroke="none" opacity="0.75"/>
      <circle cx="336" cy="448" r="4" fill="#68f0dc" stroke="none" opacity="0.75"/>
    </g>
    <!-- 右侧：上海/江海复古天际线（外滩式 Art Deco 钟楼、古典艺术馆穹顶与坡顶洋房） -->
    <g fill="#081014" stroke="#e2c286" stroke-opacity="0.32" stroke-width="1.15">
      <!-- 右侧古典艺术馆穹顶与柱廊 -->
      <path d="M796 640 L796 558 L820 558 L820 536 L908 536 L908 558 L924 558 L924 640 Z"/>
      <path d="M830 536 Q864 490 898 536 Z"/>
      <line x1="864" y1="490" x2="864" y2="474" stroke="#e2c286" stroke-opacity="0.5"/>
      <!-- 上海外滩风 Art Deco 阶梯钟楼尖顶 -->
      <path d="M928 640 L928 512 L944 512 L944 484 L956 484 L956 462 L970 434 L984 462 L984 484 L996 484 L996 512 L1012 512 L1012 640 Z"/>
      <circle cx="970" cy="498" r="7" fill="#f0cf88" fill-opacity="0.65" stroke="none"/>
      <!-- 临江复古坡顶楼与暖灯窗格 -->
      <path d="M1018 640 L1018 548 L1056 526 L1094 548 L1094 640 Z"/>
      <g fill="#f0c87a" fill-opacity="0.48" stroke="none">
        <rect x="836" y="556" width="8" height="14"/>
        <rect x="858" y="556" width="8" height="14"/>
        <rect x="880" y="556" width="8" height="14"/>
        <rect x="954" y="532" width="7" height="12"/>
        <rect x="978" y="532" width="7" height="12"/>
        <rect x="1040" y="562" width="8" height="12"/>
        <rect x="1064" y="562" width="8" height="12"/>
      </g>
    </g>
  </g>
`;

const VOL4_SVG = `
  <g class="op-ring-outer" fill="none" stroke="#f0c168" opacity="0.62">
    <ellipse cx="600" cy="280" rx="220" ry="96" stroke-width="1.2"/>
    <ellipse cx="600" cy="280" rx="220" ry="96" transform="rotate(60 600 280)" stroke-width="1"/>
    <ellipse cx="600" cy="280" rx="220" ry="96" transform="rotate(-60 600 280)" stroke-width="1"/>
  </g>
  <g class="op-elder" fill="none" stroke="#f7dca0" stroke-width="1.8">
    <polygon points="560,210 640,210 600,280 640,350 560,350 600,280"/>
  </g>
`;

const VOL5_SVG = `
  <defs>
    <radialGradient id="op-colour-halo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#e8fbff" stop-opacity="0.46"/>
      <stop offset="32%" stop-color="#69d2e7" stop-opacity="0.34"/>
      <stop offset="62%" stop-color="#d28be8" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#071117" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="op-prism-edge" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#aef1ff"/>
      <stop offset="50%" stop-color="#f2d298"/>
      <stop offset="100%" stop-color="#e2a0ea"/>
    </linearGradient>
    <radialGradient id="op-summer-moon" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f6d8a2" stop-opacity="0.88"/>
      <stop offset="68%" stop-color="#d26c52" stop-opacity="0.56"/>
      <stop offset="100%" stop-color="#1b2c36" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <!-- 中心星之彩晕光与仲夏血月微光 -->
  <circle class="op-eclipse-glow" cx="600" cy="280" r="196" fill="url(#op-colour-halo)"/>
  <circle cx="600" cy="252" r="66" fill="url(#op-summer-moon)" opacity="0.62"/>
  <!-- 外环：夏日潮汐罗盘与星之彩折射圈 -->
  <g class="op-ring-outer" fill="none" stroke="url(#op-prism-edge)" opacity="0.66">
    <circle cx="600" cy="280" r="204" stroke-width="1.2" stroke-dasharray="10 7"/>
    <circle cx="600" cy="280" r="172" stroke-width="0.95" stroke="#8fd0ef" opacity="0.72"/>
    <ellipse cx="600" cy="280" rx="224" ry="86" transform="rotate(-14 600 280)" stroke-width="0.9" stroke="#e4a6ec" opacity="0.5"/>
    <ellipse cx="600" cy="280" rx="224" ry="86" transform="rotate(14 600 280)" stroke-width="0.9" stroke="#85e2f0" opacity="0.5"/>
  </g>
  <!-- 内环：蝴蝶与琉璃棱镜（呼应镇纸蝴蝶与星之彩） -->
  <g class="op-ring-inner" fill="none" stroke="#dceff6" opacity="0.58">
    <circle cx="600" cy="280" r="118" stroke-width="1.15" stroke-dasharray="4 6"/>
    <polygon points="600,162 702,280 600,398 498,280" stroke="url(#op-prism-edge)" stroke-width="1.25" opacity="0.75"/>
  </g>
  <!-- 核心：星之彩几何菱晶与涟漪 -->
  <g class="op-elder" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <polygon points="600,192 634,280 600,368 566,280" stroke="#e8f9ff" stroke-width="1.7" fill="#7be0f0" fill-opacity="0.1"/>
    <path d="M530 280 Q565 246 600 280 Q635 246 670 280 Q635 314 600 280 Q565 314 530 280 Z" stroke="#f0d39a" stroke-width="1.35" opacity="0.82"/>
    <circle cx="600" cy="280" r="10" fill="#0d212b" stroke="url(#op-prism-edge)" stroke-width="2"/>
    <circle cx="600" cy="280" r="3.5" fill="#d9f9ff"/>
    <!-- 下方夏夜江面微漾 -->
    <path d="M430 412 Q515 394 600 412 T770 412" stroke="#8ad8ec" stroke-width="1.35" opacity="0.72"/>
    <path d="M472 436 Q536 422 600 436 T728 436" stroke="#d59be8" stroke-width="1.1" opacity="0.52"/>
  </g>
  <!-- 底部左右剪影：左侧苍山群峰与伊斯圆锥石碑，右侧江海江岸轮船与夏夜天际线 -->
  <g class="op-spires">
    <!-- 左侧：苍山层峦与倾倒石刻轮廓 -->
    <g fill="#081318" stroke="#7fd8e6" stroke-opacity="0.34" stroke-width="1.15">
      <path d="M60 640 L60 554 L148 486 L220 532 L292 466 L372 528 L434 562 L434 640 Z"/>
      <polygon points="184,548 198,488 214,474 228,488 238,548" fill="#0c1c23" stroke="#d8b982" stroke-opacity="0.46"/>
      <path d="M262 558 L278 524 L298 524 L314 558 Z" fill="#060f13" stroke="#70d0c6" stroke-opacity="0.4"/>
      <circle cx="288" cy="542" r="4" fill="#7be8d8" stroke="none" opacity="0.65"/>
    </g>
    <!-- 右侧：江海港口钟楼与蒸气远轮 -->
    <g fill="#081218" stroke="#e4c288" stroke-opacity="0.32" stroke-width="1.15">
      <!-- 轮船剪影 -->
      <path d="M776 588 L814 588 L826 566 L934 566 L948 588 L972 588 L958 612 L790 612 Z"/>
      <rect x="852" y="544" width="16" height="22"/>
      <rect x="880" y="540" width="16" height="26"/>
      <path d="M860 544 Q868 520 894 514" fill="none" stroke="#c890de" stroke-opacity="0.45" stroke-width="2"/>
      <!-- 江海钟楼与沿岸大厦 -->
      <path d="M980 640 L980 518 L1002 518 L1002 478 L1018 446 L1034 478 L1034 518 L1056 518 L1056 640 Z"/>
      <circle cx="1018" cy="500" r="6" fill="#f0d190" fill-opacity="0.72" stroke="none"/>
      <path d="M1062 640 L1062 536 L1120 536 L1120 640 Z"/>
      <g fill="#f2cf88" fill-opacity="0.48" stroke="none">
        <rect x="840" y="576" width="6" height="6"/>
        <rect x="860" y="576" width="6" height="6"/>
        <rect x="880" y="576" width="6" height="6"/>
        <rect x="900" y="576" width="6" height="6"/>
        <rect x="1076" y="556" width="7" height="10"/>
        <rect x="1098" y="556" width="7" height="10"/>
        <rect x="1076" y="578" width="7" height="10"/>
        <rect x="1098" y="578" width="7" height="10"/>
      </g>
    </g>
  </g>
`;

const VOL6_SVG = `
  <defs>
    <radialGradient id="op6-dream-halo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#e3ebff" stop-opacity="0.32"/>
      <stop offset="32%" stop-color="#6c7ec8" stop-opacity="0.22"/>
      <stop offset="68%" stop-color="#2a2248" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#05070e" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="op6-moon-gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f8e8c6"/>
      <stop offset="52%" stop-color="#d7b676"/>
      <stop offset="100%" stop-color="#9cb0e8"/>
    </linearGradient>
    <radialGradient id="op6-moon-fill" cx="35%" cy="38%" r="65%">
      <stop offset="0%" stop-color="#fff8e3" stop-opacity="0.92"/>
      <stop offset="55%" stop-color="#ccd8f5" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#5d69a8" stop-opacity="0.06"/>
    </radialGradient>
    <radialGradient id="op6-eye-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffd978" stop-opacity="0.65"/>
      <stop offset="100%" stop-color="#ffd978" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <!-- 幻梦境星海晕光与北极星/毕宿五微芒 -->
  <circle class="op-eclipse-glow" cx="600" cy="280" r="252" fill="url(#op6-dream-halo)"/>
  <g class="op-eclipse-core" opacity="0.92">
    <!-- 北极星（正上方） -->
    <line x1="600" y1="30" x2="600" y2="82" stroke="#eef5ff" stroke-width="1.5" opacity="0.88"/>
    <line x1="574" y1="56" x2="626" y2="56" stroke="#eef5ff" stroke-width="1.25" opacity="0.72"/>
    <polygon points="600,44 603,53 612,56 603,59 600,68 597,59 588,56 597,53" fill="#ffffff" opacity="0.95"/>
    <!-- 毕宿五（远山火红微星） -->
    <circle cx="992" cy="222" r="3.6" fill="#ec7a52" opacity="0.9"/>
    <circle cx="992" cy="222" r="12" fill="#ec7a52" opacity="0.18"/>
  </g>
  <!-- 两侧星图连线 -->
  <g class="op-eclipse-core" stroke="#b8cbef" stroke-opacity="0.3" stroke-width="0.9" fill="#eaf1ff">
    <polyline points="122,158 178,128 228,168 278,136 322,154" fill="none"/>
    <circle cx="122" cy="158" r="2.2"/><circle cx="178" cy="128" r="2.8"/><circle cx="228" cy="168" r="2"/><circle cx="278" cy="136" r="2.6"/><circle cx="322" cy="154" r="1.8"/>
    <polyline points="880,152 932,122 986,158 1036,126 1084,146" fill="none"/>
    <circle cx="880" cy="152" r="2.2"/><circle cx="932" cy="122" r="2.7"/><circle cx="986" cy="158" r="2.1"/><circle cx="1036" cy="126" r="2.5"/><circle cx="1084" cy="146" r="1.8"/>
  </g>
  <!-- 外环：银钥与死灵之书星盘刻度 -->
  <g class="op-ring-outer" fill="none" stroke="url(#op6-moon-gold)">
    <circle cx="600" cy="280" r="210" stroke-width="1.4" opacity="0.68"/>
    <circle cx="600" cy="280" r="186" stroke-width="0.95" stroke-dasharray="10 7" opacity="0.54"/>
    <g stroke="#e8cf96" stroke-width="1.4" opacity="0.72">
      <line x1="600" y1="70" x2="600" y2="92"/><line x1="600" y1="468" x2="600" y2="490"/>
      <line x1="390" y1="280" x2="412" y2="280"/><line x1="788" y1="280" x2="810" y2="280"/>
      <line x1="705" y1="98" x2="694" y2="116"/><line x1="782" y1="175" x2="764" y2="186"/>
      <line x1="782" y1="385" x2="764" y2="374"/><line x1="705" y1="462" x2="694" y2="444"/>
      <line x1="495" y1="462" x2="506" y2="444"/><line x1="418" y1="385" x2="436" y2="374"/>
      <line x1="418" y1="175" x2="436" y2="186"/><line x1="495" y1="98" x2="506" y2="116"/>
    </g>
    <polygon points="600,56 607,70 600,84 593,70" fill="#f3dca8" opacity="0.9"/>
    <polygon points="600,476 607,490 600,504 593,490" fill="#9fb5f0" opacity="0.82"/>
  </g>
  <!-- 内环：斜置幻梦境双轨与因伽诺克星环 -->
  <g class="op-ring-inner" fill="none">
    <ellipse cx="600" cy="280" rx="164" ry="120" transform="rotate(-18 600 280)" stroke="#a9bdf2" stroke-width="1" stroke-dasharray="6 6" opacity="0.52"/>
    <ellipse cx="600" cy="280" rx="146" ry="90" transform="rotate(18 600 280)" stroke="#d9b775" stroke-width="1.05" opacity="0.5"/>
    <circle cx="600" cy="280" r="126" stroke="#d5a6e8" stroke-width="0.9" stroke-dasharray="3 7" opacity="0.54"/>
  </g>
  <!-- 核心（完整淡入绘制，不被 stroke-dasharray 截断）：饱满残月、发光猫瞳、角芽小蛇与摊开的《死灵之书》 -->
  <g class="op-eclipse-core" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- 完整饱满的银月残钩 -->
    <path d="M642 184 A106 106 0 1 0 642 376 A82 82 0 1 1 642 184 Z" fill="url(#op6-moon-fill)" stroke="#f6e3b8" stroke-width="1.8" opacity="0.94"/>
    <!-- 盘绕残月外弧的角芽小蛇（西蒙·道尔） -->
    <path d="M510 318 C488 274 494 222 528 192 C546 176 566 176 576 184" stroke="#8fb7f5" stroke-width="2.4" opacity="0.82"/>
    <circle cx="577" cy="184" r="3" fill="#f5deb0"/>
    <line x1="575" y1="181" x2="573" y2="177" stroke="#f5deb0" stroke-width="1.1"/>
    <line x1="579" y1="181" x2="582" y2="177" stroke="#f5deb0" stroke-width="1.1"/>
    <!-- 乌撒的猫金瞳与柔和光晕 -->
    <g transform="translate(8 -18)">
      <circle cx="575" cy="256" r="19" fill="url(#op6-eye-glow)" stroke="none"/>
      <circle cx="625" cy="256" r="19" fill="url(#op6-eye-glow)" stroke="none"/>
      <path d="M557 256 Q575 243 593 256 Q575 269 557 256 Z" fill="#0d1326" stroke="#f6d27e" stroke-width="1.65"/>
      <path d="M607 256 Q625 243 643 256 Q625 269 607 256 Z" fill="#0d1326" stroke="#f6d27e" stroke-width="1.65"/>
      <ellipse cx="575" cy="256" rx="3" ry="7.4" fill="#f7d580" stroke="none"/>
      <ellipse cx="625" cy="256" rx="3" ry="7.4" fill="#f7d580" stroke="none"/>
    </g>
    <!-- 摊开的《死灵之书》与旧印星纹 -->
    <g transform="translate(0 18)">
      <path d="M528 308 Q566 290 600 304 Q634 290 672 308 L665 349 Q629 336 600 350 Q571 336 535 349 Z" fill="#141a2e" fill-opacity="0.88" stroke="#e9ca86" stroke-width="1.7"/>
      <line x1="600" y1="304" x2="600" y2="350" stroke="#e9ca86" stroke-width="1.35"/>
      <path d="M546 318 Q570 309 591 316 M545 329 Q570 320 591 327 M546 339 Q568 331 588 337" stroke="#c8d8fb" stroke-width="0.95" opacity="0.68"/>
      <path d="M654 318 Q630 309 609 316 M655 329 Q630 320 609 327 M654 339 Q632 331 612 337" stroke="#c8d8fb" stroke-width="0.95" opacity="0.68"/>
      <polygon points="600,287 604,294 611,296 604,298 600,305 596,298 589,296 596,294" fill="#f6dba0" stroke="none"/>
    </g>
  </g>
  <!-- 底部左右叙事剪影（向两侧拉开留出中央卷题呼吸空间） -->
  <g class="op-spires">
    <!-- 左侧：卡迪波内克雪峰、奥拉索尔神庙拱廊、浮空大理石台阶与两只坐姿黑猫 -->
    <g fill="#080e1c" stroke="#9fb6ea" stroke-opacity="0.34" stroke-width="1.15">
      <!-- 远山雪脊 -->
      <path d="M-20 640 L-20 538 L52 478 L112 522 L176 462 L248 526 L342 548 L342 640 Z" fill="#0b1224" stroke="#7d95c9" stroke-opacity="0.22"/>
      <!-- 台基 -->
      <path d="M18 640 L18 564 L298 564 L298 584 L344 584 L344 640 Z"/>
      <!-- 古典三角山花神庙与多根石柱 -->
      <polygon points="48,472 118,430 188,472" fill="#0b1328"/>
      <rect x="56" y="472" width="124" height="8"/>
      <rect x="64" y="480" width="12" height="84"/>
      <rect x="94" y="480" width="12" height="84"/>
      <rect x="130" y="480" width="12" height="84"/>
      <rect x="160" y="480" width="12" height="84"/>
      <!-- 断柱 -->
      <path d="M204 564 L204 494 L218 486 L220 564 Z"/>
      <!-- 浮升的大理石阶梯 -->
      <path d="M244 560 L296 560 M254 542 L302 542 M268 524 L310 524 M284 508 L318 508" stroke="#dce8ff" stroke-opacity="0.48" stroke-width="2.2"/>
      <!-- 栏杆上静坐的双猫剪影（带翘尾） -->
      <g fill="#050812" stroke="#f0d18c" stroke-opacity="0.56" stroke-width="0.9">
        <path d="M238 564 C238 552 243 547 248 547 L250 538 L254 545 L258 538 L260 547 C264 549 266 555 266 564 Z"/>
        <path d="M265 562 C273 558 276 549 272 541" fill="none"/>
        <path d="M306 584 C306 574 310 569 314 569 L316 561 L320 568 L323 561 L325 569 C329 571 330 577 330 584 Z"/>
        <path d="M329 582 C336 578 338 571 335 564" fill="none"/>
      </g>
    </g>
    <!-- 右侧：因伽诺克黑帆商船（破帆、拉索、黄金花朵桅顶、船首螺旋）与翱翔夏塔克鸟 -->
    <g fill="#080c19" stroke="#dab874" stroke-opacity="0.34" stroke-width="1.15">
      <!-- 远方雪岸线 -->
      <path d="M846 640 L846 574 L956 548 L1082 528 L1210 560 L1210 640 Z" fill="#0b1224" stroke="#7d95c9" stroke-opacity="0.18"/>
      <!-- 船体 -->
      <path d="M862 588 Q928 622 1018 614 Q1090 608 1146 554 L1132 544 L1102 570 L908 570 L876 552 Z"/>
      <path d="M1116 572 Q1132 566 1134 550" fill="none" stroke="#f2d28a" stroke-opacity="0.72" stroke-width="1.5"/>
      <!-- 船侧木桨 -->
      <line x1="936" y1="590" x2="914" y2="626" stroke="#c8ab72" stroke-opacity="0.45" stroke-width="1.6"/>
      <line x1="964" y1="596" x2="946" y2="630" stroke="#c8ab72" stroke-opacity="0.45" stroke-width="1.6"/>
      <line x1="992" y1="598" x2="978" y2="632" stroke="#c8ab72" stroke-opacity="0.45" stroke-width="1.6"/>
      <!-- 桅杆与拉索 -->
      <line x1="996" y1="570" x2="996" y2="434" stroke="#e4c482" stroke-width="2.3"/>
      <line x1="996" y1="438" x2="884" y2="556" stroke="#9aaed6" stroke-opacity="0.28" stroke-width="0.9"/>
      <line x1="996" y1="438" x2="1126" y2="552" stroke="#9aaed6" stroke-opacity="0.28" stroke-width="0.9"/>
      <!-- 破损黑帆 -->
      <path d="M996 456 Q940 470 916 528 Q946 516 962 528 Q976 512 996 522 Z" fill="#0d1326" stroke="#b0c2ea" stroke-opacity="0.42"/>
      <path d="M996 462 Q1050 476 1072 526 Q1042 518 1022 528 Q1010 516 996 524 Z" fill="#0d1326" stroke="#b0c2ea" stroke-opacity="0.42"/>
      <!-- 黄金花朵桅顶装饰 -->
      <circle cx="996" cy="426" r="5.5" fill="#f5d588" stroke="none" opacity="0.92"/>
      <circle cx="988" cy="428" r="3.2" fill="#f5d588" stroke="none" opacity="0.72"/>
      <circle cx="1004" cy="428" r="3.2" fill="#f5d588" stroke="none" opacity="0.72"/>
      <circle cx="996" cy="419" r="2.8" fill="#f5d588" stroke="none" opacity="0.75"/>
      <!-- 翱翔于右上方夜空的夏塔克鸟展翼剪影（长颈、龙尾、膜翼） -->
      <path d="M902 362 L926 350 L934 358 C954 342 978 320 996 312 C986 334 978 352 968 364 L992 368 C1018 352 1044 334 1068 330 C1050 350 1034 366 1018 378 C992 378 968 380 946 382 C924 390 894 404 868 414 C886 396 908 382 924 374 C914 370 908 366 902 362 Z" fill="#090f22" stroke="#c8dafd" stroke-opacity="0.52" stroke-width="1"/>
    </g>
  </g>
`;

const OPENING_THEMES = {
  vol1: {
    key: 'vol1',
    kicker: 'VOL. I',
    title: '欢迎来到密大',
    english: 'Welcome to Miskatonic',
    glow: ['#192a2e', '#0b1316', '#050809'],
    spark: 'rgba(116, 182, 174,',
    bgm: 'threshold',
    sfx: 'chimes',
    svg: VOL1_SVG,
  },
  vol2: {
    key: 'vol2',
    kicker: 'VOL. II',
    title: '调查员初体验',
    english: 'First Case as an Investigator',
    glow: ['#162432', '#0b131c', '#04070b'],
    spark: 'rgba(92, 224, 202,',
    bgm: 'noir_investigation',
    sfx: 'rain',
    svg: VOL2_SVG,
  },
  vol3: {
    key: 'vol3',
    kicker: 'VOL. III',
    title: '寒假生活',
    english: 'Winter Break',
    glow: ['#173638', '#0a191b', '#05090a'],
    spark: 'rgba(104, 224, 206,',
    bgm: 'winter_river',
    sfx: 'clock',
    svg: VOL3_SVG,
  },
  vol4: {
    key: 'vol4',
    kicker: 'VOL. IV',
    title: '他来自白垩纪',
    english: 'He Came from the Cretaceous',
    glow: ['#51411c', '#241b10', '#090603'],
    spark: 'rgba(246, 192, 103,',
    bgm: 'cosmic_dread',
    sfx: 'clock',
    svg: VOL4_SVG,
  },
  vol5: {
    key: 'vol5',
    kicker: 'VOL. V',
    title: '清凉一夏',
    english: 'A Cool Summer',
    glow: ['#165265', '#112934', '#060b11'],
    spark: 'rgba(149, 207, 237,',
    bgm: 'ny_transit',
    sfx: 'wave',
    svg: VOL5_SVG,
  },
  vol6: {
    key: 'vol6',
    kicker: 'VOL. VI',
    title: '猫与死灵之书',
    english: 'The Cat and the Necronomicon',
    glow: ['#1d2846', '#10152a', '#05070e'],
    spark: 'rgba(196, 214, 255,',
    bgm: 'floating_cities',
    sfx: 'chimes',
    svg: VOL6_SVG,
  },
};

class VolumeOpening {
  constructor() {
    this.$root = document.getElementById('volume-opening');
    this.$canvas = document.getElementById('opening-canvas');
    this.ctx = this.$canvas?.getContext('2d') || null;
    this.rafId = null;
    this.timer = null;
    this.resolver = null;
    this.particles = [];
    this.rain = [];
    this.shards = [];
    this.active = false;
    this.theme = OPENING_THEMES.vol1;
  }

  seedParticles() {
    const w = this.$canvas.width;
    const h = this.$canvas.height;
    this.particles = Array.from({ length: 68 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.8 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(0.18 + Math.random() * 0.55),
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.28,
    }));
    // 第二卷专属：1920s 阿卡姆斜雨与廷达罗斯锐角晶棱
    this.rain = Array.from({ length: 95 }, () => ({
      x: Math.random() * (w + 200),
      y: Math.random() * h,
      len: 18 + Math.random() * 34,
      speed: 7 + Math.random() * 7,
      alpha: 0.08 + Math.random() * 0.16,
    }));
    this.shards = Array.from({ length: 14 }, (_, i) => ({
      angle: (i / 14) * Math.PI * 2,
      dist: Math.min(w, h) * (0.16 + (i % 4) * 0.09),
      len: 28 + (i % 3) * 26,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  resize() {
    if (!this.$canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.$canvas.width = Math.round(window.innerWidth * dpr);
    this.$canvas.height = Math.round(window.innerHeight * dpr);
    this.seedParticles();
  }

  drawFrame(now) {
    if (!this.active || !this.ctx) return;
    const ctx = this.ctx;
    const w = this.$canvas.width;
    const h = this.$canvas.height;
    const t = now / 1000;

    // 1) 背景径向氛围幕
    const [c0, c1, c2] = this.theme.glow;
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.42, w * 0.04, w * 0.5, h * 0.5, w * 0.68);
    grad.addColorStop(0, c0);
    grad.addColorStop(0.55, c1);
    grad.addColorStop(1, c2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // 2) 分卷专属动态演出层
    if (this.theme.key === 'vol2') {
      // 第二卷《调查员初体验》：斜雨 + 远方暖黄街灯光晕 + 廷达罗斯青绿晶棱裂纹
      const lampL = ctx.createRadialGradient(w * 0.28, h * 0.78, 4, w * 0.28, h * 0.78, w * 0.18);
      lampL.addColorStop(0, 'rgba(240, 186, 98, 0.22)');
      lampL.addColorStop(1, 'rgba(240, 186, 98, 0)');
      ctx.fillStyle = lampL;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(170, 206, 224, 0.2)';
      ctx.lineWidth = 1;
      for (const r of this.rain) {
        r.x -= r.speed * 0.32;
        r.y += r.speed;
        if (r.y > h + 40) { r.y = -40; r.x = Math.random() * (w + 260); }
        ctx.strokeStyle = `rgba(176, 214, 228, ${r.alpha})`;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x - r.len * 0.32, r.y + r.len);
        ctx.stroke();
      }

      // 廷达罗斯锐角几何折光裂隙
      const cx = w * 0.5;
      const cy = h * 0.46;
      for (const s of this.shards) {
        const pulse = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.4 + s.phase));
        const a = s.angle + Math.sin(t * 0.3 + s.phase) * 0.06;
        const x1 = cx + Math.cos(a) * s.dist;
        const y1 = cy + Math.sin(a) * s.dist * 0.72;
        const x2 = x1 + Math.cos(a + 0.45) * s.len;
        const y2 = y1 + Math.sin(a + 0.45) * s.len;
        ctx.strokeStyle = `rgba(92, 232, 206, ${pulse * 0.65})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    } else if (this.theme.key === 'vol3') {
      // 第三卷：飘落冬雪 + 缓缓浮升的昆扬青蓝荧光微粒
      for (const p of this.particles) {
        if (p.gold) {
          p.x += Math.sin(t * 0.7 + p.phase) * 0.45;
          p.y -= Math.abs(p.vy) * 0.9 + 0.25;
          if (p.y < -8) { p.y = h + 8; p.x = Math.random() * w; }
          ctx.fillStyle = `rgba(102, 232, 214, ${0.24 + 0.42 * (0.5 + 0.5 * Math.sin(t * 2 + p.phase))})`;
        } else {
          p.x += Math.sin(t * 1.1 + p.phase) * 0.65;
          p.y += Math.abs(p.vy) * 1.45 + 0.35;
          if (p.y > h + 8) { p.y = -8; p.x = Math.random() * w; }
          ctx.fillStyle = `rgba(228, 242, 244, ${0.28 + 0.42 * (0.5 + 0.5 * Math.sin(t + p.phase))})`;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 1.05, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (this.theme.key === 'vol4') {
      // 第四卷：黄金时间螺旋粒子
      const cx = w * 0.5, cy = h * 0.48;
      for (const p of this.particles) {
        const ang = t * 0.45 + p.phase;
        const rad = ((p.x + p.y) % Math.min(w, h) * 0.45);
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad * 0.58;
        ctx.fillStyle = `rgba(246, 198, 108, ${0.25 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2 + p.phase))})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (this.theme.key === 'vol6') {
      // 第六卷《猫与死灵之书》：幻梦境星海微光 + 奥拉索尔细雪 + 北极星脉动
      const polX = w * 0.5, polY = h * 0.14;
      const polPulse = 0.72 + 0.28 * Math.sin(t * 2.1);
      const polGlow = ctx.createRadialGradient(polX, polY, 2, polX, polY, w * 0.14);
      polGlow.addColorStop(0, `rgba(228, 240, 255, ${0.24 * polPulse})`);
      polGlow.addColorStop(0.45, `rgba(148, 174, 244, ${0.1 * polPulse})`);
      polGlow.addColorStop(1, 'rgba(20, 28, 56, 0)');
      ctx.fillStyle = polGlow;
      ctx.fillRect(0, 0, w, h * 0.55);

      const aldGlow = ctx.createRadialGradient(w * 0.82, h * 0.36, 2, w * 0.82, h * 0.36, w * 0.1);
      aldGlow.addColorStop(0, `rgba(234, 120, 82, ${0.16 * (0.8 + 0.2 * Math.sin(t * 1.4))})`);
      aldGlow.addColorStop(1, 'rgba(234, 120, 82, 0)');
      ctx.fillStyle = aldGlow;
      ctx.fillRect(w * 0.65, h * 0.15, w * 0.35, h * 0.45);

      for (const p of this.particles) {
        if (p.gold) {
          // 浮升的梦境金银微尘
          p.x += Math.sin(t * 0.8 + p.phase) * 0.42;
          p.y -= Math.abs(p.vy) * 0.75 + 0.18;
          if (p.y < -8) { p.y = h + 8; p.x = Math.random() * w; }
          const a = 0.22 + 0.48 * (0.5 + 0.5 * Math.sin(t * 2.2 + p.phase));
          ctx.fillStyle = (p.phase > Math.PI) ? `rgba(244, 214, 146, ${a})` : `rgba(186, 206, 255, ${a})`;
        } else {
          // 奥拉索尔缓缓飘落的细雪
          p.x += Math.sin(t * 0.95 + p.phase) * 0.7 + 0.15;
          p.y += Math.abs(p.vy) * 1.15 + 0.28;
          if (p.y > h + 8) { p.y = -8; p.x = Math.random() * w; }
          if (p.x > w + 8) p.x = -8;
          ctx.fillStyle = `rgba(230, 238, 255, ${0.24 + 0.34 * (0.5 + 0.5 * Math.sin(t * 1.2 + p.phase))})`;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 1.02, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // 第一卷（及默认）：浮升金尘与深渊微光粒子
      for (const p of this.particles) {
        p.x += p.vx + Math.sin(t * 0.9 + p.phase) * 0.25;
        p.y += p.vy;
        if (p.y < -8) { p.y = h + 8; p.x = Math.random() * w; }
        if (p.x < -8) p.x = w + 8;
        if (p.x > w + 8) p.x = -8;
        const alpha = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.2 + p.phase));
        ctx.fillStyle = p.gold ? `rgba(229, 194, 125, ${alpha})` : `${this.theme.spark} ${alpha * 0.78})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    this.rafId = requestAnimationFrame((ts) => this.drawFrame(ts));
  }

  play(volumeKey = 'vol1', audio = null, onBeforeFadeOut = null) {
    if (!this.$root) return Promise.resolve();
    this.stop();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.active = true;
    this.theme = OPENING_THEMES[volumeKey] || OPENING_THEMES.vol1;
    this.$root.dataset.volume = this.theme.key;
    this.$root.classList.remove('fading-out');
    this.$root.hidden = false;
    this.resize();

    // 注入该卷专属 SVG 构图并重启动画
    const svg = this.$root.querySelector('.opening-svg');
    if (svg) {
      svg.innerHTML = this.theme.svg;
      const clone = svg.cloneNode(true);
      svg.replaceWith(clone);
    }

    // 更新本卷剧场开场文案（统一：卷编号居中 + 中文名 + 英文译名）并重启动画
    this.$root.setAttribute('aria-label', `${this.theme.kicker} ${this.theme.title}`);
    const kEl = this.$root.querySelector('.op-act-num');
    const tEl = this.$root.querySelector('.op-act-title');
    const lEl = this.$root.querySelector('.op-act-latin');
    if (kEl) kEl.textContent = this.theme.kicker;
    if (tEl) tEl.textContent = this.theme.title;
    if (lEl) lEl.textContent = this.theme.english || '';
    const titleWrap = this.$root.querySelector('.op-title-wrap');
    if (titleWrap) { const clone = titleWrap.cloneNode(true); titleWrap.replaceWith(clone); }

    if (audio) {
      if (this.theme.bgm) audio.playBGM(this.theme.bgm);
      if (this.theme.sfx) audio.playSFX(this.theme.sfx);
    }

    this.rafId = requestAnimationFrame((ts) => this.drawFrame(ts));

    return new Promise((resolve) => {
      this.resolver = resolve;
      const finish = () => {
        if (!this.active) return;
        clearTimeout(this.timer);
        if (typeof onBeforeFadeOut === 'function') onBeforeFadeOut();
        this.$root.classList.add('fading-out');
        setTimeout(() => {
          this.stop();
          resolve();
        }, reduced ? 40 : 620);
      };

      const onKey = (e) => {
        if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          finish();
        }
      };
      this._cleanupKey = () => window.removeEventListener('keydown', onKey);
      window.addEventListener('keydown', onKey);
      this.$root.onclick = finish;
      this.timer = setTimeout(finish, reduced ? 400 : 5400);
    });
  }

  stop() {
    this.active = false;
    clearTimeout(this.timer);
    if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
    if (this._cleanupKey) { this._cleanupKey(); this._cleanupKey = null; }
    if (this.$root) {
      this.$root.onclick = null;
      this.$root.hidden = true;
      this.$root.classList.remove('fading-out');
    }
  }
}

window.VolumeOpening = VolumeOpening;
