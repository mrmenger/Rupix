/* ==========================================
   RUPIX - ПОЛНАЯ ЛОГИКА ПРИЛОЖЕНИЯ
   ========================================== */

'use strict';

// ==========================================
// ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ
// ==========================================
let currentUser       = null;
let currentUserData   = null;
let selectedClan      = '😎';
let currentChatId     = null;
let currentChatOtherId= null;
let currentPostIdComments = null;
let currentSearchTab  = 'users';
let currentSettingsTab= 'account';
let currentAdminTab   = 'dashboard';
let postImageBase64   = null;
let avatarBase64      = null;

// ==========================================
// БОЛЬШОЙ СПИСОК ЭМОДЗИ
// ==========================================
const EMOJI_CLANS = [
  '😎','🔥','💀','👾','🤖','🦁','🐲','⚡','🌟','🎮',
  '🚀','💎','🎭','🦊','🐺','🦋','🌈','💫','🎯','🏆',
  '🎸','🌙','☀️','🌊','🏔️','🌺','🍄','🦄','👻','🤡',
  '🧙','🧜','🧝','🧛','🤠','🥷','🫡','👑','🐉','🦅'
];

const EMOJI_DATA = {
  smileys:['😀','😃','😄','😁','😆','😅','🤣','😂','🙂','🙃','😉','😊','😇','🥰','😍','🤩','😘','😗','😚','😙','🥲','😋','😛','😜','🤪','😝','🤑','🤗','🤭','🤫','🤔','🫡','🤐','🤨','😐','😑','😶','😏','😒','🙄','😬','🤥','😌','😔','😪','🤤','😴','😷','🤒','🤕','🤢','🤮','🤧','🥵','🥶','🥴','😵','🤯','🤠','🥸','🥳','😎','🤓','🧐','😕','😟','🙁','☹️','😮','😯','😲','😳','🥺','😦','😧','😨','😰','😥','😢','😭','😱','😖','😣','😞','😓','😩','😫','🥱','😤','😡','😠','🤬','😈','👿','💀','☠️','💩','🤡','👹','👺','👻','👽','👾','🤖'],
  people:['👋','🤚','🖐️','✋','🖖','👌','🤌','🤏','✌️','🤞','🤟','🤘','🤙','👈','👉','👆','👇','☝️','👍','👎','✊','👊','🤛','🤜','👏','🙌','👐','🤲','🤝','🙏','💅','🤳','💪','🦾','🦿','🦵','🦶','👂','🦻','👃','👀','👁️','👅','👄','💋','🧑','👶','🧒','👦','👧','🧑','👱','👨','🧔','👩','🧓','👴','👵','🙍','🙎','🙅','🙆','💁','🙋','🧏','🙇','🤦','🤷','👮','💂','🕵️','👷','🫅','🤴','👸','🧙','🧝','🧛','🧟','🧞','🧜','🧚','👼','🤶','🎅','🦸','🦹'],
  nature:['🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐨','🐯','🦁','🐮','🐷','🐸','🐵','🙈','🙉','🙊','🐔','🐧','🐦','🦆','🦅','🦉','🦇','🐺','🐗','🐴','🦄','🐝','🐛','🦋','🐌','🐞','🐜','🦟','🦗','🕷️','🦂','🐢','🐍','🦎','🦖','🦕','🐙','🦑','🦐','🦞','🦀','🐡','🐠','🐟','🐬','🐳','🐋','🦈','🐊','🐅','🐆','🦍','🐘','🦛','🌵','🎄','🌲','🌳','🌴','🪵','🌱','🌿','☘️','🍀','🎍','🪴','🎋','🍃','🍂','🍁','🍄','🌾','💐','🌷','🌹','🥀','🌺','🌸','🌼','🌻','🌞','🌝','🌛','🌜','🌚','🌕','🌙','⭐','🌟','💫','✨','🌈','☁️','⛅','🌤️','🌊','❄️'],
  food:['🍎','🍐','🍊','🍋','🍌','🍉','🍇','🍓','🫐','🍈','🍒','🍑','🥭','🍍','🥥','🥝','🍅','🍆','🥑','🥦','🥬','🥒','🌶️','🫑','🧄','🧅','🥔','🍠','🥐','🥯','🍞','🥖','🥨','🧀','🥚','🍳','🧈','🥞','🧇','🥓','🥩','🍗','🍖','🌭','🍔','🍟','🍕','🫓','🥪','🥙','🧆','🌮','🌯','🥗','🍝','🍜','🍲','🍛','🍣','🍱','🥟','🦪','🍤','🍙','🍚','🍘','🍥','🥮','🍢','🧁','🍰','🎂','🍮','🍭','🍬','🍫','🍿','🍩','🍪','🌰','🥜','🍯','🍵','☕','🧃','🥤','🧋','🍺','🍻','🥂','🍷','🥃','🍸','🍹','🧉','🍾'],
  activities:['⚽','🏀','🏈','⚾','🥎','🎾','🏐','🏉','🎱','🏓','🏸','🥅','🎯','🪃','🏹','🎣','🤿','🎽','🎿','🛷','🥌','🪁','🎪','🤸','🏋️','🤺','🤼','🤾','🏌️','🏇','🧘','🏄','🚣','🧗','🚵','🚴','🏆','🥇','🥈','🥉','🏅','🎖️','🏵️','🎗️','🎫','🎟️','🎪','🤹','🎭','🎨','🎬','🎤','🎧','🎼','🎵','🎶','🥁','🪘','🎹','🪗','🎸','🎺','🎻','🪕','🎲','🎮','🕹️','🧩','🪅','🎰','🎳'],
  travel:['🚗','🚕','🚙','🚌','🏎️','🚓','🚑','🚒','🚐','🛻','🚚','🚛','🚜','🏍️','🛵','🚲','🛴','🛹','🛼','⛽','🚦','🚧','⚓','⛵','🚤','🛥️','🛳️','🚢','✈️','🛩️','🛫','🛬','🪂','💺','🚁','🛸','🚀','🛶','🚂','🚄','🚅','🚆','🚇','🚈','🚊','🚝','🚞','🏨','🏩','🏪','🏫','🏭','🏗️','🌁','🏠','🏡','🏢','🏬','🏣','🏥','🏦','🌃','🌆','🌇','🌉','🗼','🗽','⛪','🕌','🕍','⛩️','🗾','🗺️','🌍','🌎','🌏','🧭'],
  objects:['⌚','📱','💻','⌨️','🖥️','🖨️','🖱️','💽','💾','💿','📀','📷','📸','📹','🎥','📞','☎️','📺','📻','🧭','⏱️','⏰','📡','🔋','🔌','💡','🔦','🕯️','🪔','🧯','💰','💵','💳','💎','⚖️','🔧','🔨','⚒️','🛠️','🔩','⚙️','🔗','🧰','🧲','🪜','🔑','🗝️','🔐','🔒','🚪','🪞','🪟','🛋️','🪑','🚽','🚿','🛁','🧴','🧷','🧹','🧺','🧻','🧼','🪥','🧽','🛒','🎀','🎁','🎊','🎉','🎈','🎏','🎎','🎐','🎑','🎃','🎄','🎆','🎇','🧨','✨','🎋','🎍'],
  symbols:['❤️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','💔','❣️','💕','💞','💓','💗','💖','💘','💝','💟','☮️','✝️','☪️','🕉️','☸️','✡️','🔯','🕎','☯️','☦️','⛎','♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓','✅','❌','⭕','🛑','⛔','📛','🚫','💯','♻️','✅','🔱','🔰','⚠️','☢️','☣️','🆗','🆙','🆒','🆕','🆓','🔞','📵','🔕','🔇','🔈','🔉','🔊','📢','📣','🔔','🔕','🎵','🎶','💹','🔃','🔄','↩️','↪️','⤵️','⤴️','🔀','🔁','🔂','▶️','⏸️','⏹️','⏺️','⏭️','⏮️','⏩','⏪','🔼','🔽','➡️','⬅️','⬆️','⬇️'],
  flags:['🏳️','🏴','🚩','🏁','🏳️‍🌈','🏳️‍⚧️','🏴‍☠️','🇷🇺','🇺🇸','🇬🇧','🇩🇪','🇫🇷','🇯🇵','🇨🇳','🇰🇷','🇮🇹','🇪🇸','🇧🇷','🇨🇦','🇦🇺','🇺🇦','🇵🇱','🇸🇪','🇳🇴','🇩🇰','🇫🇮','🇳🇱','🇧🇪','🇨🇭','🇦🇹','🇵🇹','🇬🇷','🇹🇷','🇮🇳','🇲🇽','🇦🇷','🇿🇦','🇪🇬','🇸🇦','🇮🇷','🇮🇶','🇹🇭','🇻🇳','🇮🇩','🇵🇭','🇲🇾','🇸🇬','🇳🇿','🇮🇱','🇬🇪','🇦🇲','🇦🇿','🇰🇿','🇺🇿','🇹🇲','🇹🇯','🇰🇬','🇲🇩','🇧🇾','🇱🇻','🇱🇹','🇪🇪','🇫🇮','🇨🇿','🇸🇰','🇭🇺','🇷🇴','🇧🇬','🇭🇷','🇸🇮','🇧🇦','🇷🇸','🇲🇰','🇦🇱','🇲🇪']
};

// ==========================================
// СТАРТ
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initEmojiClanGrid();
  showEmojiCategory('smileys', document.querySelector('.emoji-cat-btn'));
  startApp();
  startKeepAlive();
});

function startApp() {
  setTimeout(() => {
    document.getElementById('loadingScreen').classList.add('hidden');

    if (DEMO_MODE) {
      const saved = DemoStorage.getCurrentUser();
      if (saved) {
        currentUser     = { uid: saved.uid };
        currentUserData = saved;
        initApp();
      } else {
        showAuthScreen();
      }
      return;
    }

    const auth = getAuth();
    if (!auth) { showAuthScreen(); return; }

    auth.onAuthStateChanged(async (user) => {
      if (user) {
        currentUser = user;
        await loadUserData(user.uid);
        initApp();
      } else {
        showAuthScreen();
      }
    });
  }, 3600);
}

function showAuthScreen() {
  document.getElementById('authScreen').classList.remove('hidden');
  document.getElementById('appScreen').classList.add('hidden');
}

async function initApp() {
  document.getElementById('authScreen').classList.add('hidden');
  document.getElementById('appScreen').classList.remove('hidden');

  updateSidebarUser();
  applyUserSettings();
  checkAdminStatus();
  showPage('feed');
  loadFeed();
  loadChats();
  buildAnimatedBg();
}

// ==========================================
// ЧАСТИЦЫ
// ==========================================
function initParticles() {
  const container = document.getElementById('pixelParticles');
  if (!container) return;
  const colors = ['#ff6b35','#00ffff','#ff00ff','#00ff41','#ffff00','#4488ff'];
  for (let i = 0; i < 35; i++) {
    const p = document.createElement('div');
    p.className = 'pixel-particle';
    p.style.cssText = `
      left:${Math.random()*100}%;
      width:${2+Math.random()*3}px;
      height:${2+Math.random()*3}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-delay:${Math.random()*8}s;
      animation-duration:${5+Math.random()*6}s;
    `;
    container.appendChild(p);
  }
}

function buildAnimatedBg() {
  const settings = currentUserData?.settings || {};
  if (settings.animatedBg === false) return;
  const bg = document.getElementById('animatedBg');
  if (!bg) return;
  bg.innerHTML = '';
  const colors = ['#ff6b35','#00ffff','#ff00ff','#00ff41','#ffff00','#4488ff','#aa44ff'];
  for (let i = 0; i < 18; i++) {
    const b = document.createElement('div');
    const size = 15 + Math.random() * 70;
    b.className = 'bubble';
    b.style.cssText = `
      left:${Math.random()*100}%;
      width:${size}px; height:${size}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-delay:${Math.random()*25}s;
      animation-duration:${18+Math.random()*22}s;
    `;
    bg.appendChild(b);
  }
}

// ==========================================
// АВТОРИЗАЦИЯ
// ==========================================
function switchAuthTab(tab) {
  document.getElementById('loginTab').classList.toggle('active', tab === 'login');
  document.getElementById('registerTab').classList.toggle('active', tab === 'register');
  document.getElementById('loginForm').classList.toggle('hidden', tab !== 'login');
  document.getElementById('registerForm').classList.toggle('hidden', tab !== 'register');
}

function initEmojiClanGrid() {
  const grid = document.getElementById('emojiClanGrid');
  if (!grid) return;
  grid.innerHTML = '';
  EMOJI_CLANS.forEach((emoji, i) => {
    const item = document.createElement('div');
    item.className = 'emoji-clan-item' + (i === 0 ? ' selected' : '');
    item.textContent = emoji;
    item.onclick = () => {
      document.querySelectorAll('.emoji-clan-item').forEach(el => el.classList.remove('selected'));
      item.classList.add('selected');
      selectedClan = emoji;
    };
    grid.appendChild(item);
  });
  selectedClan = EMOJI_CLANS[0];
}

async function loginUser() {
  const email    = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const errorEl  = document.getElementById('loginError');

  if (!email || !password) { showError(errorEl, 'Заполните все поля'); return; }

  if (DEMO_MODE) {
    const users = DemoStorage.users;
    const user  = Object.values(users).find(u => u.email === email && u.password === password);
    if (user) {
      currentUser     = { uid: user.uid };
      currentUserData = { ...user };
      localStorage.setItem('rupix_current_uid', user.uid);
      initApp();
    } else {
      showError(errorEl, 'Неверный email или пароль');
    }
    return;
  }

  try {
    const auth = getAuth();
    const cred = await auth.signInWithEmailAndPassword(email, password);
    currentUser = cred.user;
    await loadUserData(currentUser.uid);
    initApp();
  } catch (e) {
    showError(errorEl, getFirebaseError(e.code));
  }
}

async function registerUser() {
  const name     = document.getElementById('regName').value.trim();
  const username = document.getElementById('regUsername').value.trim().toLowerCase();
  const email    = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;
  const errorEl  = document.getElementById('registerError');

  if (!name || !username || !email || !password) { showError(errorEl, 'Заполните все поля'); return; }
  if (!/^[a-zA-Z0-9_]+$/.test(username))         { showError(errorEl, 'Username: только латиница, цифры и _'); return; }
  if (password.length < 6)                         { showError(errorEl, 'Пароль минимум 6 символов'); return; }

  const userData = {
    name, username, email,
    clan: selectedClan,
    bio: '', website: '', city: '',
    avatar: '',
    followers: [], following: [],
    postsCount: 0,
    isAdmin: false, isModerator: false, isBanned: false,
    createdAt: new Date().toISOString(),
    settings: {
      theme: 'dark', accent: 'orange', scale: 'm', animatedBg: true,
      notifications: { likes: true, comments: true, messages: true, follows: true },
      privacy: { privateAccount: false, showEmail: false, canMessage: 'all' }
    }
  };

  if (DEMO_MODE) {
    const existing = Object.values(DemoStorage.users).find(u => u.username === username);
    if (existing) { showError(errorEl, 'Username уже занят'); return; }

    const uid = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2,5);
    userData.uid      = uid;
    userData.password = password;
    DemoStorage.setUser(uid, userData);
    localStorage.setItem('rupix_current_uid', uid);
    currentUser     = { uid };
    currentUserData = { uid, ...userData };
    initApp();
    return;
  }

  try {
    const auth = getAuth();
    const db   = getDB();
    const cred = await auth.createUserWithEmailAndPassword(email, password);
    currentUser = cred.user;
    userData.uid = currentUser.uid;
    await db.collection('users').doc(currentUser.uid).set(userData);
    currentUserData = { uid: currentUser.uid, ...userData };
    initApp();
  } catch (e) {
    showError(errorEl, getFirebaseError(e.code));
  }
}

function validateUsername(input) {
  input.value = input.value.replace(/[^a-zA-Z0-9_]/g, '');
}

async function loadUserData(uid) {
  if (DEMO_MODE) {
    const u = DemoStorage.getUser(uid);
    currentUserData = u ? { uid, ...u } : null;
    return;
  }
  try {
    const doc = await getDB().collection('users').doc(uid).get();
    currentUserData = doc.exists ? { uid, ...doc.data() } : null;
  } catch(e) { console.error(e); }
}

async function logoutUser() {
  if (DEMO_MODE) {
    localStorage.removeItem('rupix_current_uid');
    currentUser = null; currentUserData = null;
    location.reload(); return;
  }
  try {
    await getAuth().signOut();
    currentUser = null; currentUserData = null;
    document.getElementById('appScreen').classList.add('hidden');
    showAuthScreen();
  } catch(e) { console.error(e); }
}

// ==========================================
// НАВИГАЦИЯ
// ==========================================
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
    p.classList.add('hidden');
  });
  const page = document.getElementById(name + 'Page');
  if (page) { page.classList.remove('hidden'); page.classList.add('active'); }

  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const nav = document.getElementById('nav-' + name);
  if (nav) nav.classList.add('active');

  document.querySelectorAll('.mobile-nav-btn').forEach(b => b.classList.remove('active'));
  const mnav = document.getElementById('mnav-' + name);
  if (mnav) mnav.classList.add('active');

  if (name === 'settings') loadSettingsContent(currentSettingsTab);
  if (name === 'admin')    loadAdminContent(currentAdminTab);
}

function showMyProfile() {
  if (currentUser) { showProfile(currentUser.uid); showPage('profile'); }
}

// ==========================================
// SIDEBAR
// ==========================================
function updateSidebarUser() {
  if (!currentUserData) return;
  const av   = currentUserData.avatar || genAvatar(currentUserData.name);
  const name = currentUserData.name || 'Пользователь';
  const un   = currentUserData.username || '...';

  const el = (id) => document.getElementById(id);
  if (el('sidebarAvatar'))    el('sidebarAvatar').src = av;
  if (el('sidebarName'))      el('sidebarName').textContent = name;
  if (el('sidebarUsername'))  el('sidebarUsername').textContent = '@' + un;
  if (el('createPostAvatar')) el('createPostAvatar').src = av;
  if (el('createPostName'))   el('createPostName').textContent = name;
  if (el('commentAvatar'))    el('commentAvatar').src = av;
}

function genAvatar(name) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name||'U')}&background=ff6b35&color=fff&bold=true&format=svg&size=100`;
}

async function checkAdminStatus() {
  if (!currentUserData) return;
  const adminNav = document.getElementById('nav-admin');
  if (currentUserData.isAdmin && adminNav) adminNav.classList.remove('hidden');
}

// ==========================================
// НАСТРОЙКИ — ПРИМЕНЕНИЕ
// ==========================================
function applyUserSettings() {
  if (!currentUserData?.settings) return;
  const s = currentUserData.settings;
  document.body.className = document.body.className.replace(/theme-\S+/g, '');
  document.body.classList.add('theme-' + (s.theme || 'dark'));
  document.body.className = document.body.className.replace(/accent-\S+/g, '');
  if (s.accent) document.body.classList.add('accent-' + s.accent);
  document.body.className = document.body.className.replace(/scale-\S+/g, '');
  if (s.scale) document.body.classList.add('scale-' + s.scale);
}

// ==========================================
// ЛЕНТА
// ==========================================
async function loadFeed() {
  const container = document.getElementById('feedContainer');
  container.innerHTML = '<div class="loading-posts">Загружаем посты...</div>';

  try {
    let posts = [];

    if (DEMO_MODE) {
      posts = Object.values(DemoStorage.posts)
        .sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else {
      const snap = await getDB().collection('posts')
        .orderBy('createdAt','desc').limit(40).get();
      posts = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }

    if (!posts.length) {
      container.innerHTML = `
        <div class="empty-state">
          <span class="empty-state-icon">📭</span>
          <p style="margin-bottom:1rem">Лента пуста — создай первый пост!</p>
          <button class="pixel-btn primary-btn" onclick="showCreatePost()">Создать пост</button>
        </div>`;
      return;
    }

    container.innerHTML = '';
    posts.forEach(p => container.appendChild(buildPostCard(p)));

  } catch(e) {
    console.error(e);
    container.innerHTML = '<div class="error-msg">Ошибка загрузки ленты. Попробуйте позже.</div>';
  }
}

function buildPostCard(post) {
  const card = document.createElement('div');
  card.className = 'post-card';
  card.id = 'post-' + post.id;

  const isLiked    = post.likes   && post.likes.includes(currentUser?.uid);
  const isReposted = post.reposts && post.reposts.includes(currentUser?.uid);
  const likes      = (post.likes   || []).length;
  const reposts    = (post.reposts || []).length;
  const comments   = post.commentsCount || 0;
  const av         = post.authorAvatar || genAvatar(post.authorName);
  const text       = formatText(post.text || '');

  card.innerHTML = `
    <div class="post-header">
      <img src="${av}" alt="av" class="post-avatar" onclick="showProfile('${post.authorId}')">
      <div class="post-user-info">
        <div class="post-username" onclick="showProfile('${post.authorId}')">${esc(post.authorName||'Пользователь')}</div>
        <div class="post-meta">@${esc(post.authorUsername||'user')} · ${timeAgo(post.createdAt)}</div>
      </div>
      <span class="post-clan">${post.authorClan||'😎'}</span>
      <button class="post-menu-btn" onclick="postMenu('${post.id}','${post.authorId}')">⋯</button>
    </div>
    ${post.image ? `<img src="${post.image}" alt="post" class="post-image" onclick="openPostView('${post.id}')">` : ''}
    <div class="post-body"><p class="post-text">${text}</p></div>
    <div class="post-actions">
      <button class="action-btn ${isLiked?'liked':''}" id="like-${post.id}" onclick="toggleLike('${post.id}',this)">
        ${isLiked?'❤️':'🤍'} <span class="action-count">${likes}</span>
      </button>
      <button class="action-btn" onclick="openComments('${post.id}')">
        💬 <span class="action-count">${comments}</span>
      </button>
      <button class="action-btn ${isReposted?'reposted':''}" id="repost-${post.id}" onclick="toggleRepost('${post.id}',this)">
        🔁 <span class="action-count">${reposts}</span>
      </button>
      <div class="action-spacer"></div>
      <button class="action-btn" onclick="sharePost('${post.id}')">📤</button>
    </div>`;

  return card;
}

function formatText(text) {
  return esc(text)
    .replace(/#(\w+)/g, '<span class="post-hashtag" onclick="searchByHashtag(\'$1\')">#$1</span>')
    .replace(/@(\w+)/g, '<span class="post-hashtag" onclick="showUserByUsername(\'$1\')">@$1</span>');
}

// ==========================================
// ЛАЙКИ / РЕПОСТЫ / ШЭРИНГ
// ==========================================
async function toggleLike(postId, btn) {
  if (!currentUser) { showToast('Войдите в аккаунт', 'error'); return; }

  const isLiked = btn.classList.contains('liked');
  const countEl = btn.querySelector('.action-count');
  const count   = parseInt(countEl.textContent) || 0;

  btn.classList.toggle('liked');
  countEl.textContent = isLiked ? Math.max(0, count-1) : count+1;
  btn.querySelector('span:first-child') && (btn.innerHTML = `${isLiked?'🤍':'❤️'} <span class="action-count">${isLiked?Math.max(0,count-1):count+1}</span>`);

  if (DEMO_MODE) {
    const post = DemoStorage.getPost(postId);
    if (post) {
      if (!post.likes) post.likes = [];
      const idx = post.likes.indexOf(currentUser.uid);
      if (idx === -1) post.likes.push(currentUser.uid);
      else post.likes.splice(idx, 1);
      DemoStorage.setPost(postId, post);
    }
    return;
  }

  try {
    const ref = getDB().collection('posts').doc(postId);
    await ref.update({
      likes: isLiked
        ? firebase.firestore.FieldValue.arrayRemove(currentUser.uid)
        : firebase.firestore.FieldValue.arrayUnion(currentUser.uid)
    });
  } catch(e) { console.error(e); }
}

async function toggleRepost(postId, btn) {
  if (!currentUser) { showToast('Войдите в аккаунт', 'error'); return; }

  const isReposted = btn.classList.contains('reposted');
  const countEl    = btn.querySelector('.action-count');
  const count      = parseInt(countEl.textContent) || 0;

  btn.classList.toggle('reposted');
  countEl.textContent = isReposted ? Math.max(0,count-1) : count+1;

  if (!isReposted) showToast('Репост добавлен', 'success');

  if (DEMO_MODE) {
    const post = DemoStorage.getPost(postId);
    if (post) {
      if (!post.reposts) post.reposts = [];
      const idx = post.reposts.indexOf(currentUser.uid);
      if (idx === -1) post.reposts.push(currentUser.uid);
      else post.reposts.splice(idx, 1);
      DemoStorage.setPost(postId, post);
    }
  }
}

function sharePost(postId) {
  const url = window.location.origin + '/?post=' + postId;
  if (navigator.share) {
    navigator.share({ title: 'RuPix', url });
  } else {
    navigator.clipboard.writeText(url).then(() => showToast('Ссылка скопирована', 'success'));
  }
}

function postMenu(postId, authorId) {
  const isOwn   = currentUser && authorId === currentUser.uid;
  const isAdmin = currentUserData?.isAdmin;
  const items   = [];

  if (isOwn || isAdmin) items.push({ label: 'Удалить пост',   fn: () => deletePost(postId) });
  items.push({ label: 'Пожаловаться', fn: () => reportPost(postId) });
  items.push({ label: 'Поделиться',   fn: () => sharePost(postId)  });

  const choice = prompt(items.map((it,i) => `${i+1}. ${it.label}`).join('\n') + '\n\nВведите номер или отмена:');
  const n = parseInt(choice);
  if (n >= 1 && n <= items.length) items[n-1].fn();
}

async function deletePost(postId) {
  if (!confirm('Удалить этот пост?')) return;

  if (DEMO_MODE) {
    DemoStorage.deletePost(postId);
    const el = document.getElementById('post-' + postId);
    if (el) el.remove();
    showToast('Пост удалён', 'success');
    return;
  }

  try {
    await getDB().collection('posts').doc(postId).delete();
    const el = document.getElementById('post-' + postId);
    if (el) el.remove();
    showToast('Пост удалён', 'success');
  } catch(e) { console.error(e); }
}

function reportPost(postId) {
  showToast('Жалоба отправлена', 'info');
}

// ==========================================
// СОЗДАНИЕ ПОСТА
// ==========================================
function showCreatePost() {
  updateSidebarUser();
  document.getElementById('postText').value = '';
  document.getElementById('postHashtagPreview').innerHTML = '';
  postImageBase64 = null;
  document.getElementById('imagePreview').classList.add('hidden');
  document.getElementById('imageUploadPlaceholder').classList.remove('hidden');
  document.getElementById('clearImageBtn').classList.add('hidden');
  showModal('createPostModal');
}

function previewPostImage(e) {
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 5*1024*1024) { showToast('Файл больше 5MB', 'error'); return; }

  const reader = new FileReader();
  reader.onload = (ev) => {
    postImageBase64 = ev.target.result;
    const pr = document.getElementById('imagePreview');
    pr.src = postImageBase64;
    pr.classList.remove('hidden');
    document.getElementById('imageUploadPlaceholder').classList.add('hidden');
    document.getElementById('clearImageBtn').classList.remove('hidden');
  };
  reader.readAsDataURL(file);
}

function clearPostImage() {
  postImageBase64 = null;
  document.getElementById('imagePreview').classList.add('hidden');
  document.getElementById('imageUploadPlaceholder').classList.remove('hidden');
  document.getElementById('clearImageBtn').classList.add('hidden');
  document.getElementById('postImageInput').value = '';
}

function updatePostPreview() {
  const text = document.getElementById('postText').value;
  const tags  = [...text.matchAll(/#(\w+)/g)].map(m => m[1]);
  const prev  = document.getElementById('postHashtagPreview');
  prev.innerHTML = tags.map(t => `<span class="hashtag-chip">#${t}</span>`).join('');
}

async function createPost() {
  if (!currentUser || !currentUserData) return;

  const text    = document.getElementById('postText').value.trim();
  const privacy = document.getElementById('postPrivacy').value;

  if (!text && !postImageBase64) { showToast('Напишите текст или добавьте фото', 'error'); return; }

  const postId   = 'post_' + Date.now() + '_' + Math.random().toString(36).substr(2,5);
  const hashtags = [...(text.matchAll(/#(\w+)/g)||[])].map(m => m[1].toLowerCase());

  const postData = {
    id: postId, text, image: postImageBase64 || null,
    authorId:       currentUser.uid,
    authorName:     currentUserData.name,
    authorUsername: currentUserData.username,
    authorAvatar:   currentUserData.avatar || '',
    authorClan:     currentUserData.clan   || '😎',
    hashtags, privacy,
    likes: [], reposts: [], commentsCount: 0,
    createdAt: new Date().toISOString()
  };

  if (DEMO_MODE) {
    DemoStorage.setPost(postId, postData);
    const users = DemoStorage.users;
    if (users[currentUser.uid]) {
      users[currentUser.uid].postsCount = (users[currentUser.uid].postsCount || 0) + 1;
      DemoStorage.setUser(currentUser.uid, users[currentUser.uid]);
    }
    closeModal('createPostModal');
    showToast('Пост опубликован', 'success');
    loadFeed();
    return;
  }

  try {
    const db = getDB();
    await db.collection('posts').doc(postId).set(postData);
    await db.collection('users').doc(currentUser.uid).update({
      postsCount: firebase.firestore.FieldValue.increment(1)
    });
    closeModal('createPostModal');
    showToast('Пост опубликован', 'success');
    loadFeed();
  } catch(e) {
    console.error(e);
    showToast('Ошибка публикации', 'error');
  }
}

// ==========================================
// СМАЙЛИКИ
// ==========================================
function showEmojiCategory(cat, btn) {
  if (btn) {
    document.querySelectorAll('.emoji-cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  const grid = document.getElementById('emojiGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const emojis = EMOJI_DATA[cat] || [];
  emojis.forEach(emoji => {
    const span = document.createElement('span');
    span.className   = 'emoji-item';
    span.textContent = emoji;
    span.title       = emoji;
    span.onclick     = () => insertEmojiToPost(emoji);
    grid.appendChild(span);
  });
}

function insertEmojiToPost(emoji) {
  const ta  = document.getElementById('postText');
  if (!ta) return;
  const pos = ta.selectionStart;
  ta.value  = ta.value.slice(0, pos) + emoji + ta.value.slice(pos);
  ta.selectionStart = ta.selectionEnd = pos + emoji.length;
  ta.focus();
  updatePostPreview();
}

function toggleCommentEmoji() {
  const panel = document.getElementById('commentEmojiPanel');
  panel.classList.toggle('hidden');
  if (!panel.classList.contains('hidden') && !panel.innerHTML.trim()) {
    panel.innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:3px">' +
      EMOJI_DATA.smileys.slice(0,48).map(e =>
        `<span class="emoji-item" style="font-size:1.2rem" onclick="insertCommentEmoji('${e}')">${e}</span>`
      ).join('') + '</div>';
  }
}

function insertCommentEmoji(emoji) {
  const inp = document.getElementById('commentInput');
  if (inp) { inp.value += emoji; inp.focus(); }
}

// ==========================================
// КОММЕНТАРИИ
// ==========================================
async function openComments(postId) {
  currentPostIdComments = postId;
  const list = document.getElementById('commentsList');
  list.innerHTML = '<div class="loading-posts">Загрузка...</div>';
  showModal('commentsModal');
  await loadComments(postId);
}

async function loadComments(postId) {
  const list = document.getElementById('commentsList');

  try {
    let comments = [];

    if (DEMO_MODE) {
      comments = DemoStorage.getComments(postId);
    } else {
      const snap = await getDB().collection('posts').doc(postId)
        .collection('comments').orderBy('createdAt','asc').get();
      comments = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }

    if (!comments.length) {
      list.innerHTML = '<div class="empty-state" style="padding:2rem">Комментариев пока нет. Будьте первым!</div>';
      return;
    }

    list.innerHTML = '';
    comments.forEach(c => {
      const el  = document.createElement('div');
      el.className = 'comment-item';
      const av  = c.authorAvatar || genAvatar(c.authorName);
      el.innerHTML = `
        <img src="${av}" alt="av" class="mini-avatar">
        <div class="comment-content">
          <div class="comment-author">${esc(c.authorName||'Пользователь')} <span style="opacity:0.6">${c.authorClan||''}</span></div>
          <div class="comment-text">${esc(c.text)}</div>
          <div class="comment-time">${timeAgo(c.createdAt)}</div>
        </div>`;
      list.appendChild(el);
    });

    list.scrollTop = list.scrollHeight;
  } catch(e) {
    console.error(e);
    list.innerHTML = '<div class="error-msg">Ошибка загрузки комментариев</div>';
  }
}

async function submitComment() {
  if (!currentUser || !currentUserData || !currentPostIdComments) return;

  const inp  = document.getElementById('commentInput');
  const text = inp.value.trim();
  if (!text) return;

  const comment = {
    id:             'com_' + Date.now(),
    text,
    authorId:       currentUser.uid,
    authorName:     currentUserData.name,
    authorUsername: currentUserData.username,
    authorAvatar:   currentUserData.avatar || '',
    authorClan:     currentUserData.clan   || '😎',
    createdAt:      new Date().toISOString()
  };

  inp.value = '';

  if (DEMO_MODE) {
    DemoStorage.addComment(currentPostIdComments, comment);
    const post = DemoStorage.getPost(currentPostIdComments);
    if (post) {
      post.commentsCount = (post.commentsCount||0)+1;
      DemoStorage.setPost(currentPostIdComments, post);
    }
    await loadComments(currentPostIdComments);
    return;
  }

  try {
    await getDB().collection('posts').doc(currentPostIdComments)
      .collection('comments').add(comment);
    await getDB().collection('posts').doc(currentPostIdComments).update({
      commentsCount: firebase.firestore.FieldValue.increment(1)
    });
    await loadComments(currentPostIdComments);
  } catch(e) { console.error(e); }
}

// ==========================================
// ПРОСМОТР ПОСТА
// ==========================================
async function openPostView(postId) {
  let post;
  if (DEMO_MODE) { post = DemoStorage.getPost(postId); }
  else {
    try {
      const doc = await getDB().collection('posts').doc(postId).get();
      if (doc.exists) post = { id: doc.id, ...doc.data() };
    } catch(e) {}
  }

  if (!post) return;

  const content = document.getElementById('postViewContent');
  const av      = post.authorAvatar || genAvatar(post.authorName);

  content.innerHTML = `
    <div style="padding:1.5rem">
      <div class="post-header" style="margin-bottom:1rem">
        <img src="${av}" alt="av" class="post-avatar"
             onclick="closeModal('postViewModal');showProfile('${post.authorId}')">
        <div class="post-user-info">
          <div class="post-username"
               onclick="closeModal('postViewModal');showProfile('${post.authorId}')">${esc(post.authorName)}</div>
          <div class="post-meta">@${esc(post.authorUsername)} · ${timeAgo(post.createdAt)}</div>
        </div>
        <span class="post-clan">${post.authorClan||'😎'}</span>
      </div>
      ${post.image ? `<img src="${post.image}" alt="post"
        style="width:100%;max-height:500px;object-fit:contain;border-radius:8px;margin-bottom:1rem;display:block">` : ''}
      <p class="post-text" style="margin-bottom:1rem">${formatText(post.text||'')}</p>
      <div class="post-actions" style="border-top:1px solid var(--border);padding-top:0.75rem">
        <button class="action-btn" onclick="toggleLike('${post.id}',this)">
          🤍 <span class="action-count">${(post.likes||[]).length}</span>
        </button>
        <button class="action-btn"
                onclick="closeModal('postViewModal');openComments('${post.id}')">
          💬 <span class="action-count">${post.commentsCount||0}</span>
        </button>
        <button class="action-btn" onclick="sharePost('${post.id}')">📤</button>
      </div>
    </div>`;

  showModal('postViewModal');
}

// ==========================================
// ПРОФИЛЬ
// ==========================================
async function showProfile(uid) {
  showPage('profile');
  const content = document.getElementById('profileContent');
  content.innerHTML = '<div class="loading-posts">Загрузка профиля...</div>';

  try {
    let userData;
    if (DEMO_MODE) {
      userData = DemoStorage.getUser(uid);
      if (userData) userData = { uid, ...userData };
    } else {
      const doc = await getDB().collection('users').doc(uid).get();
      userData  = doc.exists ? { uid, ...doc.data() } : null;
    }

    if (!userData) {
      content.innerHTML = '<div class="empty-state">Пользователь не найден</div>';
      return;
    }

    const isOwn       = currentUser && uid === currentUser.uid;
    const isFollowing = currentUserData?.following?.includes(uid);
    const followers   = (userData.followers || []).length;
    const following   = (userData.following || []).length;
    const av          = userData.avatar || genAvatar(userData.name);

    content.innerHTML = `
      <div class="profile-header">
        <div class="profile-cover"><div class="profile-cover-pattern"></div></div>
        <div class="profile-info">
          <div class="profile-actions-top">
            ${isOwn ? `
              <button class="pixel-btn" onclick="showEditProfile()">Редактировать</button>
            ` : `
              <button class="pixel-btn ${isFollowing?'':'primary-btn'}"
                      onclick="toggleFollow('${uid}',this)">
                ${isFollowing ? 'Отписаться' : 'Подписаться'}
              </button>
              <button class="pixel-btn" onclick="startChat('${uid}')">Написать</button>
            `}
          </div>
          <div class="profile-avatar-container">
            <img src="${av}" alt="avatar" class="profile-avatar-large">
          </div>
          <div class="profile-name-row">
            <span class="profile-name">${esc(userData.name||'Пользователь')}</span>
            <span class="profile-clan">${userData.clan||'😎'}</span>
            ${userData.isAdmin ? '<span style="background:var(--red);color:#fff;padding:0.1rem 0.4rem;border-radius:4px;font-size:0.7rem">ADMIN</span>' : ''}
            ${userData.isModerator ? '<span style="background:#cc9900;color:#000;padding:0.1rem 0.4rem;border-radius:4px;font-size:0.7rem">MOD</span>' : ''}
          </div>
          <div class="profile-username">@${esc(userData.username||'user')}</div>
          ${userData.bio ? `<div class="profile-bio">${esc(userData.bio)}</div>` : ''}
          <div class="profile-meta">
            ${userData.city ? `<span>${esc(userData.city)}</span>` : ''}
            ${userData.website ? `<span><a href="${esc(userData.website)}" target="_blank">${esc(userData.website)}</a></span>` : ''}
            <span>С ${new Date(userData.createdAt||Date.now()).toLocaleDateString('ru',{year:'numeric',month:'long'})}</span>
          </div>
          <div class="profile-stats">
            <div class="profile-stat">
              <span class="stat-num">${userData.postsCount||0}</span>
              <span class="stat-label">Постов</span>
            </div>
            <div class="profile-stat">
              <span class="stat-num">${followers}</span>
              <span class="stat-label">Подписчиков</span>
            </div>
            <div class="profile-stat">
              <span class="stat-num">${following}</span>
              <span class="stat-label">Подписок</span>
            </div>
          </div>
        </div>
      </div>
      <div id="profilePostsGrid" class="profile-posts-grid">
        <div class="loading-posts" style="grid-column:1/-1">Загрузка постов...</div>
      </div>`;

    loadProfilePosts(uid);

  } catch(e) {
    console.error(e);
    content.innerHTML = '<div class="error-msg">Ошибка загрузки профиля</div>';
  }
}

async function loadProfilePosts(uid) {
  const grid = document.getElementById('profilePostsGrid');
  if (!grid) return;

  try {
    let posts = [];
    if (DEMO_MODE) {
      posts = Object.values(DemoStorage.posts)
        .filter(p => p.authorId === uid)
        .sort((a,b) => new Date(b.createdAt)-new Date(a.createdAt));
    } else {
      const snap = await getDB().collection('posts')
        .where('authorId','==',uid).orderBy('createdAt','desc').get();
      posts = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }

    if (!posts.length) {
      grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><span class="empty-state-icon">📷</span><p>Постов пока нет</p></div>';
      return;
    }

    grid.innerHTML = '';
    posts.forEach(post => {
      if (post.image) {
        const thumb = document.createElement('div');
        thumb.className = 'profile-post-thumb';
        thumb.innerHTML = `
          <img src="${post.image}" alt="post" loading="lazy">
          <div class="profile-post-thumb-overlay">
            <span>❤️ ${(post.likes||[]).length}</span>
            <span>💬 ${post.commentsCount||0}</span>
          </div>`;
        thumb.onclick = () => openPostView(post.id);
        grid.appendChild(thumb);
      } else {
        const thumb = document.createElement('div');
        thumb.className = 'profile-post-text-thumb';
        thumb.textContent = (post.text||'').substring(0,60) + '...';
        thumb.onclick = () => openPostView(post.id);
        grid.appendChild(thumb);
      }
    });
  } catch(e) { console.error(e); }
}

async function toggleFollow(uid, btn) {
  if (!currentUser || !currentUserData) return;

  const isFollowing = currentUserData.following?.includes(uid);
  if (!currentUserData.following) currentUserData.following = [];

  if (!isFollowing) {
    currentUserData.following.push(uid);
    btn.textContent = 'Отписаться';
    btn.classList.remove('primary-btn');
    showToast('Вы подписались', 'success');
  } else {
    currentUserData.following = currentUserData.following.filter(id => id !== uid);
    btn.textContent = 'Подписаться';
    btn.classList.add('primary-btn');
    showToast('Вы отписались', 'info');
  }

  if (DEMO_MODE) {
    DemoStorage.setUser(currentUser.uid, currentUserData);
    const otherUser = DemoStorage.getUser(uid);
    if (otherUser) {
      if (!otherUser.followers) otherUser.followers = [];
      if (!isFollowing) otherUser.followers.push(currentUser.uid);
      else otherUser.followers = otherUser.followers.filter(id => id !== currentUser.uid);
      DemoStorage.setUser(uid, otherUser);
    }
    return;
  }

  try {
    const db = getDB();
    await db.collection('users').doc(currentUser.uid).update({
      following: isFollowing
        ? firebase.firestore.FieldValue.arrayRemove(uid)
        : firebase.firestore.FieldValue.arrayUnion(uid)
    });
    await db.collection('users').doc(uid).update({
      followers: isFollowing
        ? firebase.firestore.FieldValue.arrayRemove(currentUser.uid)
        : firebase.firestore.FieldValue.arrayUnion(currentUser.uid)
    });
  } catch(e) { console.error(e); }
}

// ==========================================
// РЕДАКТИРОВАНИЕ ПРОФИЛЯ
// ==========================================
function showEditProfile() {
  if (!currentUserData) return;
  document.getElementById('editName').value     = currentUserData.name     || '';
  document.getElementById('editUsername').value = currentUserData.username || '';
  document.getElementById('editBio').value      = currentUserData.bio      || '';
  document.getElementById('editWebsite').value  = currentUserData.website  || '';
  document.getElementById('editCity').value     = currentUserData.city     || '';
  document.getElementById('editAvatarPreview').src = currentUserData.avatar || genAvatar(currentUserData.name);
  avatarBase64 = null;
  showModal('editProfileModal');
}

function previewAvatar(e) {
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 2*1024*1024) { showToast('Файл больше 2MB', 'error'); return; }
  const reader = new FileReader();
  reader.onload = (ev) => {
    avatarBase64 = ev.target.result;
    document.getElementById('editAvatarPreview').src = avatarBase64;
  };
  reader.readAsDataURL(file);
}

async function saveProfile() {
  if (!currentUser || !currentUserData) return;

  const name     = document.getElementById('editName').value.trim();
  const username = document.getElementById('editUsername').value.trim().toLowerCase();
  const bio      = document.getElementById('editBio').value.trim();
  const website  = document.getElementById('editWebsite').value.trim();
  const city     = document.getElementById('editCity').value.trim();

  if (!name)     { showToast('Введите имя', 'error'); return; }
  if (!username) { showToast('Введите username', 'error'); return; }
  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    showToast('Username: только латиница, цифры и _', 'error'); return;
  }

  const updates = { name, username, bio, website, city };
  if (avatarBase64) updates.avatar = avatarBase64;

  Object.assign(currentUserData, updates);

  if (DEMO_MODE) {
    DemoStorage.setUser(currentUser.uid, currentUserData);
    updateSidebarUser();
    closeModal('editProfileModal');
    showToast('Профиль сохранён', 'success');
    showProfile(currentUser.uid);
    avatarBase64 = null;
    return;
  }

  try {
    await getDB().collection('users').doc(currentUser.uid).update(updates);
    updateSidebarUser();
    closeModal('editProfileModal');
    showToast('Профиль сохранён', 'success');
    showProfile(currentUser.uid);
    avatarBase64 = null;
  } catch(e) {
    console.error(e);
    showToast('Ошибка сохранения', 'error');
  }
}

// ==========================================
// ПОИСК
// ==========================================
function switchSearchTab(tab, btn) {
  currentSearchTab = tab;
  document.querySelectorAll('.search-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  performSearch();
}

async function performSearch() {
  const query   = document.getElementById('searchInput').value.trim().toLowerCase();
  const results = document.getElementById('searchResults');

  if (!query) {
    results.innerHTML = '<div class="search-placeholder">Начните вводить запрос</div>';
    return;
  }

  results.innerHTML = '<div class="loading-posts">Поиск...</div>';

  try {
    switch(currentSearchTab) {
      case 'users':    await searchUsers(query, results);    break;
      case 'posts':    await searchPosts(query, results);    break;
      case 'hashtags': await searchHashtags(query, results); break;
    }
  } catch(e) {
    console.error(e);
    results.innerHTML = '<div class="error-msg">Ошибка поиска</div>';
  }
}

async function searchUsers(query, container) {
  let users = [];
  if (DEMO_MODE) {
    users = Object.values(DemoStorage.users).filter(u =>
      (u.name     && u.name.toLowerCase().includes(query)) ||
      (u.username && u.username.toLowerCase().includes(query))
    );
  } else {
    const snap = await getDB().collection('users')
      .orderBy('username').startAt(query).endAt(query+'\uf8ff').limit(20).get();
    users = snap.docs.map(d => ({ uid: d.id, ...d.data() }));
  }

  if (!users.length) {
    container.innerHTML = '<div class="empty-state">Пользователи не найдены</div>';
    return;
  }

  container.innerHTML = users.map(u => `
    <div class="user-card" onclick="showProfile('${u.uid}')">
      <img src="${u.avatar||genAvatar(u.name)}" alt="av" class="user-card-avatar">
      <div class="user-card-info">
        <div class="user-card-name">${esc(u.name||'')} ${u.clan||''}</div>
        <div class="user-card-username">@${esc(u.username||'')}</div>
        ${u.bio ? `<div class="user-card-bio">${esc(u.bio.substring(0,80))}</div>` : ''}
      </div>
      <button class="pixel-btn small-btn">Открыть</button>
    </div>
  `).join('');
}

async function searchPosts(query, container) {
  let posts = [];
  if (DEMO_MODE) {
    posts = Object.values(DemoStorage.posts)
      .filter(p => p.text && p.text.toLowerCase().includes(query))
      .slice(0, 20);
  }

  if (!posts.length) {
    container.innerHTML = '<div class="empty-state">Посты не найдены</div>';
    return;
  }

  container.innerHTML = '';
  posts.forEach(p => container.appendChild(buildPostCard(p)));
}

async function searchHashtags(query, container) {
  const tag  = query.replace('#','');
  let posts  = [];

  if (DEMO_MODE) {
    posts = Object.values(DemoStorage.posts)
      .filter(p => p.hashtags && p.hashtags.some(h => h.includes(tag)))
      .slice(0, 20);
  }

  container.innerHTML = `
    <div class="hashtag-card" style="margin-bottom:1rem">
      <span style="font-size:2rem;opacity:0.4">#</span>
      <div>
        <div class="hashtag-tag">#${esc(tag)}</div>
        <div style="color:var(--text-muted);font-size:0.85rem">${posts.length} постов</div>
      </div>
    </div>`;

  if (!posts.length) {
    container.innerHTML += '<div class="empty-state">Постов с этим хештегом нет</div>';
    return;
  }

  posts.forEach(p => container.appendChild(buildPostCard(p)));
}

function searchByHashtag(tag) {
  showPage('search');
  document.getElementById('searchInput').value = '#' + tag;
  currentSearchTab = 'hashtags';
  document.querySelectorAll('.search-tab').forEach((t,i) => t.classList.toggle('active', i===2));
  performSearch();
}

async function showUserByUsername(username) {
  if (DEMO_MODE) {
    const u = Object.values(DemoStorage.users).find(u => u.username === username);
    if (u) showProfile(u.uid);
  }
}

// ==========================================
// ЧАТЫ
// ==========================================
async function loadChats() {
  if (!currentUser) return;
  const list = document.getElementById('chatsList');

  try {
    let chats = [];

    if (DEMO_MODE) {
      chats = Object.values(DemoStorage.chats)
        .filter(c => c.participants?.includes(currentUser.uid))
        .sort((a,b) => new Date(b.lastMessageAt||0)-new Date(a.lastMessageAt||0));
    } else {
      const snap = await getDB().collection('chats')
        .where('participants','array-contains',currentUser.uid)
        .orderBy('lastMessageAt','desc').get();
      chats = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }

    if (!chats.length) {
      list.innerHTML = `
        <div class="empty-chats">
          <p>Чатов пока нет</p>
          <p class="small-text">Найдите пользователей и начните общение!</p>
        </div>`;
      return;
    }

    list.innerHTML = '';

    for (const chat of chats) {
      const otherId = chat.participants.find(id => id !== currentUser.uid);
      let other;

      if (DEMO_MODE) { other = DemoStorage.getUser(otherId); }
      else {
        try {
          const doc = await getDB().collection('users').doc(otherId).get();
          other = doc.exists ? doc.data() : null;
        } catch(e) {}
      }

      if (!other) continue;

      const av   = other.avatar || genAvatar(other.name);
      const item = document.createElement('div');
      item.className = `chat-item${currentChatId === chat.id ? ' active' : ''}`;
      item.onclick   = () => openChat(chat.id, otherId);
      item.innerHTML = `
        <img src="${av}" alt="av" class="chat-item-avatar">
        <div class="chat-item-info">
          <div class="chat-item-name">${esc(other.name||'')} ${other.clan||''}</div>
          <div class="chat-item-preview">${esc(chat.lastMessage||'Начните диалог')}</div>
        </div>
        <div class="chat-item-time">${chat.lastMessageAt ? timeAgo(chat.lastMessageAt) : ''}</div>`;
      list.appendChild(item);
    }

  } catch(e) { console.error(e); }
}

async function openChat(chatId, otherUserId) {
  currentChatId       = chatId;
  currentChatOtherId  = otherUserId;

  document.querySelectorAll('.chat-item').forEach(i => i.classList.remove('active'));

  let other;
  if (DEMO_MODE) { other = DemoStorage.getUser(otherUserId); }
  else {
    try {
      const doc = await getDB().collection('users').doc(otherUserId).get();
      other = doc.exists ? doc.data() : null;
    } catch(e) {}
  }

  if (!other) return;

  const av  = other.avatar  || genAvatar(other.name);
  const myAv= currentUserData?.avatar || genAvatar(currentUserData?.name);

  const win = document.getElementById('chatWindow');
  win.innerHTML = `
    <div class="chat-window-header">
      <img src="${av}" alt="av" class="mini-avatar" onclick="showProfile('${otherUserId}')">
      <div style="cursor:pointer" onclick="showProfile('${otherUserId}')">
        <div style="font-weight:bold">${esc(other.name||'')} ${other.clan||''}</div>
        <div style="font-size:0.8rem;color:var(--text-muted)">@${esc(other.username||'')}</div>
      </div>
    </div>
    <div class="chat-messages" id="chatMessages"></div>
    <div class="chat-input-area">
      <img src="${myAv}" class="mini-avatar" alt="me">
      <input type="text" class="pixel-input chat-input" id="chatMsgInput"
             placeholder="Сообщение..." onkeydown="if(event.key==='Enter')sendMessage()">
      <button class="emoji-toggle-btn" onclick="toggleChatEmoji()">😊</button>
      <button class="pixel-btn primary-btn small-btn" onclick="sendMessage()">➤</button>
    </div>
    <div id="chatEmojiRow" class="chat-emoji-row hidden"></div>`;

  await loadMessages(chatId);
}

async function loadMessages(chatId) {
  const container = document.getElementById('chatMessages');
  if (!container) return;

  try {
    let messages = [];

    if (DEMO_MODE) {
      messages = DemoStorage.getMessages(chatId);
    } else {
      const snap = await getDB().collection('chats').doc(chatId)
        .collection('messages').orderBy('createdAt','asc').get();
      messages = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }

    container.innerHTML = '';

    if (!messages.length) {
      container.innerHTML = '<div class="empty-state" style="padding:2rem">Начните диалог!</div>';
      return;
    }

    messages.forEach(msg => {
      const isOwn = msg.senderId === currentUser.uid;
      const av    = isOwn
        ? (currentUserData?.avatar || genAvatar(currentUserData?.name))
        : (msg.senderAvatar || genAvatar(msg.senderName));

      const el = document.createElement('div');
      el.className = `message${isOwn?' own':''}`;
      el.innerHTML = `
        <img src="${av}" alt="av" class="message-avatar">
        <div>
          <div class="message-bubble">${esc(msg.text)}</div>
          <div class="message-time">${timeAgo(msg.createdAt)}</div>
        </div>`;
      container.appendChild(el);
    });

    container.scrollTop = container.scrollHeight;
  } catch(e) { console.error(e); }
}

async function sendMessage() {
  if (!currentUser || !currentUserData || !currentChatId) return;

  const inp  = document.getElementById('chatMsgInput');
  const text = inp.value.trim();
  if (!text) return;

  const msg = {
    id:           'msg_' + Date.now(),
    text,
    senderId:     currentUser.uid,
    senderName:   currentUserData.name,
    senderAvatar: currentUserData.avatar || '',
    createdAt:    new Date().toISOString()
  };

  inp.value = '';

  if (DEMO_MODE) {
    DemoStorage.addMessage(currentChatId, msg);
    const chat = DemoStorage.getChat(currentChatId);
    if (chat) {
      chat.lastMessage   = text;
      chat.lastMessageAt = msg.createdAt;
      DemoStorage.setChat(currentChatId, chat);
    }
    await loadMessages(currentChatId);
    loadChats();
    return;
  }

  try {
    const db = getDB();
    await db.collection('chats').doc(currentChatId).collection('messages').add(msg);
    await db.collection('chats').doc(currentChatId).update({
      lastMessage:   text,
      lastMessageAt: msg.createdAt
    });
    await loadMessages(currentChatId);
  } catch(e) { console.error(e); }
}

function toggleChatEmoji() {
  const row = document.getElementById('chatEmojiRow');
  if (!row) return;
  row.classList.toggle('hidden');
  if (!row.classList.contains('hidden') && !row.innerHTML.trim()) {
    row.innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:3px;max-height:100px;overflow-y:auto">' +
      EMOJI_DATA.smileys.slice(0,48).map(e =>
        `<span class="emoji-item" style="font-size:1.2rem" onclick="insertChatEmoji('${e}')">${e}</span>`
      ).join('') + '</div>';
  }
}

function insertChatEmoji(emoji) {
  const inp = document.getElementById('chatMsgInput');
  if (inp) { inp.value += emoji; inp.focus(); }
}

function showNewChatModal() {
  document.getElementById('newChatSearch').value = '';
  document.getElementById('newChatResults').innerHTML = '';
  showModal('newChatModal');
}

async function searchUsersForChat() {
  const query   = document.getElementById('newChatSearch').value.trim().toLowerCase();
  const results = document.getElementById('newChatResults');

  if (!query) { results.innerHTML = ''; return; }

  let users = [];
  if (DEMO_MODE) {
    users = Object.values(DemoStorage.users).filter(u =>
      u.uid !== currentUser.uid &&
      ((u.name     && u.name.toLowerCase().includes(query)) ||
       (u.username && u.username.toLowerCase().includes(query)))
    ).slice(0,10);
  }

  if (!users.length) {
    results.innerHTML = '<div class="empty-state" style="padding:1rem">Не найдено</div>';
    return;
  }

  results.innerHTML = users.map(u => `
    <div class="user-card" onclick="startChat('${u.uid}')">
      <img src="${u.avatar||genAvatar(u.name)}" alt="av" class="user-card-avatar">
      <div class="user-card-info">
        <div class="user-card-name">${esc(u.name||'')} ${u.clan||''}</div>
        <div class="user-card-username">@${esc(u.username||'')}</div>
      </div>
    </div>
  `).join('');
}

async function startChat(otherUserId) {
  if (!currentUser) return;
  closeModal('newChatModal');

  const chatId = [currentUser.uid, otherUserId].sort().join('__');

  if (DEMO_MODE) {
    if (!DemoStorage.getChat(chatId)) {
      DemoStorage.setChat(chatId, {
        id: chatId,
        participants:  [currentUser.uid, otherUserId],
        lastMessage:   '',
        lastMessageAt: null,
        createdAt:     new Date().toISOString()
      });
    }
  } else {
    try {
      const ref = getDB().collection('chats').doc(chatId);
      const doc = await ref.get();
      if (!doc.exists) {
        await ref.set({
          participants: [currentUser.uid, otherUserId],
          lastMessage: '', lastMessageAt: null,
          createdAt: new Date().toISOString()
        });
      }
    } catch(e) { console.error(e); }
  }

  showPage('chats');
  await loadChats();
  await openChat(chatId, otherUserId);
}

// ==========================================
// НАСТРОЙКИ
// ==========================================
function showSettingsTab(tab, btn) {
  currentSettingsTab = tab;
  document.querySelectorAll('.settings-nav-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  loadSettingsContent(tab);
}

function loadSettingsContent(tab) {
  const content = document.getElementById('settingsContent');
  if (!content || !currentUserData) return;
  const s = currentUserData.settings || {};

  switch(tab) {
    case 'account':       content.innerHTML = buildAccountSettings(s);    break;
    case 'appearance':    content.innerHTML = buildAppearanceSettings(s); break;
    case 'security':      content.innerHTML = buildSecuritySettings();    break;
    case 'privacy':       content.innerHTML = buildPrivacySettings(s);    break;
    case 'notifications': content.innerHTML = buildNotifSettings(s);      break;
  }
}

function buildAccountSettings(s) {
  return `
    <div class="settings-section">
      <div class="settings-section-title">АККАУНТ</div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Эмоджи-клан</div>
          <div class="settings-row-desc">Выбран при регистрации. Изменить нельзя.</div>
        </div>
        <span style="font-size:2rem">${currentUserData.clan||'😎'}</span>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Имя</div>
          <div class="settings-row-desc">Ваше отображаемое имя</div>
        </div>
        <input type="text" class="pixel-input" style="width:200px" id="s-name"
               value="${esc(currentUserData.name||'')}">
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Username</div>
          <div class="settings-row-desc">Уникальный идентификатор (латиница, цифры, _)</div>
        </div>
        <input type="text" class="pixel-input" style="width:200px" id="s-username"
               value="${esc(currentUserData.username||'')}" oninput="validateUsername(this)">
      </div>
      <div class="settings-row" style="flex-direction:column;align-items:flex-start">
        <div>
          <div class="settings-row-label">О себе</div>
          <div class="settings-row-desc">Расскажи немного о себе</div>
        </div>
        <textarea class="pixel-textarea" id="s-bio" rows="3"
          style="width:100%;margin-top:0.5rem"
          placeholder="Напиши что-нибудь о себе...">${esc(currentUserData.bio||'')}</textarea>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Email</div>
          <div class="settings-row-desc">Адрес для входа</div>
        </div>
        <span style="color:var(--text-muted)">${esc(currentUserData.email||'')}</span>
      </div>
      <div style="display:flex;gap:0.75rem;margin-top:1.5rem;flex-wrap:wrap">
        <button class="pixel-btn primary-btn" onclick="saveAccountSettings()">Сохранить</button>
        <button class="pixel-btn" onclick="showEditProfile()">Сменить аватар</button>
        <button class="pixel-btn danger-btn" onclick="logoutUser()">Выйти</button>
      </div>
    </div>`;
}

function buildAppearanceSettings(s) {
  const themes = [
    { id:'dark',   name:'Тёмная',  l:'#111118', r:'#0a0a0f' },
    { id:'light',  name:'Светлая', l:'#f0f0f8', r:'#e8e8f5' },
    { id:'purple', name:'Фиолет',  l:'#271e3f', r:'#0d0a1a' }
  ];
  const accents = [
    { id:'white',  c:'#ffffff' }, { id:'red',    c:'#ff4444' },
    { id:'green',  c:'#44ff88' }, { id:'yellow', c:'#ffdd44' },
    { id:'orange', c:'#ff6b35' }, { id:'cyan',   c:'#44ddff' },
    { id:'purple', c:'#aa44ff' }, { id:'lime',   c:'#88ff44' }
  ];

  return `
    <div class="settings-section">
      <div class="settings-section-title">ОФОРМЛЕНИЕ</div>

      <div class="settings-row" style="flex-direction:column;align-items:flex-start">
        <div>
          <div class="settings-row-label">Тема оформления</div>
          <div class="settings-row-desc">Выберите тему интерфейса</div>
        </div>
        <div class="theme-grid">
          ${themes.map(t => `
            <div class="theme-option" onclick="applyTheme('${t.id}',this)">
              <div class="theme-preview${s.theme===t.id?' selected':''}" id="thprev-${t.id}">
                <div class="theme-preview-l" style="background:${t.l}"></div>
                <div class="theme-preview-r" style="background:${t.r}"></div>
              </div>
              <span class="theme-label">${t.name}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="settings-row">
        <div>
          <div class="settings-row-label">Анимированный фон</div>
          <div class="settings-row-desc">Переливающиеся пузыри</div>
        </div>
        <label class="toggle">
          <input type="checkbox" ${s.animatedBg!==false?'checked':''}
                 onchange="applyAnimatedBg(this.checked)">
          <span class="toggle-slider"></span>
        </label>
      </div>

      <div class="settings-row" style="flex-direction:column;align-items:flex-start">
        <div>
          <div class="settings-row-label">Акцентный цвет</div>
          <div class="settings-row-desc">Цвет кнопок и ссылок</div>
        </div>
        <div class="accent-colors">
          ${accents.map(a => `
            <button class="accent-color-btn${s.accent===a.id?' selected':''}"
              style="background:${a.c}"
              onclick="applyAccent('${a.id}',this)" title="${a.id}"></button>
          `).join('')}
        </div>
      </div>

      <div class="settings-row" style="flex-direction:column;align-items:flex-start">
        <div>
          <div class="settings-row-label">Размер интерфейса</div>
          <div class="settings-row-desc">Масштаб всех элементов</div>
        </div>
        <div class="scale-btns">
          ${['s','m','l','xl'].map(sc => `
            <button class="scale-btn${s.scale===sc?' selected':''}"
                    onclick="applyScale('${sc}',this)">${sc.toUpperCase()}</button>
          `).join('')}
        </div>
      </div>

      <div class="settings-row" style="flex-direction:column;align-items:flex-start">
        <div>
          <div class="settings-row-label">Аккаунт</div>
          <div class="settings-row-desc">Управление профилем</div>
        </div>
        <div style="display:flex;gap:0.75rem;margin-top:0.75rem;flex-wrap:wrap">
          <button class="pixel-btn" onclick="showEditProfile()">Редактировать профиль</button>
          <button class="pixel-btn danger-btn" onclick="logoutUser()">Выйти</button>
        </div>
      </div>
    </div>`;
}

function buildSecuritySettings() {
  return `
    <div class="settings-section">
      <div class="settings-section-title">БЕЗОПАСНОСТЬ</div>
      <div class="input-group">
        <label class="pixel-label">НОВЫЙ ПАРОЛЬ</label>
        <input type="password" class="pixel-input" id="s-newpass" placeholder="минимум 6 символов">
      </div>
      <div class="input-group">
        <label class="pixel-label">ПОВТОР ПАРОЛЯ</label>
        <input type="password" class="pixel-input" id="s-newpass2" placeholder="повторите пароль">
      </div>
      <button class="pixel-btn primary-btn" onclick="changePassword()" style="margin-top:0.5rem">
        Изменить пароль
      </button>
      <div style="margin-top:2rem;padding-top:1rem;border-top:1px solid var(--border)">
        <div class="settings-row">
          <div>
            <div class="settings-row-label">Двухфакторная аутентификация</div>
            <div class="settings-row-desc">Дополнительная защита аккаунта</div>
          </div>
          <span style="color:var(--text-muted);font-size:0.85rem">Скоро</span>
        </div>
        <div class="settings-row">
          <div>
            <div class="settings-row-label">История входов</div>
            <div class="settings-row-desc">Устройства, с которых был выполнен вход</div>
          </div>
          <span style="color:var(--text-muted);font-size:0.85rem">Скоро</span>
        </div>
      </div>
    </div>`;
}

function buildPrivacySettings(s) {
  const p = s.privacy || {};
  return `
    <div class="settings-section">
      <div class="settings-section-title">ПРИВАТНОСТЬ</div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Закрытый аккаунт</div>
          <div class="settings-row-desc">Только подписчики видят ваши посты</div>
        </div>
        <label class="toggle">
          <input type="checkbox" id="pv-private" ${p.privateAccount?'checked':''}>
          <span class="toggle-slider"></span>
        </label>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Показывать email</div>
          <div class="settings-row-desc">Email виден другим пользователям</div>
        </div>
        <label class="toggle">
          <input type="checkbox" id="pv-email" ${p.showEmail?'checked':''}>
          <span class="toggle-slider"></span>
        </label>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Кто может писать вам</div>
          <div class="settings-row-desc">Личные сообщения</div>
        </div>
        <select class="pixel-select" id="pv-canmsg">
          <option value="all"       ${p.canMessage==='all'?'selected':''}>Все</option>
          <option value="followers" ${p.canMessage==='followers'?'selected':''}>Подписчики</option>
          <option value="none"      ${p.canMessage==='none'?'selected':''}>Никто</option>
        </select>
      </div>
      <button class="pixel-btn primary-btn" onclick="savePrivacy()" style="margin-top:1rem">
        Сохранить
      </button>
    </div>`;
}

function buildNotifSettings(s) {
  const n = s.notifications || {};
  return `
    <div class="settings-section">
      <div class="settings-section-title">УВЕДОМЛЕНИЯ</div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Лайки</div>
          <div class="settings-row-desc">Уведомления о лайках</div>
        </div>
        <label class="toggle">
          <input type="checkbox" id="notif-likes" ${n.likes!==false?'checked':''}>
          <span class="toggle-slider"></span>
        </label>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Комментарии</div>
          <div class="settings-row-desc">Уведомления о комментариях</div>
        </div>
        <label class="toggle">
          <input type="checkbox" id="notif-comments" ${n.comments!==false?'checked':''}>
          <span class="toggle-slider"></span>
        </label>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Сообщения</div>
          <div class="settings-row-desc">Уведомления о новых сообщениях</div>
        </div>
        <label class="toggle">
          <input type="checkbox" id="notif-messages" ${n.messages!==false?'checked':''}>
          <span class="toggle-slider"></span>
        </label>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Подписки</div>
          <div class="settings-row-desc">Кто-то подписался на вас</div>
        </div>
        <label class="toggle">
          <input type="checkbox" id="notif-follows" ${n.follows!==false?'checked':''}>
          <span class="toggle-slider"></span>
        </label>
      </div>
      <button class="pixel-btn primary-btn" onclick="saveNotifications()" style="margin-top:1rem">
        Сохранить
      </button>
    </div>`;
}

function applyTheme(theme) {
  document.body.className = document.body.className.replace(/theme-\S+/g,'');
  document.body.classList.add('theme-' + theme);
  document.querySelectorAll('[id^="thprev-"]').forEach(el => el.classList.remove('selected'));
  const prev = document.getElementById('thprev-'+theme);
  if (prev) prev.classList.add('selected');
  if (!currentUserData.settings) currentUserData.settings = {};
  currentUserData.settings.theme = theme;
  persistSettings();
}

function applyAccent(accent, btn) {
  document.body.className = document.body.className.replace(/accent-\S+/g,'');
  document.body.classList.add('accent-' + accent);
  document.querySelectorAll('.accent-color-btn').forEach(b => b.classList.remove('selected'));
  if (btn) btn.classList.add('selected');
  if (!currentUserData.settings) currentUserData.settings = {};
  currentUserData.settings.accent = accent;
  persistSettings();
}

function applyScale(scale, btn) {
  document.body.className = document.body.className.replace(/scale-\S+/g,'');
  document.body.classList.add('scale-' + scale);
  document.querySelectorAll('.scale-btn').forEach(b => b.classList.remove('selected'));
  if (btn) btn.classList.add('selected');
  if (!currentUserData.settings) currentUserData.settings = {};
  currentUserData.settings.scale = scale;
  persistSettings();
}

function applyAnimatedBg(enabled) {
  if (!currentUserData.settings) currentUserData.settings = {};
  currentUserData.settings.animatedBg = enabled;
  persistSettings();
  const bg = document.getElementById('animatedBg');
  if (!bg) return;
  if (enabled) buildAnimatedBg();
  else bg.innerHTML = '';
}

async function saveAccountSettings() {
  const name     = document.getElementById('s-name')?.value?.trim();
  const username = document.getElementById('s-username')?.value?.trim()?.toLowerCase();
  const bio      = document.getElementById('s-bio')?.value?.trim();

  if (!name || !username) { showToast('Заполните обязательные поля', 'error'); return; }
  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    showToast('Username: только латиница, цифры и _', 'error'); return;
  }

  Object.assign(currentUserData, { name, username, bio });
  updateSidebarUser();
  await persistSettings();
  showToast('Аккаунт сохранён', 'success');
}

async function savePrivacy() {
  if (!currentUserData.settings) currentUserData.settings = {};
  if (!currentUserData.settings.privacy) currentUserData.settings.privacy = {};
  const p = currentUserData.settings.privacy;
  p.privateAccount = document.getElementById('pv-private')?.checked;
  p.showEmail      = document.getElementById('pv-email')?.checked;
  p.canMessage     = document.getElementById('pv-canmsg')?.value || 'all';
  await persistSettings();
  showToast('Приватность сохранена', 'success');
}

async function saveNotifications() {
  if (!currentUserData.settings) currentUserData.settings = {};
  if (!currentUserData.settings.notifications) currentUserData.settings.notifications = {};
  const n = currentUserData.settings.notifications;
  n.likes    = document.getElementById('notif-likes')?.checked;
  n.comments = document.getElementById('notif-comments')?.checked;
  n.messages = document.getElementById('notif-messages')?.checked;
  n.follows  = document.getElementById('notif-follows')?.checked;
  await persistSettings();
  showToast('Уведомления сохранены', 'success');
}

async function changePassword() {
  const np  = document.getElementById('s-newpass')?.value;
  const np2 = document.getElementById('s-newpass2')?.value;
  if (!np || !np2)   { showToast('Заполните оба поля', 'error'); return; }
  if (np !== np2)    { showToast('Пароли не совпадают', 'error'); return; }
  if (np.length < 6) { showToast('Пароль минимум 6 символов', 'error'); return; }

  if (DEMO_MODE) {
    const u = DemoStorage.getUser(currentUser.uid);
    if (u) { u.password = np; DemoStorage.setUser(currentUser.uid, u); }
    showToast('Пароль изменён', 'success'); return;
  }

  try {
    await getAuth().currentUser.updatePassword(np);
    showToast('Пароль изменён', 'success');
  } catch(e) { showToast('Ошибка: ' + e.message, 'error'); }
}

async function persistSettings() {
  if (DEMO_MODE) { DemoStorage.setUser(currentUser.uid, currentUserData); return; }
  try {
    await getDB().collection('users').doc(currentUser.uid).update({
      settings: currentUserData.settings,
      name:     currentUserData.name,
      username: currentUserData.username,
      bio:      currentUserData.bio
    });
  } catch(e) { console.error(e); }
}

// ==========================================
// АДМИНКА
// ==========================================
function showAdminTab(tab, btn) {
  currentAdminTab = tab;
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  loadAdminContent(tab);
}

async function loadAdminContent(tab) {
  const content = document.getElementById('adminContent');
  if (!content) return;

  if (!currentUserData?.isAdmin) {
    content.innerHTML = '<div class="error-msg">Доступ запрещён. Требуются права администратора.</div>';
    return;
  }

  content.innerHTML = '<div class="loading-posts">Загрузка данных...</div>';

  const allUsers = [];
  const allPosts = [];

  if (DEMO_MODE) {
    allUsers.push(...Object.values(DemoStorage.users));
    allPosts.push(...Object.values(DemoStorage.posts));
  } else {
    try {
      const [usSnap, poSnap] = await Promise.all([
        getDB().collection('users').limit(100).get(),
        getDB().collection('posts').limit(100).get()
      ]);
      allUsers.push(...usSnap.docs.map(d=>({uid:d.id,...d.data()})));
      allPosts.push(...poSnap.docs.map(d=>({id:d.id,...d.data()})));
    } catch(e) { console.error(e); }
  }

  switch(tab) {
    case 'dashboard':   content.innerHTML = buildAdminDashboard(allUsers, allPosts); break;
    case 'users':       content.innerHTML = buildAdminUsers(allUsers);               break;
    case 'posts':       content.innerHTML = buildAdminPosts(allPosts);               break;
    case 'reports':     content.innerHTML = buildAdminReports();                     break;
    case 'broadcast':   content.innerHTML = buildAdminBroadcast();                   break;
    case 'siteSettings':content.innerHTML = buildAdminSiteSettings();                break;
  }
}

function buildAdminDashboard(users, posts) {
  const banned     = users.filter(u => u.isBanned).length;
  const admins     = users.filter(u => u.isAdmin).length;
  const totalLikes = posts.reduce((a,p) => a+(p.likes?.length||0), 0);
  const chatsCount = DEMO_MODE ? Object.keys(DemoStorage.chats).length : 0;

  return `
    <div class="stats-grid">
      <div class="stat-card"><div class="stat-card-icon">👥</div>
        <span class="stat-card-num">${users.length}</span>
        <span class="stat-card-label">Пользователей</span></div>
      <div class="stat-card"><div class="stat-card-icon">📝</div>
        <span class="stat-card-num">${posts.length}</span>
        <span class="stat-card-label">Постов</span></div>
      <div class="stat-card"><div class="stat-card-icon">💬</div>
        <span class="stat-card-num">${chatsCount}</span>
        <span class="stat-card-label">Чатов</span></div>
      <div class="stat-card"><div class="stat-card-icon">❤️</div>
        <span class="stat-card-num">${totalLikes}</span>
        <span class="stat-card-label">Лайков</span></div>
      <div class="stat-card"><div class="stat-card-icon">🚫</div>
        <span class="stat-card-num">${banned}</span>
        <span class="stat-card-label">Забанено</span></div>
      <div class="stat-card"><div class="stat-card-icon">🛡️</div>
        <span class="stat-card-num">${admins}</span>
        <span class="stat-card-label">Админов</span></div>
    </div>
    <h3 class="pixel-title" style="margin-top:1.5rem">Последние пользователи</h3>
    <table class="admin-table">
      <thead><tr><th>Аватар</th><th>Имя</th><th>Username</th><th>Роль</th><th>Дата</th></tr></thead>
      <tbody>
        ${users.slice(-6).reverse().map(u => `
          <tr>
            <td><img src="${u.avatar||genAvatar(u.name)}" class="admin-avatar" alt="av"></td>
            <td>${esc(u.name||'')}</td>
            <td>@${esc(u.username||'')}</td>
            <td><span class="role-badge ${u.isAdmin?'role-admin':u.isModerator?'role-moderator':u.isBanned?'role-banned':'role-user'}">
              ${u.isAdmin?'Admin':u.isModerator?'Mod':u.isBanned?'Banned':'User'}</span></td>
            <td>${new Date(u.createdAt||Date.now()).toLocaleDateString('ru')}</td>
          </tr>`).join('')}
      </tbody>
    </table>`;
}

function buildAdminUsers(users) {
  return `
    <div style="margin-bottom:1rem">
      <input type="text" class="pixel-input" placeholder="Поиск..." id="adminUserSearch"
             oninput="filterAdminTable()" style="max-width:280px">
    </div>
    <div style="overflow-x:auto">
    <table class="admin-table" id="adminUsersTable">
      <thead>
        <tr><th>Аватар</th><th>Имя</th><th>Email</th><th>Роль</th><th>Постов</th><th>Дата</th><th>Действия</th></tr>
      </thead>
      <tbody>
        ${users.map(u => `
          <tr id="urow-${u.uid||u.id}">
            <td><img src="${u.avatar||genAvatar(u.name)}" class="admin-avatar" alt="av"></td>
            <td>${esc(u.name||'')}</td>
            <td style="font-size:0.8rem">${esc(u.email||'')}</td>
            <td><span class="role-badge ${u.isAdmin?'role-admin':u.isModerator?'role-moderator':u.isBanned?'role-banned':'role-user'}">
              ${u.isAdmin?'Admin':u.isModerator?'Mod':u.isBanned?'Banned':'User'}</span></td>
            <td>${u.postsCount||0}</td>
            <td style="font-size:0.8rem">${new Date(u.createdAt||Date.now()).toLocaleDateString('ru')}</td>
            <td style="display:flex;gap:0.25rem;flex-wrap:wrap">
              <button class="pixel-btn small-btn" onclick="adminViewUser('${u.uid||u.id}')">Профиль</button>
              ${!u.isAdmin?`<button class="pixel-btn small-btn" onclick="adminToggleBan('${u.uid||u.id}',${!u.isBanned})">${u.isBanned?'Разбанить':'Бан'}</button>`:''}
              <button class="pixel-btn small-btn" onclick="adminSetRole('${u.uid||u.id}')">Роль</button>
              <button class="pixel-btn small-btn danger-btn" onclick="adminDeleteUser('${u.uid||u.id}')">Удалить</button>
            </td>
          </tr>`).join('')}
      </tbody>
    </table>
    </div>`;
}

function buildAdminPosts(posts) {
  return `
    <div style="overflow-x:auto">
    <table class="admin-table">
      <thead>
        <tr><th>Автор</th><th>Текст</th><th>Лайки</th><th>Коменты</th><th>Дата</th><th>Действия</th></tr>
      </thead>
      <tbody>
        ${posts.sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)).map(p => `
          <tr>
            <td>${esc(p.authorName||'')}</td>
            <td style="max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
              ${esc((p.text||'').substring(0,60))}</td>
            <td>${(p.likes||[]).length}</td>
            <td>${p.commentsCount||0}</td>
            <td style="font-size:0.8rem">${new Date(p.createdAt||Date.now()).toLocaleDateString('ru')}</td>
            <td>
              <button class="pixel-btn small-btn danger-btn"
                      onclick="adminDeletePost('${p.id}')">Удалить</button>
            </td>
          </tr>`).join('')}
      </tbody>
    </table>
    </div>`;
}

function buildAdminReports() {
  return `<div class="empty-state"><span class="empty-state-icon">🚨</span><p>Жалоб пока нет</p></div>`;
}

function buildAdminBroadcast() {
  return `
    <div class="settings-section">
      <div class="settings-section-title">РАССЫЛКА ВСЕМ ПОЛЬЗОВАТЕЛЯМ</div>
      <div class="input-group">
        <label class="pixel-label">ЗАГОЛОВОК</label>
        <input type="text" class="pixel-input" id="broadcastTitle" placeholder="Важное объявление">
      </div>
      <div class="input-group">
        <label class="pixel-label">СООБЩЕНИЕ</label>
        <textarea class="pixel-textarea" id="broadcastMsg" rows="5"
                  placeholder="Текст рассылки..."></textarea>
      </div>
      <button class="pixel-btn primary-btn" onclick="sendBroadcast()">Отправить всем</button>
    </div>`;
}

function buildAdminSiteSettings() {
  return `
    <div class="settings-section">
      <div class="settings-section-title">НАСТРОЙКИ САЙТА</div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Режим обслуживания</div>
          <div class="settings-row-desc">Сайт недоступен для пользователей</div>
        </div>
        <label class="toggle"><input type="checkbox"><span class="toggle-slider"></span></label>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Разрешить регистрацию</div>
          <div class="settings-row-desc">Новые пользователи могут регистрироваться</div>
        </div>
        <label class="toggle"><input type="checkbox" checked><span class="toggle-slider"></span></label>
      </div>
      <div class="settings-row">
        <div><div class="settings-row-label">Макс. размер фото</div></div>
        <select class="pixel-select">
          <option>5 MB</option><option>10 MB</option><option>2 MB</option>
        </select>
      </div>
    </div>
    <div class="settings-section">
      <div class="settings-section-title">НАЗНАЧЕНИЕ РОЛИ ПО UID</div>
      <div class="input-group">
        <label class="pixel-label">UID ПОЛЬЗОВАТЕЛЯ</label>
        <input type="text" class="pixel-input" id="roleUid" placeholder="user_12345...">
      </div>
      <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.75rem">
        <button class="pixel-btn" onclick="grantRoleByUid('admin')">Сделать Admin</button>
        <button class="pixel-btn" onclick="grantRoleByUid('moderator')">Сделать Mod</button>
        <button class="pixel-btn" onclick="grantRoleByUid('user')">Сбросить роль</button>
        <button class="pixel-btn danger-btn" onclick="grantRoleByUid('ban')">Забанить</button>
        <button class="pixel-btn success-btn" onclick="grantRoleByUid('unban')">Разбанить</button>
      </div>
    </div>`;
}

function filterAdminTable() {
  const q = document.getElementById('adminUserSearch')?.value?.toLowerCase();
  document.querySelectorAll('#adminUsersTable tbody tr').forEach(row => {
    row.style.display = !q || row.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
}

async function adminToggleBan(uid, ban) {
  if (!confirm(ban ? 'Забанить пользователя?' : 'Разбанить пользователя?')) return;

  if (DEMO_MODE) {
    const u = DemoStorage.getUser(uid);
    if (u) { u.isBanned = ban; DemoStorage.setUser(uid, u); }
  } else {
    try { await getDB().collection('users').doc(uid).update({ isBanned: ban }); }
    catch(e) { console.error(e); }
  }

  showToast(ban ? 'Пользователь забанен' : 'Пользователь разбанен', 'info');
  loadAdminContent('users');
}

async function adminDeleteUser(uid) {
  if (!confirm('Удалить этого пользователя? Действие необратимо!')) return;

  if (DEMO_MODE) { DemoStorage.deleteUser(uid); }
  else {
    try { await getDB().collection('users').doc(uid).delete(); }
    catch(e) { console.error(e); }
  }

  showToast('Пользователь удалён', 'success');
  loadAdminContent('users');
}

async function adminDeletePost(postId) {
  if (!confirm('Удалить этот пост?')) return;

  if (DEMO_MODE) { DemoStorage.deletePost(postId); }
  else {
    try { await getDB().collection('posts').doc(postId).delete(); }
    catch(e) { console.error(e); }
  }

  showToast('Пост удалён', 'success');
  loadAdminContent('posts');
}

function adminViewUser(uid) { showProfile(uid); }

function adminSetRole(uid) {
  const role = prompt('Введите роль: admin / moderator / user / ban / unban');
  if (role) grantRole(uid, role.trim().toLowerCase());
}

async function grantRole(uid, role) {
  const updates = {
    isAdmin:     role === 'admin',
    isModerator: role === 'moderator',
    isBanned:    role === 'ban'
  };
  if (role === 'user')  { updates.isAdmin = false; updates.isModerator = false; updates.isBanned = false; }
  if (role === 'unban') { updates.isBanned = false; }

  if (DEMO_MODE) {
    const u = DemoStorage.getUser(uid);
    if (u) { Object.assign(u, updates); DemoStorage.setUser(uid, u); showToast('Роль обновлена', 'success'); }
    else showToast('Пользователь не найден', 'error');
    loadAdminContent(currentAdminTab);
    return;
  }

  try {
    await getDB().collection('users').doc(uid).update(updates);
    showToast('Роль обновлена', 'success');
    loadAdminContent(currentAdminTab);
  } catch(e) { showToast('Ошибка: ' + e.message, 'error'); }
}

async function grantRoleByUid(role) {
  const uid = document.getElementById('roleUid')?.value?.trim();
  if (!uid) { showToast('Введите UID', 'error'); return; }
  await grantRole(uid, role);
}

function sendBroadcast() {
  const title = document.getElementById('broadcastTitle')?.value?.trim();
  const msg   = document.getElementById('broadcastMsg')?.value?.trim();
  if (!title || !msg) { showToast('Заполните все поля', 'error'); return; }
  showToast('Рассылка отправлена', 'success');
}

// ==========================================
// KEEP ALIVE
// ==========================================
function startKeepAlive() {
  const INTERVAL = 10 * 60 * 1000;

  const ping = () => {
    const ts = new Date().toISOString();
    console.log(`Keep-alive ping: ${ts}`);

    fetch(window.location.origin + '/?_ka=' + Date.now(), {
      method: 'GET', cache: 'no-store'
    }).then(() => {
      document.getElementById('keepAliveStatus').textContent = ts;
    }).catch(() => {});

    if (!DEMO_MODE) {
      const db = getDB();
      if (db) {
        db.collection('_keepalive').doc('ping')
          .set({ ts, app: 'rupix' }).catch(() => {});
      }
    }
  };

  setTimeout(() => { ping(); setInterval(ping, INTERVAL); }, 60 * 1000);
}

// ==========================================
// УТИЛИТЫ
// ==========================================
function showModal(id) {
  document.getElementById(id).classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
  document.body.style.overflow = '';
}

function showToast(msg, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast     = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity   = '0';
    toast.style.transform = 'translateX(80px)';
    toast.style.transition= 'all 0.3s';
    setTimeout(() => toast.remove(), 350);
  }, 3000);
}

function showError(el, msg) {
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 5000);
}

function timeAgo(dateStr) {
  if (!dateStr) return '';
  const diff = Math.floor((Date.now() - new Date(dateStr)) / 1000);
  if (diff < 60)     return 'только что';
  if (diff < 3600)   return `${Math.floor(diff/60)} мин. назад`;
  if (diff < 86400)  return `${Math.floor(diff/3600)} ч. назад`;
  if (diff < 604800) return `${Math.floor(diff/86400)} д. назад`;
  return new Date(dateStr).toLocaleDateString('ru', { day:'numeric', month:'short' });
}

function esc(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;')
    .replace(/'/g,'&#039;');
}

function getFirebaseError(code) {
  const map = {
    'auth/user-not-found':        'Пользователь не найден',
    'auth/wrong-password':        'Неверный пароль',
    'auth/email-already-in-use':  'Email уже используется',
    'auth/weak-password':         'Слабый пароль (минимум 6 символов)',
    'auth/invalid-email':         'Неверный формат email',
    'auth/network-request-failed':'Ошибка сети',
    'auth/too-many-requests':     'Слишком много попыток. Подождите.',
    'auth/invalid-credential':    'Неверные данные для входа'
  };
  return map[code] || 'Произошла ошибка (' + code + ')';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal:not(.hidden)').forEach(m => {
      m.classList.add('hidden');
      document.body.style.overflow = '';
    });
  }
});