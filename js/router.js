/**
 * VNRouter — 轻量 History API SPA 路由器，为所有分卷、沙盘、演绎章、美术鉴赏馆与角色形态预览提供无 # 直达 URL 与浏览器前进/后退支持。
 *
 * 路由格式：
 *   /                                    书架首页（等同 /bookshelf）
 *   /bookshelf                           书架首页
 *   /atlas/<volId>[/<chapterId>]         对应大卷 3D 沙盘地图（可选定位小节）
 *   /play/<volId>/<chapterId>            直接进入对应小节演绎舞台
 *   /gallery[/chars|/cgs|/bgs|/props]    美术资源鉴赏馆（立绘 / CG / 背景 / 关键物品）
 *   /inspector[/<charId>[/<formKey>]]    角色全形态 Live2D 预览
 *   /saves                               读取存档弹窗
 *
 * 同时自动兼容并归一化旧版 /#/path 链接。
 */
(function () {
  const KNOWN_VIEWS = new Set(['bookshelf', 'home', 'atlas', 'play', 'gallery', 'inspector', 'saves']);

  const VNRouter = {
    _silent: false,
    _ready: false,
    _lastPath: '',

    normalizePath(raw) {
      let s = String(raw ?? '').trim();
      // 兼容旧版 #/xxx 链接
      if (s.startsWith('#')) s = s.replace(/^#\/?/, '');
      // 去掉 origin / 查询参数，仅保留规范化路径
      s = s.split('?')[0].split('#')[0].replace(/^\/+|\/+$/g, '');
      if (!s || s === 'index.html') return '/bookshelf';
      return '/' + s;
    },

    parse(raw) {
      const normalized = this.normalizePath(raw ?? window.VNDeployment.currentPath());
      const clean = normalized.replace(/^\/+/, '');
      if (!clean) return { view: 'bookshelf', parts: [] };
      const parts = clean.split('/').map((s) => decodeURIComponent(s)).filter(Boolean);
      const view = parts[0] || 'bookshelf';
      if (!KNOWN_VIEWS.has(view)) return { view: 'bookshelf', parts: [] };
      return { view, parts };
    },

    _setMeta(selector, attr, value) {
      let el = document.head?.querySelector(selector);
      if (!el && value) {
        el = document.createElement('meta');
        const m = selector.match(/\[(name|property)="([^"]+)"\]/);
        if (m) el.setAttribute(m[1], m[2]);
        document.head?.appendChild(el);
      }
      if (el && value) el.setAttribute(attr, value);
    },

    _findChapterName(chId, vol) {
      if (!chId) return '';
      const sources = [];
      if (vol?.chaptersSource) sources.push(vol.chaptersSource() || []);
      for (const v of (window.NOVEL_VOLUMES || [])) {
        if (v !== vol && v.chaptersSource) sources.push(v.chaptersSource() || []);
      }
      for (const list of sources) {
        const hit = list.find((c) => c.id === chId);
        if (hit) return hit.name || hit.title || chId;
      }
      return '';
    },

    updateMeta(raw) {
      const SITE_NAME = '我在阿卡姆读大学';
      const DEFAULT_TITLE = '我在阿卡姆读大学 · 互动视觉小说';
      const DEFAULT_DESC = '踏入被迷雾、古籍与星海低语笼罩的阿卡姆。基于原著改编的非商用互动视觉小说演绎，含第一至第六卷共 110 篇演出、3D 章节沙盘、480+ 美术资产、动态配音与古典声景。';
      const rawOrigin = window.location.origin;
      const origin = rawOrigin && rawOrigin !== 'null' ? rawOrigin : '';
      const { view, parts } = this.parse(raw);
      const norm = this.normalizePath(raw ?? window.VNDeployment.currentPath());
      const displayPath = norm === '/bookshelf' ? '/' : norm;
      const fullUrl = origin + window.VNDeployment.url(displayPath);

      let title = DEFAULT_TITLE;
      let description = DEFAULT_DESC;
      let ogPath = '/assets/og/og-home.jpg';
      let ogType = 'website';

      if (view === 'gallery') {
        const sub = parts[1] === 'props' ? '关键物品道具'
          : parts[1] === 'bg' || parts[1] === 'bgs' ? '场景背景档案'
          : parts[1] === 'cg' || parts[1] === 'cgs' ? '事件 CG 图鉴'
          : parts[1] === 'video' || parts[1] === 'videos' ? '过场动画'
          : parts[1] === 'music' || parts[1] === 'bgm' || parts[1] === 'ost' ? '配乐档案'
          : '角色立绘与全形态';
        title = `${sub} · 资源鉴赏馆 — ${SITE_NAME}`;
        description = `浏览《${SITE_NAME}》${sub}：统一《重返未来：1999》复古厚涂质感，支持检索、筛选与自由缩放鉴赏。`;
      } else if (view === 'inspector') {
        const charName = parts[1] && window.CHARACTERS?.[parts[1]]?.name;
        title = charName ? `${charName} · 角色全形态预览 — ${SITE_NAME}` : `角色全形态预览 — ${SITE_NAME}`;
        description = `在线检视《${SITE_NAME}》全角色立绘、换装形态与动态呼吸演绎。`;
      } else if (view === 'saves') {
        title = `读取存档 — ${SITE_NAME}`;
        description = '继续你在阿卡姆、昆扬、白垩纪、苍山与幻梦境的阅读进度。';
      } else if (view === 'atlas') {
        const volId = parts[1] || 'vol1';
        const vol = window.NOVEL_VOLUMES?.find((v) => v.id === volId && v.status === 'playable');
        const chId = parts[2];
        if (vol) {
          ogPath = `/assets/og/og-${vol.id}.jpg`;
          const chName = chId ? this._findChapterName(chId, vol) : '';
          if (chId && chName) {
            title = `${chId} ${chName} · ${vol.displayTitle}沙盘 — ${SITE_NAME}`;
            description = `在 3D 章节沙盘中定位《${vol.displayTitle}》第 ${chId} 篇「${chName}」。${vol.subtitle || ''}`;
          } else {
            title = `${vol.displayTitle} · 3D 沙盘 — ${SITE_NAME}`;
            description = `${vol.subtitle || vol.displayTitle} — 在 3D 沙盘中漫游探索阿卡姆与原著各卷地域。`;
          }
        }
      } else if (view === 'play') {
        const chId = parts[2] || parts[1] || '1.1';
        const vol = window.getVolumeByChapterId?.(chId) || window.NOVEL_VOLUMES?.find((v) => v.id === parts[1]);
        if (vol) {
          ogPath = `/assets/og/og-${vol.id}.jpg`;
          ogType = 'article';
          const chName = this._findChapterName(chId, vol);
          title = chName
            ? `${chId} ${chName} · ${vol.displayTitle} — ${SITE_NAME}`
            : `${vol.displayTitle} — ${SITE_NAME}`;
          description = chName
            ? `正在演绎《${SITE_NAME}》${vol.displayTitle}第 ${chId} 篇「${chName}」。`
            : `${vol.subtitle || vol.displayTitle}`;
        }
      }

      document.title = title;
      this._setMeta('meta[name="description"]', 'content', description);
      this._setMeta('meta[property="og:type"]', 'content', ogType);
      this._setMeta('meta[property="og:url"]', 'content', fullUrl);
      this._setMeta('meta[property="og:title"]', 'content', title);
      this._setMeta('meta[property="og:description"]', 'content', description);
      this._setMeta('meta[property="og:image"]', 'content', origin + window.VNDeployment.asset(ogPath));
      this._setMeta('meta[name="twitter:title"]', 'content', title);
      this._setMeta('meta[name="twitter:description"]', 'content', description);
      this._setMeta('meta[name="twitter:image"]', 'content', origin + window.VNDeployment.asset(ogPath));
      const canon = document.head?.querySelector('link[rel="canonical"]');
      if (canon) canon.setAttribute('href', fullUrl);
    },

    sync(path, replace = false) {
      const target = this.normalizePath(path);
      const displayPath = window.VNDeployment.url(target);
      this.updateMeta(target);
      if (window.location.pathname + window.location.hash === displayPath) {
        this._lastPath = window.VNDeployment.currentPath();
        return;
      }
      this._silent = true;
      this._lastPath = window.VNDeployment.hash ? '#' + target : displayPath;
      try {
        if (replace && window.history?.replaceState) {
          window.history.replaceState({ vnPath: displayPath }, '', displayPath);
        } else if (window.history?.pushState) {
          window.history.pushState({ vnPath: displayPath }, '', displayPath);
        }
      } catch {
        // 某些受限上下文可能禁止 pushState，忽略即可
      }
      setTimeout(() => { this._silent = false; }, 0);
    },

    apply(raw) {
      this.updateMeta(raw);
      const engine = window.vnEngine;
      if (!engine || !engine.script?.length) return;
      const { view, parts } = this.parse(raw);
      const archiveDlg = document.getElementById('archive');
      const closeArchive = () => {
        if (archiveDlg?.open) {
          archiveDlg._closingByRouter = true;
          archiveDlg.close();
          archiveDlg._closingByRouter = false;
        }
      };

      if (view === 'bookshelf' || view === 'home') {
        closeArchive();
        engine.closeAllModals?.(true);
        if (engine.atlas?.isOpen) engine.atlas.close();
        engine.returnToBookshelf?.(true);
        return;
      }

      if (view === 'gallery') {
        const sub = parts[1] || 'chars';
        const kind = sub === 'props' ? 'props'
          : sub === 'bg' || sub === 'bgs' ? 'bgs'
          : sub === 'cg' || sub === 'cgs' ? 'cgs'
          : sub === 'video' || sub === 'videos' ? 'videos'
          : sub === 'music' || sub === 'bgm' || sub === 'ost' || sub === 'audio' ? 'music'
          : 'chars';
        engine.closeAllModals?.(true);
        if (engine.atlas?.isOpen) engine.atlas.close();
        engine.$title?.classList.remove('hidden');
        window.openArtGallery?.(kind, true);
        return;
      }

      if (view === 'saves') {
        engine.closeAllModals?.(true);
        if (engine.atlas?.isOpen) engine.atlas.close();
        engine.$title?.classList.remove('hidden');
        window.openSaveArchive?.(engine, false, true);
        return;
      }

      if (view === 'inspector') {
        engine.closeAllModals?.(true);
        if (engine.atlas?.isOpen) engine.atlas.close();
        engine.$title?.classList.remove('hidden');
        window.openArtGallery?.('chars', true, parts[1] || null, parts[2] || null);
        return;
      }

      if (view === 'atlas') {
        closeArchive();
        engine.closeAllModals?.(true);
        const volId = parts[1] || 'vol1';
        const vol = window.NOVEL_VOLUMES?.find((v) => v.id === volId && v.status === 'playable');
        if (!vol) {
          engine.returnToBookshelf?.(true);
          this.sync('bookshelf', true);
          return;
        }
        const chId = parts[2] || vol.firstChapterId || '1.1';
        engine.openAtlasRoute?.(vol.id, chId, Boolean(parts[2]), true);
        return;
      }

      if (view === 'play') {
        closeArchive();
        engine.closeAllModals?.(true);
        if (engine.atlas?.isOpen) engine.atlas.close();
        const chId = parts[2] || parts[1] || '1.1';
        const vol = window.getVolumeByChapterId?.(chId);
        const idx = vol?.status === 'playable' ? engine.indexMap?.get(`${chId}:0`) : undefined;
        if (typeof idx === 'number') {
          engine.$title?.classList.add('hidden');
          engine.startNew?.(idx, true);
        } else {
          engine.returnToBookshelf?.(true);
          this.sync('bookshelf', true);
        }
      }
    },

    init() {
      if (this._ready) return;
      this._ready = true;
      const onNavigate = () => {
        const path = window.VNDeployment.currentPath();
        if (this._silent || path === this._lastPath) return;
        this._lastPath = path;
        this.apply(path);
      };
      window.addEventListener('popstate', onNavigate);
      if (window.VNDeployment.hash) window.addEventListener('hashchange', onNavigate);
      // 若用户通过旧版 #/... 书签进入，平滑重写为无 # 的规范路径
      if (window.location.hash && window.location.hash.startsWith('#/')) {
        const migrated = this.normalizePath(window.location.hash);
        this.sync(migrated, true);
        if (migrated !== '/bookshelf') {
          this.apply(migrated);
        }
        return;
      }
      const initialPath = this.normalizePath(window.VNDeployment.currentPath());
      this._lastPath = initialPath === '/bookshelf' ? '/' : initialPath;
      this.updateMeta(this._lastPath);
      if (initialPath !== '/bookshelf') {
        this.apply(initialPath);
      } else if (window.VNDeployment.currentPath() === '/bookshelf' || window.VNDeployment.currentPath() === '/index.html') {
        this.sync('bookshelf', true);
      }
    },
  };

  window.VNRouter = VNRouter;
})();
