{
  "type": "uploaded file",
  "fileName": "sw.js",
  "fullContent": "const CACHE_NAME = 'kai-v3.4-autosave';\nconst ASSETS = [\n  './',\n  './index.html',\n  './manifest.json',\n  './icon-192.png',\n  './icon-512.png'\n];\n\n// インストール時：新しいファイルをキャッシュする\nself.addEventListener('install', (e) => {\n  e.waitUntil(\n    caches.open(CACHE_NAME).then((cache) => {\n      return cache.addAll(ASSETS);\n    })\n  );\n});\n\n// ネットワークリクエスト時：キャッシュがあればそれを返す（オフライン対応）\nself.addEventListener('fetch', (e) => {\n  e.respondWith(\n    caches.match(e.request).then((response) => {\n      return response || fetch(e.request);\n    })\n  );\n});\n\n// 起動時：古いキャッシュ（旧バージョンのアプリ）を削除してリフレッシュする\nself.addEventListener('activate', (e) => {\n  e.waitUntil(\n    caches.keys().then((keys) => {\n      return Promise.all(\n        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))\n      );\n    })\n  );\n});"
}
