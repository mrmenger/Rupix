// ==========================================
// RUPIX SERVER — Express.js для Render.com
// ==========================================

const express = require('express');
const path    = require('path');
const https   = require('https');
const http    = require('http');

const app  = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// MIDDLEWARE
// ==========================================
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Статические файлы
app.use(express.static(path.join(__dirname, '.'), {
  maxAge: '1h',
  etag: true
}));

// Заголовки безопасности
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// ==========================================
// МАРШРУТЫ
// ==========================================

// Health check
app.get('/health', (req, res) => {
  res.json({
    status:    'ok',
    app:       'RuPix',
    version:   '1.0.0',
    uptime:    Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    memory:    process.memoryUsage(),
    env:       process.env.NODE_ENV || 'development'
  });
});

// Keep-alive API
app.get('/api/ping', (req, res) => {
  res.json({ pong: true, time: Date.now(), app: 'RuPix 🔥' });
});

// Keep-alive пинг (клиентский)
app.get('/', (req, res, next) => {
  if (req.query._ka) {
    return res.json({ alive: true, ts: new Date().toISOString() });
  }
  next();
});

// SPA — все маршруты отдают index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// ==========================================
// ОБРАБОТКА ОШИБОК
// ==========================================
app.use((err, req, res, next) => {
  console.error('❌ Server error:', err.message);
  res.status(500).json({ error: 'Internal Server Error' });
});

// ==========================================
// ЗАПУСК
// ==========================================
const server = app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════╗
║          🔥 RuPix Server              ║
╠═══════════════════════════════════════╣
║  Порт:   ${PORT}                          ║
║  Режим:  ${(process.env.NODE_ENV||'development').padEnd(12)}           ║
║  Время:  ${new Date().toLocaleTimeString('ru')}                   ║
╚═══════════════════════════════════════╝
  `);

  // Keep-alive запускается через 30 сек после старта
  setTimeout(startServerKeepAlive, 30_000);
});

// ==========================================
// KEEP ALIVE — сервер пингует себя
// Предотвращает засыпание на Render.com
// ==========================================
function startServerKeepAlive() {
  const APP_URL = process.env.APP_URL || `http://localhost:${PORT}`;
  const INTERVAL= 10 * 60 * 1000; // 10 минут

  const ping = () => {
    const ts = new Date().toISOString();
    console.log(`\n💓 [${ts}] Keep-alive → ${APP_URL}/api/ping`);

    try {
      const url       = new URL(APP_URL + '/api/ping');
      const requester = url.protocol === 'https:' ? https : http;

      const req = requester.get(url.href, (res) => {
        let data = '';
        res.on('data', c => data += c);
        res.on('end', () => console.log(`   ✅ OK: ${data.substring(0,60)}`));
      });

      req.on('error', err => console.log(`   ⚠️ Error: ${err.message}`));
      req.setTimeout(8000, () => { req.destroy(); console.log('   ⚠️ Timeout'); });

    } catch (e) {
      console.log(`   ⚠️ Exception: ${e.message}`);
    }
  };

  // Первый пинг сразу, потом каждые 10 минут
  ping();
  setInterval(ping, INTERVAL);
  console.log('⏰ Keep-alive активен (каждые 10 мин)');
}

// ==========================================
// GRACEFUL SHUTDOWN
// ==========================================
process.on('SIGTERM', () => {
  console.log('🛑 SIGTERM получен, завершаем сервер...');
  server.close(() => { console.log('✅ Сервер остановлен'); process.exit(0); });
});

process.on('uncaughtException',  err => console.error('❌ Uncaught:', err));
process.on('unhandledRejection', err => console.error('❌ Rejection:', err));

module.exports = app;

/* ==========================================
   package.json — создайте в корне проекта:

{
  "name": "rupix",
  "version": "1.0.0",
  "description": "RuPix — Ретро Социальная Сеть",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}

   ==========================================
   ДЕПЛОЙ НА RENDER.COM:

   1. Загрузите все файлы на GitHub
   2. render.com → New → Web Service
   3. Подключите репозиторий
   4. Build Command:  npm install
   5. Start Command:  npm start
   6. Environment Variables:
      NODE_ENV = production
      APP_URL  = https://your-app-name.onrender.com
   7. Deploy!

   ==========================================
   КАК СТАТЬ ПЕРВЫМ АДМИНИСТРАТОРОМ:

   1. Зарегистрируйтесь на RuPix
   2. Откройте Firebase Console:
      console.firebase.google.com/project/zt7-games
   3. Firestore Database → users → ваш документ
   4. Добавьте поле:
      isAdmin = true (boolean)
   5. Сохраните и перезагрузите страницу
   6. В меню появится пункт "Админка" 🛡️

   ==========================================
   ПРАВИЛА FIRESTORE (вставьте в Rules):

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && request.auth.uid == uid;
      allow update: if request.auth != null && (
        request.auth.uid == uid ||
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true
      );
      allow delete: if request.auth != null &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }
    match /posts/{postId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && (
        resource.data.authorId == request.auth.uid ||
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true
      );
      match /comments/{cId} {
        allow read, create: if request.auth != null;
        allow delete: if request.auth != null && (
          resource.data.authorId == request.auth.uid ||
          get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true
        );
      }
    }
    match /chats/{chatId} {
      allow read, write: if request.auth != null;
      match /messages/{mId} {
        allow read, write: if request.auth != null;
      }
    }
    match /_keepalive/{doc} {
      allow read, write: if true;
    }
  }
}
   ========================================== */