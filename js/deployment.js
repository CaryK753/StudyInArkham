/* 部署路径适配：Vercel 默认根路径，Pages 由构建脚本注入配置。 */
(() => {
  const config = window.VN_DEPLOY || { base: '/', hash: false };
  window.VNDeployment = {
    ...config,
    currentPath() {
      return config.hash ? (location.hash || '#/bookshelf') : location.pathname;
    },
    url(path) {
      const route = path === '/bookshelf' || path === '/' ? '' : path.replace(/^\//, '');
      return config.hash ? `${config.base}${route ? '#/' + route : ''}` : '/' + route;
    },
    asset(path) { return config.base + path.replace(/^\//, ''); },
  };
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register(config.base + 'sw.js', { scope: config.base })
        .catch((err) => console.warn('Service Worker registration failed:', err));
    });
  }
  if (!config.hash && location.protocol.startsWith('http') && !['127.0.0.1', 'localhost'].includes(location.hostname)) {
    const script = document.createElement('script');
    script.defer = true;
    script.src = '/_vercel/insights/script.js';
    document.head.appendChild(script);
  }
})();
