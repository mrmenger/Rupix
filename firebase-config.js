// ==========================================
// FIREBASE CONFIG - RuPix
// Проект: zt7-games
// ==========================================

const firebaseConfig = {
  apiKey: "AIzaSyCG97tAE9KmU8spfIrVgy5kMxjqRQzHb5E",
  authDomain: "zt7-games.firebaseapp.com",
  databaseURL: "https://zt7-games-default-rtdb.firebaseio.com",
  projectId: "zt7-games",
  storageBucket: "zt7-games.firebasestorage.app",
  messagingSenderId: "235882731223",
  appId: "1:235882731223:web:514ff40b74af19cca04292",
  measurementId: "G-DYWDDE7QCL"
};

// ==========================================
// ИНИЦИАЛИЗАЦИЯ
// ==========================================
let firebaseApp = null;

try {
  if (typeof firebase !== 'undefined') {
    if (firebase.apps.length === 0) {
      firebaseApp = firebase.initializeApp(firebaseConfig);
    } else {
      firebaseApp = firebase.apps[0];
    }
    console.log('🔥 Firebase подключён! Проект: zt7-games');
  } else {
    console.warn('⚠️ Firebase SDK не загружен — демо-режим');
  }
} catch (e) {
  console.error('❌ Ошибка Firebase:', e);
}

// ==========================================
// ГЕТТЕРЫ СЕРВИСОВ
// ==========================================
const getAuth = () => {
  try { return (typeof firebase !== 'undefined' && firebase.apps.length > 0) ? firebase.auth() : null; }
  catch(e) { return null; }
};

const getDB = () => {
  try { return (typeof firebase !== 'undefined' && firebase.apps.length > 0) ? firebase.firestore() : null; }
  catch(e) { return null; }
};

const getStorage = () => {
  try { return (typeof firebase !== 'undefined' && firebase.apps.length > 0) ? firebase.storage() : null; }
  catch(e) { return null; }
};

const getRTDB = () => {
  try { return (typeof firebase !== 'undefined' && firebase.apps.length > 0) ? firebase.database() : null; }
  catch(e) { return null; }
};

// ==========================================
// РЕЖИМ РАБОТЫ
// ==========================================
const DEMO_MODE = (typeof firebase === 'undefined' || firebase.apps.length === 0);

// ==========================================
// ДЕМО-ХРАНИЛИЩЕ (localStorage fallback)
// ==========================================
const DemoStorage = {
  _get(key) { try { return JSON.parse(localStorage.getItem('rupix_' + key) || '{}'); } catch(e) { return {}; } },
  _set(key, val) { try { localStorage.setItem('rupix_' + key, JSON.stringify(val)); } catch(e) {} },

  get users() { return this._get('users'); },
  get posts() { return this._get('posts'); },
  get chats() { return this._get('chats'); },

  save() {},

  getCurrentUser() {
    const uid = localStorage.getItem('rupix_current_uid');
    if (!uid) return null;
    const u = this.users[uid];
    return u ? { uid, ...u } : null;
  },

  setUser(uid, data) {
    const u = this.users; u[uid] = data; this._set('users', u);
  },
  getUser(uid) { return this.users[uid] || null; },
  deleteUser(uid) { const u = this.users; delete u[uid]; this._set('users', u); },

  setPost(id, data) {
    const p = this.posts; p[id] = data; this._set('posts', p);
  },
  getPost(id) { return this.posts[id] || null; },
  deletePost(id) { const p = this.posts; delete p[id]; this._set('posts', p); },

  setChat(id, data) {
    const c = this.chats; c[id] = data; this._set('chats', c);
  },
  getChat(id) { return this.chats[id] || null; },

  getMessages(chatId) {
    try { return JSON.parse(localStorage.getItem('rupix_msg_' + chatId) || '[]'); } catch(e) { return []; }
  },
  addMessage(chatId, msg) {
    const msgs = this.getMessages(chatId); msgs.push(msg);
    localStorage.setItem('rupix_msg_' + chatId, JSON.stringify(msgs));
  },

  getComments(postId) {
    try { return JSON.parse(localStorage.getItem('rupix_com_' + postId) || '[]'); } catch(e) { return []; }
  },
  addComment(postId, comment) {
    const coms = this.getComments(postId); coms.push(comment);
    localStorage.setItem('rupix_com_' + postId, JSON.stringify(coms));
  }
};

console.log(`🔥 RuPix Firebase Config
📦 Проект: zt7-games
${DEMO_MODE ? '⚠️ Режим: ДЕМО' : '✅ Режим: FIREBASE ONLINE'}`);