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
      const normalized = this.normalizePath(raw ?? window.location.pathname);
      const clean = normalized.replace(/^\/+/, '');
      if (!clean) return { view: 'bookshelf', parts: [] };
      const parts = clean.split('/').map((s) => decodeURIComponent(s)).filter(Boolean);
      const view = parts[0] || 'bookshelf';
      if (!KNOWN_VIEWS.has(view)) return { view: 'bookshelf', parts: [] };
      return { view, parts };
    },

    sync(path, replace = false) {
      const target = this.normalizePath(path);
      const displayPath = target === '/bookshelf' ? '/' : target;
      if (window.location.pathname === displayPath && !window.location.hash) {
        this._lastPath = displayPath;
        return;
      }
      this._silent = true;
      this._lastPath = displayPath;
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
        const kind = sub === 'props' ? 'props' : sub === 'bg' || sub === 'bgs' ? 'bgs' : sub === 'cg' || sub === 'cgs' ? 'cgs' : 'chars';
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
      window.addEventListener('popstate', () => {
        if (this._silent || window.location.pathname === this._lastPath) return;
        this._lastPath = window.location.pathname;
        this.apply(window.location.pathname);
      });
      // 若用户通过旧版 #/... 书签进入，平滑重写为无 # 的规范路径
      if (window.location.hash && window.location.hash.startsWith('#/')) {
        const migrated = this.normalizePath(window.location.hash);
        this.sync(migrated, true);
        if (migrated !== '/bookshelf') {
          this.apply(migrated);
        }
        return;
      }
      const initialPath = this.normalizePath(window.location.pathname);
      this._lastPath = initialPath === '/bookshelf' ? '/' : initialPath;
      if (initialPath !== '/bookshelf') {
        this.apply(initialPath);
      } else if (window.location.pathname === '/bookshelf' || window.location.pathname === '/index.html') {
        this.sync('bookshelf', true);
      }
    },
  };

  window.VNRouter = VNRouter;
})();
