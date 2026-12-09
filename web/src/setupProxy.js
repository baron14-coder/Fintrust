/**
 * Optional local-only proxy. Disabled unless FINTRUST_ENABLE_DEV_PROXY=1.
 * Restart the dev server after changing this file.
 */
const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
  if (process.env.FINTRUST_ENABLE_DEV_PROXY !== '1') {
    return;
  }

  const authTarget = process.env.FINTRUST_AUTH_PROXY_TARGET || 'http://127.0.0.1:5001';
  const apiTarget = process.env.FINTRUST_API_PROXY_TARGET || 'http://127.0.0.1:4000';

  app.use(
    '/login',
    createProxyMiddleware({
      target: authTarget,
      changeOrigin: true,
    })
  );
  app.use(
    '/api',
    createProxyMiddleware({
      target: apiTarget,
      changeOrigin: true,
      pathRewrite: { '^/api': '' },
    })
  );
};
