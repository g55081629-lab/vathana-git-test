
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/home"
  },
  {
    "renderMode": 2,
    "route": "/dashboard"
  },
  {
    "renderMode": 2,
    "route": "/category"
  },
  {
    "renderMode": 2,
    "route": "/product"
  },
  {
    "renderMode": 2,
    "route": "/user"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 7656, hash: 'd07dddcfbb1e86611d72e11a0ff7eef51bded4839a474ad61c6d83038547963b', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 8185, hash: '5cff45b2250395e6c865a00162b16ba64e67e876c571f2a8b5085cbb6076d783', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'home/index.html': {size: 11769, hash: 'c91f46446dd26f18560551e3219af6573079ec5ae7a7a2ed37274aa3c04e1952', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)},
    'user/index.html': {size: 15004, hash: 'bbd93afaf2bbd82561a255bfaa3b0295bcf1d58e8e996c1a9836fb8dbbcedbd5', text: () => import('./assets-chunks/user_index_html.mjs').then(m => m.default)},
    'product/index.html': {size: 16176, hash: '26207fef8a23aece853297d73201463b1d0774361efe777b195a618d57a0e73a', text: () => import('./assets-chunks/product_index_html.mjs').then(m => m.default)},
    'category/index.html': {size: 14200, hash: '92969c0cf1089123c1799a7bb4cd5d7777cdbca573757c23fd8a7d7f2d4f48c4', text: () => import('./assets-chunks/category_index_html.mjs').then(m => m.default)},
    'dashboard/index.html': {size: 18786, hash: '5f6a3c2e6a7d4ec172814f30ecc1814766f014020913d8023ff3234e2d41eab0', text: () => import('./assets-chunks/dashboard_index_html.mjs').then(m => m.default)},
    'index.html': {size: 11769, hash: 'c91f46446dd26f18560551e3219af6573079ec5ae7a7a2ed37274aa3c04e1952', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
