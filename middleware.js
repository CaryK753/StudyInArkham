// Vercel Edge Routing Middleware: inject per-volume / per-chapter <title> and Open Graph / Twitter Card tags
// so social platforms (WeChat, QQ, Discord, X, Telegram, Slack, iMessage) display rich bespoke posters without running JS.
export const config = {
  matcher: ['/', '/bookshelf', '/home', '/atlas/:path*', '/play/:path*', '/gallery/:path*', '/inspector/:path*', '/saves'],
};

const SITE_NAME = '我在阿卡姆读大学';
const DEFAULT_TITLE = '我在阿卡姆读大学 · 互动视觉小说';
const DEFAULT_DESC = '踏入被迷雾、古籍与星海低语笼罩的阿卡姆。基于原著改编的非商用互动视觉小说演绎，含第一至第五卷共 90 篇演出、3D 章节沙盘、450+ 美术资产、动态配音与古典声景。';
const DEFAULT_OG = '/assets/og/og-home.jpg';

const VOLUMES = {
  "vol1": {
    "displayTitle": "第一卷 · 欢迎来到密大",
    "title": "欢迎来到密大",
    "number": 1,
    "roman": "I",
    "count": 13,
    "og": "/assets/og/og-vol1.jpg",
    "desc": "一份来自大洋彼岸的神秘科考名额、一枚刻着火焰之眼的改良旧印，以及通往密斯卡托尼克大学的不归旅途。含 1.1–1.13 共 13 篇全文演出与双语配音。"
  },
  "vol2": {
    "displayTitle": "第二卷 · 调查员初体验",
    "title": "调查员初体验",
    "number": 2,
    "roman": "II",
    "count": 17,
    "og": "/assets/og/og-vol2.jpg",
    "desc": "低地南区的辛普森公寓、迷雾笼罩的鹌鹑乡与旧卡特公馆——年轻的调查员首次直面超越常理的阴影。含 2.1–2.16 与幕间共 17 篇全文演出。"
  },
  "vol3": {
    "displayTitle": "第三卷 · 寒假生活",
    "title": "寒假生活",
    "number": 3,
    "roman": "III",
    "count": 15,
    "og": "/assets/og/og-vol3.jpg",
    "desc": "从皮克曼庄园与深地昆扬撒托城，一路追查至冬雪江海的艺术馆异变，跨越地底与都市的寒假之旅。含 3.1–3.14 与幕间共 15 篇全文演出与完整配音。"
  },
  "vol4": {
    "displayTitle": "第四卷 · 他来自白垩纪",
    "title": "他来自白垩纪",
    "number": 4,
    "roman": "IV",
    "count": 31,
    "og": "/assets/og/og-vol4.jpg",
    "desc": "穿越一亿年时光抵达白垩纪纳克特大图书馆；在古老者、飞天水螅与 1692 塞勒姆之间守住最后约定。含 4.1–4.28 与幕间番外共 31 篇全文演出。"
  },
  "vol5": {
    "displayTitle": "第五卷 · 清凉一夏",
    "title": "清凉一夏",
    "number": 5,
    "roman": "V",
    "count": 14,
    "og": "/assets/og/og-vol5.jpg",
    "desc": "盛夏归乡炎国苍山，探入深藏于群山之下的伊斯陵墓，在《群星之色彩》的折射光幕中迎来休幕之夜。含 5.1–5.12 与幕间休幕共 14 篇全文演出与完整配音。"
  }
};

const CHAPTERS = {"1.1": ["vol1", "特殊名额"], "1.2": ["vol1", "越过太平洋"], "1.3": ["vol1", "旧印"], "1.4": ["vol1", "入学测试"], "1.5": ["vol1", "调查员之路"], "1.6": ["vol1", "我的室友"], "1.7": ["vol1", "夜行"], "1.8": ["vol1", "神力测试"], "1.9": ["vol1", "室友的秘密"], "1.10": ["vol1", "借来的时间"], "1.11": ["vol1", "魔力考核"], "1.12": ["vol1", "寻龙法"], "1.13": ["vol1", "林中警告"], "2.1": ["vol2", "调查员初体验"], "2.2": ["vol2", "辛普森公寓"], "2.3": ["vol2", "隔壁房客"], "2.4": ["vol2", "暗巷追踪"], "2.5": ["vol2", "北区地下酒吧"], "2.6": ["vol2", "无声的支配"], "2.interlude": ["vol2", "幕间 · 往来邮件"], "2.7": ["vol2", "鹌鹑乡之雾"], "2.8": ["vol2", "猎犬的阴影"], "2.9": ["vol2", "公馆重逢"], "2.10": ["vol2", "破门而入"], "2.11": ["vol2", "倒数十秒"], "2.12": ["vol2", "天圣几何"], "2.13": ["vol2", "守秘人"], "2.14": ["vol2", "空无残留"], "2.15": ["vol2", "赛船之夜"], "2.16": ["vol2", "棋局未终"], "3.1": ["vol3", "皮克曼的邀约"], "3.2": ["vol3", "宾格镇与土丘"], "3.3": ["vol3", "黄金城撒托"], "3.4": ["vol3", "幽嘶惊变"], "3.5": ["vol3", "五分之一"], "3.6": ["vol3", "恩凯祭坛"], "3.7": ["vol3", "撒托斗兽"], "3.8": ["vol3", "暗誓归乡"], "3.9": ["vol3", "江海暗流"], "3.interlude40": ["vol3", "间章 · 失踪档案"], "3.10": ["vol3", "蜡像馆之夜"], "3.11": ["vol3", "时间展厅的敲门声"], "3.12": ["vol3", "时停回环"], "3.13": ["vol3", "拨动破晓"], "3.14": ["vol3", "深夜群星"], "4.1": ["vol4", "返校与交换"], "4.2": ["vol4", "纳克特的邀请"], "4.3": ["vol4", "邵杨在纳克特"], "4.4": ["vol4", "初醒白垩纪"], "4.5": ["vol4", "大图书馆"], "4.interlude51": ["vol4", "幕间 · 连接记录"], "4.6": ["vol4", "南极与冈瓦纳"], "4.7": ["vol4", "飞天水螅"], "4.8": ["vol4", "电击炮"], "4.9": ["vol4", "理性之族"], "4.10": ["vol4", "城中审讯"], "4.11": ["vol4", "双线通信"], "4.interlude58": ["vol4", "幕间 · 简森档案"], "4.12": ["vol4", "阿卡姆暗查"], "4.13": ["vol4", "古老者"], "4.14": ["vol4", "教团内应"], "4.15": ["vol4", "三月二十日"], "4.16": ["vol4", "束缚与审讯"], "4.17": ["vol4", "睡眠与梦痕"], "4.18": ["vol4", "江海与暗流"], "4.19": ["vol4", "对质与揭露"], "4.20": ["vol4", "五朔节篝火"], "4.21": ["vol4", "恐怖猎手"], "4.22": ["vol4", "对峙詹金"], "4.23": ["vol4", "1692 塞勒姆"], "4.24": ["vol4", "展览馆与空枪"], "4.25": ["vol4", "1925的终局"], "4.26": ["vol4", "水螅暴走"], "4.27": ["vol4", "风吹澳洲"], "4.interlude74": ["vol4", "幕间 · 奥德赛变相"], "4.28": ["vol4", "约定与归来"], "4.bonus": ["vol4", "番外 · 1925的录音"], "5.1": ["vol5", "归乡与求救"], "5.2": ["vol5", "苍山少年"], "5.3": ["vol5", "墓穴鳞影"], "5.4": ["vol5", "苍山之行"], "5.5": ["vol5", "罗伊格尔"], "5.6": ["vol5", "祖先的陵墓"], "5.7": ["vol5", "蒙布雕塑"], "5.8": ["vol5", "江海暗调查"], "5.9": ["vol5", "齐颜的告别"], "5.interlude86": ["vol5", "幕间 · 泥石流报道"], "5.10": ["vol5", "七十二小时"], "5.11": ["vol5", "江海人民公园"], "5.12": ["vol5", "群星之色彩"], "5.break": ["vol5", "休幕 · 第二幕前夜"]};

const GALLERY_LABELS = {
  chars: '角色立绘与全形态',
  cgs: '事件 CG 图鉴',
  bgs: '场景背景档案',
  props: '关键物品道具',
};

function escAttr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function resolveMeta(pathname, origin) {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  const parts = clean ? clean.split('/').map((s) => {
    try { return decodeURIComponent(s); } catch { return s; }
  }) : [];
  const view = parts[0] || 'bookshelf';
  const url = `${origin}${pathname === '/' ? '/' : '/' + clean}`;

  let title = DEFAULT_TITLE;
  let description = DEFAULT_DESC;
  let ogPath = DEFAULT_OG;
  let ogType = 'website';

  if (view === 'gallery') {
    const sub = parts[1] === 'bg' ? 'bgs' : parts[1] === 'cg' ? 'cgs' : (GALLERY_LABELS[parts[1]] ? parts[1] : 'chars');
    title = `${GALLERY_LABELS[sub]} · 美术资源鉴赏馆 — ${SITE_NAME}`;
    description = `浏览《${SITE_NAME}》${GALLERY_LABELS[sub]}：统一《重返未来：1999》复古厚涂质感，支持检索、筛选与自由缩放鉴赏。`;
  } else if (view === 'inspector') {
    title = `角色全形态预览 — ${SITE_NAME}`;
    description = `在线检视《${SITE_NAME}》全角色立绘、换装形态与动态呼吸演绎。`;
  } else if (view === 'saves') {
    title = `读取存档 — ${SITE_NAME}`;
    description = `继续你在阿卡姆、昆扬、白垩纪与苍山的阅读进度。`;
  } else if (view === 'atlas') {
    const volId = parts[1] || 'vol1';
    const vol = VOLUMES[volId];
    const chId = parts[2];
    const chEntry = chId && CHAPTERS[chId];
    if (vol) {
      ogPath = vol.og;
      if (chEntry) {
        title = `${chId} ${chEntry[1]} · ${vol.displayTitle}沙盘 — ${SITE_NAME}`;
        description = `在 3D 章节沙盘中定位《${vol.displayTitle}》第 ${chId} 篇「${chEntry[1]}」。${vol.desc}`;
      } else {
        title = `${vol.displayTitle} · 3D 沙盘 — ${SITE_NAME}`;
        description = vol.desc;
      }
    }
  } else if (view === 'play') {
    const chId = parts[2] || parts[1];
    const chEntry = chId && CHAPTERS[chId];
    const volId = (chEntry && chEntry[0]) || (VOLUMES[parts[1]] ? parts[1] : 'vol1');
    const vol = VOLUMES[volId];
    if (vol) {
      ogPath = vol.og;
      ogType = 'article';
      if (chEntry) {
        title = `${chId} ${chEntry[1]} · ${vol.displayTitle} — ${SITE_NAME}`;
        description = `正在演绎《${SITE_NAME}》${vol.displayTitle}第 ${chId} 篇「${chEntry[1]}」。${vol.desc}`;
      } else {
        title = `${vol.displayTitle} — ${SITE_NAME}`;
        description = vol.desc;
      }
    }
  }

  return {
    title,
    description,
    image: `${origin}${ogPath}`,
    url,
    ogType,
  };
}

function replaceTag(html, pattern, replacement) {
  return pattern.test(html) ? html.replace(pattern, replacement) : html;
}

export default async function middleware(request) {
  const reqUrl = new URL(request.url);
  if (request.method !== 'GET' && request.method !== 'HEAD') return;

  const indexUrl = new URL('/index.html', reqUrl.origin);
  const res = await fetch(indexUrl.toString(), {
    headers: { accept: 'text/html' },
  });
  if (!res.ok) return res;

  let html = await res.text();
  html = html.replace(/<head>/i, '<head>\n  <meta name="vn-hosting" content="vercel" />');
  const fwdHost = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim();
  const fwdProto = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim();
  const publicOrigin = (fwdHost && fwdProto) ? `${fwdProto}://${fwdHost}` : reqUrl.origin;
  const meta = resolveMeta(reqUrl.pathname, publicOrigin);
  const t = escAttr(meta.title);
  const d = escAttr(meta.description);
  const img = escAttr(meta.image);
  const u = escAttr(meta.url);

  html = replaceTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${t}</title>`);
  html = replaceTag(html, /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${d}" />`);
  html = replaceTag(html, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${u}" />`);
  html = replaceTag(html, /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:type" content="${meta.ogType}" />`);
  html = replaceTag(html, /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${u}" />`);
  html = replaceTag(html, /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${t}" />`);
  html = replaceTag(html, /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${d}" />`);
  html = replaceTag(html, /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${img}" />`);
  html = replaceTag(html, /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${t}" />`);
  html = replaceTag(html, /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${d}" />`);
  html = replaceTag(html, /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${img}" />`);

  const headers = new Headers(res.headers);
  headers.set('content-type', 'text/html; charset=utf-8');
  headers.set('cache-control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=600');
  headers.delete('content-length');
  headers.delete('content-encoding');
  return new Response(request.method === 'HEAD' ? null : html, { status: 200, headers });
}
