// DeepSeek Archive Viewer - Interactive Client
(function () {
  let searchIndex = [];
  let statsData = null;
  let currentChat = null;
  let activeChatId = null;
  let currentFilter = 'all';
  let currentSearch = '';
  let searchScope = 'title'; // 'title', 'messages', 'all'
  let currentView = 'chats'; // 'chats' or 'dashboard'
  // Light theme as primary modern iOS default, with persistence
  let currentTheme = localStorage.getItem('theme_preset_v2') ? (localStorage.getItem('theme') || 'light') : 'light';

  // In-Chat Search state
  let inChatMatches = [];
  let currentMatchIndex = -1;

  // DOM Elements
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const chatListContainer = document.getElementById('chatList');
  const searchInput = document.getElementById('searchInput');
  const searchClear = document.getElementById('searchClear');
  const scopeButtons = document.querySelectorAll('.scope-btn');
  const filterPills = document.querySelectorAll('.pill-btn');
  const tabChats = document.getElementById('tabChats');
  const tabDashboard = document.getElementById('tabDashboard');
  const chatView = document.getElementById('chatView');
  const dashboardView = document.getElementById('dashboardView');
  const emptyState = document.getElementById('emptyState');
  const activeChatContainer = document.getElementById('activeChatContainer');

  // In-Chat Search Elements
  const inChatSearchBar = document.getElementById('inChatSearchBar');
  const inChatSearchInput = document.getElementById('inChatSearchInput');
  const inChatMatchCounter = document.getElementById('inChatMatchCounter');
  const btnToggleChatSearch = document.getElementById('btnToggleChatSearch');
  const btnMatchPrev = document.getElementById('btnMatchPrev');
  const btnMatchNext = document.getElementById('btnMatchNext');
  const btnCloseChatSearch = document.getElementById('btnCloseChatSearch');

  // Modals
  const llmModal = document.getElementById('llmModal');
  const btnCloseLlmModal = document.getElementById('closeLlmModal');
  const btnTriggerLlm = document.getElementById('btnTriggerLlm');
  const llmPromptPreview = document.getElementById('llmPromptPreview');
  const llmWordCount = document.getElementById('llmWordCount');
  const btnCopyLlmPrompt = document.getElementById('btnCopyLlmPrompt');
  const btnDownloadLlmPrompt = document.getElementById('btnDownloadLlmPrompt');

  // Checkboxes in LLM Modal
  const optPromptSystem = document.getElementById('optPromptSystem');
  const optIncludeThinking = document.getElementById('optIncludeThinking');
  const optIncludeFiles = document.getElementById('optIncludeFiles');
  const optMsgRange = document.getElementById('optMsgRange');

  // Lightbox
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');

  // Toast
  const toastNotice = document.getElementById('toastNotice');

  function showToast(message) {
    if (!toastNotice) return;
    toastNotice.querySelector('.toast-text').textContent = message;
    toastNotice.classList.add('show');
    setTimeout(() => {
      toastNotice.classList.remove('show');
    }, 2800);
  }

  function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // Theme Handling (Dynamic Light & Dark Modes)
  function setTheme(theme) {
    currentTheme = theme;
    body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    localStorage.setItem('theme_preset_v2', 'true');
    const themeIcon = themeToggle ? themeToggle.querySelector('.theme-icon') : null;
    if (themeIcon) {
      themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
    const hlStyle = document.getElementById('highlightThemeStyle');
    if (hlStyle) {
      hlStyle.setAttribute('href', theme === 'dark' ? 'assets/vendor/highlight-dark.min.css' : 'assets/vendor/highlight-light.min.css');
    }
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#000000' : '#f2f2f7');
    }
  }

  // Init Marked
  if (window.marked) {
    marked.setOptions({
      breaks: true,
      gfm: true
    });
  }

  // Auth Elements & Cryptographic Helpers
  const authScreen = document.getElementById('authScreen');
  const pinInput = document.getElementById('pinInput');
  const authForm = document.getElementById('authForm');
  const authError = document.getElementById('authError');
  const btnLockApp = document.getElementById('btnLockApp');

  const appContainer = document.getElementById('appContainer') || document.querySelector('.app-container');

  // Hard Reset Epoch: Resets user's phone to 7777 and default credentials on first load
  const AUTH_RESET_EPOCH = 'reset_2026_11_22_7777';
  if (localStorage.getItem('deepseek_reset_epoch') !== AUTH_RESET_EPOCH) {
    localStorage.removeItem('deepseek_pin_hash');
    localStorage.removeItem('deepseek_pin');
    localStorage.removeItem('deepseek_user_hash');
    localStorage.removeItem('deepseek_pass_hash');
    localStorage.removeItem('deepseek_lockout_until');
    localStorage.removeItem('deepseek_failed_attempts');
    sessionStorage.removeItem('deepseek_failed_attempts');
    sessionStorage.removeItem('deepseek_lockout');
    sessionStorage.removeItem('deepseek_auth');
    localStorage.setItem('deepseek_reset_epoch', AUTH_RESET_EPOCH);
  }

  // Salted SHA-256 Hashing for PIN & Master Credentials (never store plaintext)
  const SEC_SALT = 'deepseek_vault_secure_salt_2026_';
  async function computeHash(text) {
    if (window.crypto && window.crypto.subtle) {
      try {
        const encoder = new TextEncoder();
        const data = encoder.encode(SEC_SALT + text);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      } catch (e) {
        console.warn('crypto.subtle error:', e);
      }
    }
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = ((hash << 5) - hash) + text.charCodeAt(i);
      hash |= 0;
    }
    return 'fallback_' + hash;
  }

  async function verifyPin(entered) {
    const savedPinHash = localStorage.getItem('deepseek_pin_hash');
    if (savedPinHash) {
      const enteredHash = await computeHash(entered);
      return enteredHash === savedPinHash;
    }
    // Default PIN: 7777
    return entered === '7777';
  }

  async function verifyMasterCredentials(user, pass) {
    const savedUserHash = localStorage.getItem('deepseek_user_hash');
    const savedPassHash = localStorage.getItem('deepseek_pass_hash');

    if (savedUserHash && savedPassHash) {
      const uHash = await computeHash(user.trim().toLowerCase());
      const pHash = await computeHash(pass.trim());
      return uHash === savedUserHash && pHash === savedPassHash;
    }

    // Default master credentials accepted if none customized yet:
    // Username: "admin" or "ilililiya"
    // Password: "admin" or "7777"
    const u = user.trim().toLowerCase();
    const p = pass.trim();
    const validUsers = ['admin', 'ilililiya'];
    const validPass = ['admin', '7777'];
    return validUsers.includes(u) && validPass.includes(p);
  }

  // Persistent Lockout in localStorage (survives tab closing & reload)
  const LOCKOUT_KEY = 'deepseek_lockout_until';
  const ATTEMPTS_KEY = 'deepseek_failed_attempts';

  function getRemainingLockoutSeconds() {
    const lockoutUntil = parseInt(localStorage.getItem(LOCKOUT_KEY) || '0', 10);
    const now = Date.now();
    if (now < lockoutUntil) {
      return Math.ceil((lockoutUntil - now) / 1000);
    }
    return 0;
  }

  function registerFailedAttempt() {
    let attempts = parseInt(localStorage.getItem(ATTEMPTS_KEY) || '0', 10) + 1;
    localStorage.setItem(ATTEMPTS_KEY, attempts);

    if (attempts >= 10) {
      localStorage.setItem(LOCKOUT_KEY, Date.now() + 15 * 60 * 1000); // 15 mins
      return { locked: true, seconds: 15 * 60, attempts };
    } else if (attempts >= 8) {
      localStorage.setItem(LOCKOUT_KEY, Date.now() + 5 * 60 * 1000); // 5 mins
      return { locked: true, seconds: 5 * 60, attempts };
    } else if (attempts >= 5) {
      localStorage.setItem(LOCKOUT_KEY, Date.now() + 60 * 1000); // 60 secs
      return { locked: true, seconds: 60, attempts };
    }
    return { locked: false, remainingAttempts: 5 - attempts, attempts };
  }

  function clearFailedAttempts() {
    localStorage.removeItem(LOCKOUT_KEY);
    localStorage.removeItem(ATTEMPTS_KEY);
  }

  function lockApp(reason = '') {
    sessionStorage.removeItem('deepseek_auth');
    if (authScreen) authScreen.style.display = 'flex';
    if (appContainer) appContainer.style.display = 'none';

    const authPinView = document.getElementById('authPinView');
    const authLoginView = document.getElementById('authLoginView');
    if (authPinView) authPinView.style.display = 'block';
    if (authLoginView) authLoginView.style.display = 'none';

    if (pinInput) {
      pinInput.value = '';
      setTimeout(() => pinInput.focus(), 150);
    }
    if (reason && authError) {
      authError.textContent = reason;
      authError.style.display = 'block';
    }
  }

  // Load Initial Data
  async function init() {
    setTheme(currentTheme);
    setupEventListeners();
    setupSwipeBack();
    setupAuth();

    // If locked, wait for unlock
    if (sessionStorage.getItem('deepseek_auth') !== 'true') {
      if (authScreen) authScreen.style.display = 'flex';
      if (appContainer) appContainer.style.display = 'none';
      if (pinInput) setTimeout(() => pinInput.focus(), 150);
      return;
    } else {
      if (authScreen) authScreen.style.display = 'none';
      if (appContainer) appContainer.style.display = 'flex';
    }

    await loadAppData();
  }

  let recoveryBypassPin = false;

  function setupAuth() {
    const authPinView = document.getElementById('authPinView');
    const authLoginView = document.getElementById('authLoginView');
    const btnShowLoginView = document.getElementById('btnShowLoginView');
    const btnBackToPinView = document.getElementById('btnBackToPinView');
    const authLoginForm = document.getElementById('authLoginForm');
    const loginUserInput = document.getElementById('loginUserInput');
    const loginPassInput = document.getElementById('loginPassInput');
    const loginError = document.getElementById('loginError');

    // Switch between PIN view and Login view
    if (btnShowLoginView) {
      btnShowLoginView.addEventListener('click', () => {
        if (authPinView) authPinView.style.display = 'none';
        if (authLoginView) authLoginView.style.display = 'block';
        if (loginError) loginError.style.display = 'none';
        setTimeout(() => loginUserInput?.focus(), 150);
      });
    }

    if (btnBackToPinView) {
      btnBackToPinView.addEventListener('click', () => {
        if (authLoginView) authLoginView.style.display = 'none';
        if (authPinView) authPinView.style.display = 'block';
        if (authError) authError.style.display = 'none';
        setTimeout(() => pinInput?.focus(), 150);
      });
    }

    // Submit PIN form
    if (authForm && pinInput) {
      authForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Brute-force protection: check persistent lockout timer
        const remainingLockout = getRemainingLockoutSeconds();
        if (remainingLockout > 0) {
          if (authError) {
            authError.textContent = `Слишком много неверных попыток. Подождите ${remainingLockout} сек. или войдите по логину ниже.`;
            authError.style.display = 'block';
          }
          return;
        }

        const entered = pinInput.value.trim();
        if (!entered) return;

        const isValid = await verifyPin(entered);

        if (isValid) {
          sessionStorage.setItem('deepseek_auth', 'true');
          clearFailedAttempts();
          if (authScreen) authScreen.style.display = 'none';
          if (appContainer) appContainer.style.display = 'flex';
          if (authError) authError.style.display = 'none';
          showToast('🔓 Доступ открыт');
          loadAppData();
        } else {
          const res = registerFailedAttempt();

          if (res.locked) {
            if (authError) {
              const mins = Math.ceil(res.seconds / 60);
              authError.textContent = `Вход заблокирован на ${res.seconds < 60 ? res.seconds + ' сек.' : mins + ' мин.'}. Войдите по логину и паролю.`;
              authError.style.display = 'block';
            }
          } else {
            if (authError) {
              authError.textContent = `Неверный PIN-код (осталось попыток: ${res.remainingAttempts})`;
              authError.style.display = 'block';
            }
          }

          pinInput.classList.add('error');
          setTimeout(() => pinInput.classList.remove('error'), 600);
          pinInput.value = '';
          pinInput.focus();
        }
      });
    }

    // Submit Backup Login & Password form
    if (authLoginForm) {
      authLoginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const user = loginUserInput ? loginUserInput.value.trim() : '';
        const pass = loginPassInput ? loginPassInput.value.trim() : '';

        if (!user || !pass) {
          if (loginError) {
            loginError.textContent = 'Введите логин и пароль';
            loginError.style.display = 'block';
          }
          return;
        }

        const isValid = await verifyMasterCredentials(user, pass);
        if (isValid) {
          clearFailedAttempts();
          sessionStorage.setItem('deepseek_auth', 'true');
          recoveryBypassPin = true; // allow changing PIN without knowing old PIN!

          if (authScreen) authScreen.style.display = 'none';
          if (appContainer) appContainer.style.display = 'flex';
          if (loginError) loginError.style.display = 'none';

          showToast('🔓 Доступ подтвержден по логину! Задайте новый PIN.');
          loadAppData();

          // Immediately open change PIN modal
          setTimeout(() => {
            const changePinModal = document.getElementById('changePinModal');
            const secTabPin = document.getElementById('secTabPin');
            const newPinInput = document.getElementById('newPinInput');
            const curGroup = document.getElementById('currentPinGroup');
            if (secTabPin) secTabPin.click();
            if (curGroup) curGroup.style.display = 'none'; // no need for old PIN after master login!
            if (changePinModal) {
              changePinModal.classList.add('open');
              setTimeout(() => newPinInput?.focus(), 150);
            }
          }, 350);
        } else {
          if (loginError) {
            loginError.textContent = 'Неверный логин или пароль';
            loginError.style.display = 'block';
          }
          if (loginPassInput) {
            loginPassInput.classList.add('error');
            setTimeout(() => loginPassInput.classList.remove('error'), 600);
          }
        }
      });
    }

    if (btnLockApp) {
      btnLockApp.addEventListener('click', () => {
        lockApp();
        showToast('🔒 Архив заблокирован');
      });
    }

    // Auto-lock on inactivity (10 minutes)
    let lastUserActivity = Date.now();
    ['mousedown', 'touchstart', 'keydown', 'scroll'].forEach(evt => {
      window.addEventListener(evt, () => {
        lastUserActivity = Date.now();
      }, { passive: true });
    });

    setInterval(() => {
      if (sessionStorage.getItem('deepseek_auth') === 'true') {
        if (Date.now() - lastUserActivity > 10 * 60 * 1000) {
          lockApp('Сессия заблокирована из-за неактивности (10 мин)');
        }
      }
    }, 30000);

    // Auto-lock when leaving Safari for > 3 minutes
    let backgroundedAt = null;
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        backgroundedAt = Date.now();
      } else if (document.visibilityState === 'visible') {
        if (backgroundedAt && Date.now() - backgroundedAt > 3 * 60 * 1000) {
          if (sessionStorage.getItem('deepseek_auth') === 'true') {
            lockApp('Сессия заблокирована для защиты данных');
          }
        }
        backgroundedAt = null;
      }
    });
  }

  // Pinned Chats Helper Functions
  function getPinnedChatIds() {
    const saved = localStorage.getItem('deepseek_pinned_chats');
    if (saved !== null) {
      try {
        return new Set(JSON.parse(saved));
      } catch (e) {}
    }
    return new Set(searchIndex.filter(c => c.pinned).map(c => c.id));
  }

  function savePinnedChatIds(set) {
    localStorage.setItem('deepseek_pinned_chats', JSON.stringify([...set]));
  }

  function togglePinChat(chatId) {
    let pinnedIds = getPinnedChatIds();
    const isCurrentlyPinned = pinnedIds.has(chatId);

    if (isCurrentlyPinned) {
      pinnedIds.delete(chatId);
    } else {
      pinnedIds.add(chatId);
    }

    savePinnedChatIds(pinnedIds);

    // Update in-memory searchIndex
    searchIndex.forEach(c => {
      if (c.id === chatId) {
        c.pinned = !isCurrentlyPinned;
      }
    });

    updateActiveChatPinButton(chatId);
    renderSidebar();

    showToast(isCurrentlyPinned ? '📍 Чат откреплен' : '📌 Чат закреплен вверху списка');
  }

  function updateActiveChatPinButton(chatId) {
    const btnPin = document.getElementById('btnPinActiveChat');
    if (!btnPin) return;
    const isPinned = getPinnedChatIds().has(chatId);
    if (isPinned) {
      btnPin.classList.add('is-pinned');
      btnPin.innerHTML = '<span class="pin-icon">📌</span> <span class="btn-text-pin">В закрепе</span>';
      btnPin.title = 'Открепить этот диалог';
    } else {
      btnPin.classList.remove('is-pinned');
      btnPin.innerHTML = '<span class="pin-icon">📍</span> <span class="btn-text-pin">Закрепить</span>';
      btnPin.title = 'Закрепить этот диалог вверху';
    }
  }

  // iOS Native Swipe-to-Back Gesture
  function setupSwipeBack() {
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTime = 0;
    let isSwiping = false;

    const mainView = document.querySelector('.main-view');
    const sidebar = document.querySelector('.sidebar');
    if (!mainView || !sidebar) return;

    window.addEventListener('touchstart', (e) => {
      if (window.innerWidth > 768) return;
      if (!sidebar.classList.contains('mobile-hidden')) return;

      const touch = e.touches[0];
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
      touchStartTime = Date.now();
      isSwiping = false;

      // Detect edge swipe: started in the left 60px of the screen
      if (touchStartX <= 65) {
        isSwiping = true;
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isSwiping) return;
      const touch = e.touches[0];
      const deltaX = touch.clientX - touchStartX;
      const deltaY = Math.abs(touch.clientY - touchStartY);

      if (deltaY > deltaX && deltaX < 30) {
        isSwiping = false;
        mainView.style.transform = '';
        sidebar.style.transform = '';
        return;
      }

      if (deltaX > 0) {
        mainView.style.transition = 'none';
        mainView.style.transform = `translateX(${deltaX}px)`;
        sidebar.style.transition = 'none';
        sidebar.style.transform = `translateX(${-100 + (deltaX / window.innerWidth) * 100}%)`;
      }
    }, { passive: true });

    window.addEventListener('touchend', (e) => {
      if (!isSwiping) return;
      isSwiping = false;
      const touch = e.changedTouches[0];
      const deltaX = touch.clientX - touchStartX;
      const elapsed = Date.now() - touchStartTime;
      const velocity = deltaX / Math.max(elapsed, 1);

      mainView.style.transition = 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)';
      sidebar.style.transition = 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)';

      if (deltaX > 80 || (deltaX > 35 && velocity > 0.35)) {
        mainView.style.transform = 'translateX(100%)';
        sidebar.style.transform = 'translateX(0)';
        setTimeout(() => {
          sidebar.classList.remove('mobile-hidden');
          mainView.style.transform = '';
          sidebar.style.transform = '';
        }, 220);
      } else {
        mainView.style.transform = '';
        sidebar.style.transform = '';
      }
    }, { passive: true });
  }

  let isFullIndexLoading = false;
  let fullIndexLoaded = false;

  async function loadFullIndexInBackground() {
    if (fullIndexLoaded || isFullIndexLoading) return;
    isFullIndexLoading = true;
    try {
      const fullRes = await fetch('search_index.json').then(r => r.json());
      const map = new Map(fullRes.map(c => [c.id, c.search_messages || '']));
      searchIndex.forEach(c => {
        if (map.has(c.id)) {
          c.search_messages = map.get(c.id);
        }
      });
      fullIndexLoaded = true;
      console.log('Полнотекстовый поисковый индекс успешно загружен в фоне.');
      if (currentSearch && (searchScope === 'messages' || searchScope === 'all')) {
        renderSidebar();
      }
    } catch (e) {
      console.warn('Не удалось загрузить полный индекс поиска:', e);
    } finally {
      isFullIndexLoading = false;
    }
  }

  async function loadAppData() {
    if (searchIndex.length > 0) return; // already loaded
    try {
      // 1. Загружаем легкий каталог (всего ~100 КБ) и статистику для мгновенного отображения интерфейса
      const [catRes, statsRes] = await Promise.all([
        fetch('catalog.json').then(r => r.json()).catch(() => fetch('search_index.json').then(r => r.json())),
        fetch('stats.json').then(r => r.json()).catch(() => null)
      ]);
      searchIndex = catRes;
      statsData = statsRes;

      // Применяем сохраненные закрепленные диалоги
      const pinnedIds = getPinnedChatIds();
      if (pinnedIds.size > 0) {
        searchIndex.forEach(c => {
          c.pinned = pinnedIds.has(c.id);
        });
      }

      renderSidebar();
      renderDashboard();

      // Check URL hash for direct chat link
      const hash = window.location.hash;
      if (hash && hash.startsWith('#chat=')) {
        const id = hash.replace('#chat=', '');
        selectChat(id);
      } else if (searchIndex.length > 0) {
        const firstPinned = searchIndex.find(c => c.pinned);
        // На смартфонах оставляем список чатов открытым, чтобы пользователь сначала видел список!
        if (window.innerWidth > 768) {
          selectChat(firstPinned ? firstPinned.id : searchIndex[0].id);
        }
      }

      // 2. Фоново (без блокировки интерфейса) подгружаем базу сообщений для глубокого поиска
      setTimeout(loadFullIndexInBackground, 200);
    } catch (err) {
      console.error('Ошибка загрузки данных архива:', err);
      if (emptyState) {
        emptyState.innerHTML = `
          <div class="empty-icon">⚠️</div>
          <h2>Не удалось загрузить данные</h2>
          <p>Если вы открыли index.html напрямую через файл (file:///), браузер может блокировать запросы.<br><br>
          <b>Запустите сервер:</b> дважды кликните по <code>Запустить_просмотрщик.command</code> или выполните <code>python3 serve.py</code>.</p>
        `;
      }
    }
  }

  // Event Listeners
  function setupEventListeners() {
    themeToggle.addEventListener('click', () => {
      setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });

    tabChats.addEventListener('click', () => switchView('chats'));
    tabDashboard.addEventListener('click', () => {
      switchView('dashboard');
      if (window.innerWidth <= 768) {
        document.querySelector('.sidebar')?.classList.add('mobile-hidden');
      }
    });

    // Global Search Input
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value.trim().toLowerCase();
      searchClear.style.display = currentSearch ? 'block' : 'none';
      renderSidebar();
    });

    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      currentSearch = '';
      searchClear.style.display = 'none';
      renderSidebar();
      searchInput.focus();
    });

    // Search Scope Buttons (title / messages / all)
    scopeButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        scopeButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        searchScope = btn.getAttribute('data-scope');
        renderSidebar();
      });
    });

    // Filter Pills
    filterPills.forEach(pill => {
      pill.addEventListener('click', () => {
        filterPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        currentFilter = pill.getAttribute('data-filter');
        renderSidebar();
      });
    });

    // In-Chat Search Listeners
    if (btnToggleChatSearch) {
      btnToggleChatSearch.addEventListener('click', toggleInChatSearch);
    }
    if (btnCloseChatSearch) {
      btnCloseChatSearch.addEventListener('click', closeInChatSearch);
    }
    if (inChatSearchInput) {
      inChatSearchInput.addEventListener('input', (e) => {
        performInChatSearch(e.target.value.trim());
      });
      inChatSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          if (e.shiftKey) {
            navigateInChatMatch(-1);
          } else {
            navigateInChatMatch(1);
          }
        } else if (e.key === 'Escape') {
          closeInChatSearch();
        }
      });
    }
    if (btnMatchPrev) {
      btnMatchPrev.addEventListener('click', () => navigateInChatMatch(-1));
    }
    if (btnMatchNext) {
      btnMatchNext.addEventListener('click', () => navigateInChatMatch(1));
    }

    // LLM Modal Triggers
    if (btnTriggerLlm) {
      btnTriggerLlm.addEventListener('click', openLlmModal);
    }
    if (btnCloseLlmModal) {
      btnCloseLlmModal.addEventListener('click', closeLlmModal);
    }
    if (llmModal) {
      llmModal.addEventListener('click', (e) => {
        if (e.target === llmModal) closeLlmModal();
      });
    }

    [optPromptSystem, optIncludeThinking, optIncludeFiles, optMsgRange].forEach(el => {
      if (el) el.addEventListener('change', updateLlmPrompt);
    });

    if (btnCopyLlmPrompt) {
      btnCopyLlmPrompt.addEventListener('click', () => {
        if (!llmPromptPreview) return;
        navigator.clipboard.writeText(llmPromptPreview.value).then(() => {
          showToast('✅ Скопировано в буфер обмена!');
        });
      });
    }

    const btnPinActiveChat = document.getElementById('btnPinActiveChat');
    if (btnPinActiveChat) {
      btnPinActiveChat.addEventListener('click', () => {
        if (activeChatId) {
          togglePinChat(activeChatId);
        }
      });
    }

    if (btnDownloadLlmPrompt) {
      btnDownloadLlmPrompt.addEventListener('click', () => {
        if (!currentChat) return;
        const text = llmPromptPreview.value;
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `контекст_${currentChat.title || 'chat'}.txt`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('💾 Файл контекста скачан');
      });
    }

    // Print Button
    const btnPrintChat = document.getElementById('btnPrintChat');
    if (btnPrintChat) {
      btnPrintChat.addEventListener('click', () => window.print());
    }

    // Download MD
    const btnDownloadMd = document.getElementById('btnDownloadMd');
    if (btnDownloadMd) {
      btnDownloadMd.addEventListener('click', () => {
        if (!activeChatId) return;
        const chatItem = searchIndex.find(c => c.id === activeChatId);
        if (chatItem && chatItem.md_path) {
          const a = document.createElement('a');
          a.href = `markdown_vault/${chatItem.md_path}`;
          a.download = `${chatItem.title}.md`;
          a.click();
        }
      });
    }

    // Mobile Back Button
    const btnMobileBack = document.getElementById('btnMobileBack');
    if (btnMobileBack) {
      btnMobileBack.addEventListener('click', () => {
        document.querySelector('.sidebar')?.classList.remove('mobile-hidden');
      });
    }

    const btnMobileBackDash = document.getElementById('btnMobileBackDash');
    if (btnMobileBackDash) {
      btnMobileBackDash.addEventListener('click', () => {
        document.querySelector('.sidebar')?.classList.remove('mobile-hidden');
      });
    }

    // Phone Access Modal
    const btnPhoneModal = document.getElementById('btnPhoneModal');
    const phoneModal = document.getElementById('phoneModal');
    const closePhoneModal = document.getElementById('closePhoneModal');
    const btnDonePhoneModal = document.getElementById('btnDonePhoneModal');
    const phoneUrlInput = document.getElementById('phoneUrlInput');
    const btnCopyPhoneUrl = document.getElementById('btnCopyPhoneUrl');

    if (btnPhoneModal && phoneModal) {
      btnPhoneModal.addEventListener('click', async () => {
        let url = `http://${window.location.hostname}:${window.location.port || '8000'}`;
        try {
          const res = await fetch('/api/info');
          if (res.ok) {
            const data = await res.json();
            if (data.ip) {
              url = `http://${data.ip}:${data.port || '8000'}`;
            }
          }
        } catch (e) {}
        if (phoneUrlInput) {
          phoneUrlInput.value = url;
        }
        phoneModal.classList.add('open');
      });

      const closePhone = () => phoneModal.classList.remove('open');
      if (closePhoneModal) closePhoneModal.addEventListener('click', closePhone);
      if (btnDonePhoneModal) btnDonePhoneModal.addEventListener('click', closePhone);
      phoneModal.addEventListener('click', (e) => {
        if (e.target === phoneModal) closePhone();
      });

      if (btnCopyPhoneUrl && phoneUrlInput) {
        btnCopyPhoneUrl.addEventListener('click', () => {
          navigator.clipboard.writeText(phoneUrlInput.value).then(() => {
            showToast('✅ Адрес скопирован!');
          });
        });
      }
    }

    // Security Settings Modal (PIN + Master Credentials)
    const btnOpenPinModal = document.getElementById('btnOpenPinModal');
    const changePinModal = document.getElementById('changePinModal');
    const closePinModal = document.getElementById('closePinModal');

    const secTabPin = document.getElementById('secTabPin');
    const secTabCreds = document.getElementById('secTabCreds');
    const changePinForm = document.getElementById('changePinForm');
    const changeCredsForm = document.getElementById('changeCredsForm');

    const currentPinGroup = document.getElementById('currentPinGroup');
    const currentPinInput = document.getElementById('currentPinInput');
    const newPinInput = document.getElementById('newPinInput');
    const confirmPinInput = document.getElementById('confirmPinInput');
    const changePinError = document.getElementById('changePinError');

    const newMasterUserInput = document.getElementById('newMasterUserInput');
    const newMasterPassInput = document.getElementById('newMasterPassInput');
    const confirmMasterPassInput = document.getElementById('confirmMasterPassInput');
    const changeCredsError = document.getElementById('changeCredsError');

    // Security Tabs switching
    if (secTabPin && secTabCreds && changePinForm && changeCredsForm) {
      secTabPin.addEventListener('click', () => {
        secTabPin.classList.add('active');
        secTabCreds.classList.remove('active');
        changePinForm.style.display = 'flex';
        changeCredsForm.style.display = 'none';
        if (changePinError) changePinError.style.display = 'none';
      });

      secTabCreds.addEventListener('click', () => {
        secTabCreds.classList.add('active');
        secTabPin.classList.remove('active');
        changeCredsForm.style.display = 'flex';
        changePinForm.style.display = 'none';
        if (changeCredsError) changeCredsError.style.display = 'none';
      });
    }

    const closePin = () => {
      if (changePinModal) changePinModal.classList.remove('open');
      recoveryBypassPin = false;
      if (currentPinGroup) currentPinGroup.style.display = 'block';
    };

    if (btnOpenPinModal && changePinModal) {
      btnOpenPinModal.addEventListener('click', () => {
        changePinModal.classList.add('open');
        recoveryBypassPin = false;
        if (currentPinGroup) currentPinGroup.style.display = 'block';
        if (secTabPin) secTabPin.click();
        if (currentPinInput) currentPinInput.value = '';
        if (newPinInput) newPinInput.value = '';
        if (confirmPinInput) confirmPinInput.value = '';
        if (changePinError) changePinError.style.display = 'none';
        setTimeout(() => currentPinInput?.focus(), 150);
      });
    }

    if (closePinModal) closePinModal.addEventListener('click', closePin);
    if (changePinModal) {
      changePinModal.addEventListener('click', (e) => {
        if (e.target === changePinModal) closePin();
      });
    }

    // Submit PIN change
    if (changePinForm) {
      changePinForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const enteredCur = currentPinInput ? currentPinInput.value.trim() : '';
        const enteredNew = newPinInput ? newPinInput.value.trim() : '';
        const enteredConf = confirmPinInput ? confirmPinInput.value.trim() : '';

        // If not bypassing via master recovery login, require valid current PIN
        if (!recoveryBypassPin) {
          const isCurValid = await verifyPin(enteredCur);
          if (!isCurValid) {
            if (changePinError) {
              changePinError.textContent = 'Неверный текущий PIN-код';
              changePinError.style.display = 'block';
            }
            currentPinInput?.focus();
            return;
          }
        }

        if (enteredNew.length < 4 || enteredNew.length > 12 || !/^\d+$/.test(enteredNew)) {
          if (changePinError) {
            changePinError.textContent = 'Новый PIN должен состоять только из цифр (от 4 до 8 цифр, рекомендуется 6)';
            changePinError.style.display = 'block';
          }
          newPinInput?.focus();
          return;
        }

        if (enteredNew !== enteredConf) {
          if (changePinError) {
            changePinError.textContent = 'Введенные новые PIN-коды не совпадают';
            changePinError.style.display = 'block';
          }
          confirmPinInput?.focus();
          return;
        }

        const newHash = await computeHash(enteredNew);
        localStorage.setItem('deepseek_pin_hash', newHash);
        localStorage.removeItem('deepseek_pin'); // clean up plaintext
        closePin();
        showToast(`✅ Новый PIN-код (${enteredNew.length} цифр) надежно сохранен!`);
      });
    }

    // Submit Master Credentials change
    if (changeCredsForm) {
      changeCredsForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const user = newMasterUserInput ? newMasterUserInput.value.trim() : '';
        const pass = newMasterPassInput ? newMasterPassInput.value.trim() : '';
        const conf = confirmMasterPassInput ? confirmMasterPassInput.value.trim() : '';

        if (user.length < 3) {
          if (changeCredsError) {
            changeCredsError.textContent = 'Логин должен содержать не менее 3 символов';
            changeCredsError.style.display = 'block';
          }
          newMasterUserInput?.focus();
          return;
        }

        if (pass.length < 4) {
          if (changeCredsError) {
            changeCredsError.textContent = 'Пароль должен содержать не менее 4 символов';
            changeCredsError.style.display = 'block';
          }
          newMasterPassInput?.focus();
          return;
        }

        if (pass !== conf) {
          if (changeCredsError) {
            changeCredsError.textContent = 'Введенные пароли не совпадают';
            changeCredsError.style.display = 'block';
          }
          confirmMasterPassInput?.focus();
          return;
        }

        const uHash = await computeHash(user.toLowerCase());
        const pHash = await computeHash(pass);
        localStorage.setItem('deepseek_user_hash', uHash);
        localStorage.setItem('deepseek_pass_hash', pHash);

        closePin();
        showToast('✅ Резервный логин и пароль успешно сохранены!');
      });
    }

    // Lightbox close
    if (lightboxModal) {
      lightboxModal.addEventListener('click', () => {
        lightboxModal.classList.remove('open');
      });
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      // Cmd/Ctrl + F when chat view is active -> in-chat search
      if ((e.metaKey || e.ctrlKey) && e.key === 'f') {
        if (currentView === 'chats' && activeChatId) {
          e.preventDefault();
          openInChatSearch();
        }
      }
      // Cmd/Ctrl + K -> global search
      else if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      } else if (e.key === 'Escape') {
        if (changePinModal && changePinModal.classList.contains('open')) {
          changePinModal.classList.remove('open');
        } else if (lightboxModal && lightboxModal.classList.contains('open')) {
          lightboxModal.classList.remove('open');
        } else if (llmModal && llmModal.classList.contains('open')) {
          closeLlmModal();
        } else if (inChatSearchBar && inChatSearchBar.style.display !== 'none') {
          closeInChatSearch();
        } else if (currentSearch) {
          searchInput.value = '';
          currentSearch = '';
          searchClear.style.display = 'none';
          renderSidebar();
        }
      }
    });

    // Telegram-Style Floating Scroll-to-Bottom Button
    const btnScrollBottom = document.getElementById('btnScrollBottom');
    const chatStreamEl = document.getElementById('chatStream');

    if (chatStreamEl && btnScrollBottom) {
      chatStreamEl.addEventListener('scroll', () => {
        const scrollBottom = chatStreamEl.scrollHeight - chatStreamEl.scrollTop - chatStreamEl.clientHeight;
        if (scrollBottom > 240) {
          btnScrollBottom.classList.add('visible');
        } else {
          btnScrollBottom.classList.remove('visible');
        }
      }, { passive: true });

      btnScrollBottom.addEventListener('click', () => {
        if (typeof renderMoreActiveChatMessages === 'function' && currentChat && currentChat.messages) {
          renderMoreActiveChatMessages(currentChat.messages.length);
        }
        const currentScrollBottom = chatStreamEl.scrollHeight - chatStreamEl.scrollTop - chatStreamEl.clientHeight;
        if (currentScrollBottom > 3500) {
          chatStreamEl.scrollTop = chatStreamEl.scrollHeight - 1200;
        }
        requestAnimationFrame(() => {
          chatStreamEl.scrollTo({ top: chatStreamEl.scrollHeight, behavior: 'smooth' });
        });
        btnScrollBottom.classList.remove('visible');
      });
    }
  }

  function switchView(view) {
    currentView = view;
    if (view === 'chats') {
      tabChats.classList.add('active');
      tabDashboard.classList.remove('active');
      chatView.style.display = 'flex';
      dashboardView.style.display = 'none';
    } else {
      tabChats.classList.remove('active');
      tabDashboard.classList.add('active');
      chatView.style.display = 'none';
      dashboardView.style.display = 'block';
    }
  }

  // Sidebar Filtering & Rendering
  function renderSidebar() {
    let filtered = searchIndex;

    // Filter by quick pill
    if (currentFilter === 'pinned') {
      filtered = filtered.filter(c => c.pinned);
    } else if (currentFilter === 'cat-school') {
      filtered = filtered.filter(c => (c.category || '').includes('Школа'));
    } else if (currentFilter === 'cat-bots') {
      filtered = filtered.filter(c => (c.category || '').includes('Боты'));
    } else if (currentFilter === 'cat-tech') {
      filtered = filtered.filter(c => (c.category || '').includes('Техника'));
    } else if (currentFilter === 'cat-style') {
      filtered = filtered.filter(c => (c.category || '').includes('Стиль'));
    } else if (currentFilter === 'cat-law') {
      filtered = filtered.filter(c => (c.category || '').includes('Законы'));
    } else if (currentFilter === 'files') {
      filtered = filtered.filter(c => c.has_files);
    } else if (currentFilter === 'thinking') {
      filtered = filtered.filter(c => c.has_thinking);
    } else if (currentFilter === 'search') {
      filtered = filtered.filter(c => c.has_search);
    }

    // Filter by search query based on searchScope
    if (currentSearch) {
      const q = currentSearch;
      filtered = filtered.filter(c => {
        const titleMatch = (c.search_title || c.title.toLowerCase()).includes(q);
        const msgMatch = (c.search_messages || '').includes(q);

        if (searchScope === 'title') {
          return titleMatch;
        } else if (searchScope === 'messages') {
          return msgMatch; // Strictly user prompts & assistant responses, NO thinking!
        } else {
          return titleMatch || msgMatch;
        }
      });
    }

    chatListContainer.innerHTML = '';

    if (filtered.length === 0) {
      chatListContainer.innerHTML = `
        <div style="padding: 24px 16px; text-align: center; color: var(--text-muted); font-size: 13px;">
          Ничего не найдено в ${searchScope === 'title' ? 'названиях' : (searchScope === 'messages' ? 'сообщениях' : 'архиве')}
        </div>
      `;
      return;
    }

    // Flat list when search is active
    if (currentSearch) {
      const countEl = document.createElement('div');
      countEl.style.cssText = 'padding: 4px 10px 8px; font-size: 11px; color: var(--text-muted);';
      const scopeLabel = searchScope === 'title' ? 'в названиях' : (searchScope === 'messages' ? 'в сообщениях' : 'везде');
      countEl.textContent = `Найдено (${scopeLabel}): ${filtered.length}`;
      chatListContainer.appendChild(countEl);

      filtered.forEach(chat => {
        chatListContainer.appendChild(createChatItemEl(chat, true));
      });
      return;
    }

    // 1. Render Pinned Chats at the very top (if any)
    const pinnedChats = filtered.filter(c => c.pinned);
    const regularChats = filtered.filter(c => !c.pinned);

    if (pinnedChats.length > 0) {
      const pinnedGroupEl = document.createElement('div');
      pinnedGroupEl.className = 'month-group pinned-section';

      const pinnedTitleEl = document.createElement('div');
      pinnedTitleEl.className = 'pinned-group-header';
      pinnedTitleEl.innerHTML = `
        <span>📌 Закрепленные диалоги</span>
        <span style="font-size: 10px; opacity: 0.85; background: rgba(245, 158, 11, 0.25); color: #f59e0b; padding: 2px 7px; border-radius: 10px; font-weight: 700;">${pinnedChats.length}</span>
      `;

      const pinnedItemsContainer = document.createElement('div');
      pinnedItemsContainer.className = 'month-group-items';

      pinnedChats.forEach(chat => {
        pinnedItemsContainer.appendChild(createChatItemEl(chat, false));
      });

      pinnedGroupEl.appendChild(pinnedTitleEl);
      pinnedGroupEl.appendChild(pinnedItemsContainer);
      chatListContainer.appendChild(pinnedGroupEl);
    }

    if (pinnedChats.length > 0 && regularChats.length > 0) {
      const allHeaderEl = document.createElement('div');
      allHeaderEl.style.cssText = 'padding: 12px 14px 4px 14px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.6px; color: var(--text-muted);';
      allHeaderEl.textContent = '💬 Все диалоги';
      chatListContainer.appendChild(allHeaderEl);
    }

    // 2. Group Regular Chats by Year / Month
    const groups = {};
    regularChats.forEach(chat => {
      const key = `${chat.year} — ${chat.month_name.replace(/^\d+-/, '')}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(chat);
    });

    for (const [groupName, chats] of Object.entries(groups)) {
      const groupEl = document.createElement('div');
      groupEl.className = 'month-group';

      const titleEl = document.createElement('div');
      titleEl.className = 'month-group-title';
      titleEl.innerHTML = `<span>${groupName}</span> <span style="font-size: 10px; opacity: 0.8;">${chats.length}</span>`;

      const itemsContainer = document.createElement('div');
      itemsContainer.className = 'month-group-items';

      chats.forEach(chat => {
        itemsContainer.appendChild(createChatItemEl(chat, false));
      });

      titleEl.addEventListener('click', () => {
        const isHidden = itemsContainer.style.display === 'none';
        itemsContainer.style.display = isHidden ? 'block' : 'none';
      });

      groupEl.appendChild(titleEl);
      groupEl.appendChild(itemsContainer);
      chatListContainer.appendChild(groupEl);
    }
  }

  function createChatItemEl(chat, isSearchMode = false) {
    const el = document.createElement('div');
    el.className = `chat-item ${chat.id === activeChatId ? 'active' : ''} ${chat.pinned ? 'is-pinned' : ''}`;
    el.setAttribute('data-id', chat.id);

    const pinBadge = chat.pinned ? '<span class="badge badge-pin">📌 Закреплен</span>' : '';
    const fileBadge = chat.has_files ? '<span class="badge badge-file">📎 Файлы</span>' : '';
    const thinkBadge = chat.thinking_secs ? `<span class="badge">💭 ${chat.thinking_secs}с</span>` : '';
    const catBadge = chat.category ? `<span class="badge" style="opacity: 0.85;">${escapeHtml(chat.category)}</span>` : '';

    // Generate matched text snippet if searching in messages
    let matchSnippetHtml = '';
    if (isSearchMode && currentSearch && (searchScope === 'messages' || searchScope === 'all')) {
      const msgText = chat.search_messages || '';
      const matchIdx = msgText.indexOf(currentSearch);
      if (matchIdx !== -1) {
        const start = Math.max(0, matchIdx - 30);
        const end = Math.min(msgText.length, matchIdx + currentSearch.length + 45);
        const rawSnippet = (start > 0 ? '...' : '') + msgText.substring(start, end) + (end < msgText.length ? '...' : '');
        const highlighted = escapeHtml(rawSnippet).replace(
          new RegExp(`(${escapeRegExp(escapeHtml(currentSearch))})`, 'gi'),
          '<mark class="search-highlight">$1</mark>'
        );
        matchSnippetHtml = `<div class="chat-item-snippet">${highlighted}</div>`;
      }
    }

    el.innerHTML = `
      <div class="chat-item-header">
        <div class="chat-item-title">${escapeHtml(chat.title)}</div>
        <div style="display: flex; align-items: center; gap: 4px; flex-shrink: 0;">
          <button type="button" class="chat-item-pin-btn ${chat.pinned ? 'is-pinned' : ''}" data-pin-id="${chat.id}" title="${chat.pinned ? 'Открепить диалог' : 'Закрепить диалог вверху'}">${chat.pinned ? '📌' : '📍'}</button>
          <div class="chat-item-date">${chat.date.slice(5)}</div>
        </div>
      </div>
      <div class="chat-item-preview">${escapeHtml(chat.preview)}</div>
      ${matchSnippetHtml}
      <div class="chat-item-badges">
        ${pinBadge}
        ${catBadge}
        ${fileBadge}
        ${thinkBadge}
        <span class="badge">${chat.msgs} сообщ.</span>
      </div>
    `;

    const pinBtn = el.querySelector('.chat-item-pin-btn');
    if (pinBtn) {
      pinBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePinChat(chat.id);
      });
    }

    el.addEventListener('click', () => {
      // Pass the search query to auto-scroll and highlight matching message!
      selectChat(chat.id, currentSearch);
    });

    return el;
  }

  // Select and Render a Single Chat
  async function selectChat(id, highlightTerm = null) {
    activeChatId = id;
    window.location.hash = `#chat=${id}`;
    switchView('chats');
    updateActiveChatPinButton(id);

    // On mobile screens, hide sidebar to show the chat
    if (window.innerWidth <= 768) {
      document.querySelector('.sidebar')?.classList.add('mobile-hidden');
    }

    // Update active class in sidebar
    document.querySelectorAll('.chat-item').forEach(el => {
      if (el.getAttribute('data-id') === id) {
        el.classList.add('active');
        el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } else {
        el.classList.remove('active');
      }
    });

    if (emptyState) emptyState.style.display = 'none';
    if (activeChatContainer) activeChatContainer.style.display = 'flex';

    try {
      const res = await fetch(`chat_sessions/${id}.json`);
      if (!res.ok) throw new Error('Чат не найден');
      const chatData = await res.json();
      currentChat = chatData;
      renderActiveChat(chatData, highlightTerm);
    } catch (err) {
      console.error('Ошибка загрузки сессии чата:', err);
      showToast('Ошибка загрузки содержимого чата');
    }
  }

  // Progressive Message Rendering (Prevents iOS WebKit memory & crash issues on large chats)
  const CHAT_PAGE_SIZE = 25;
  let activeChatObserver = null;
  let renderMoreActiveChatMessages = null;

  function renderActiveChat(chat, highlightTerm = null) {
    const titleEl = document.getElementById('chatTitle');
    const metaEl = document.getElementById('chatMeta');
    const streamEl = document.getElementById('chatStream');
    const btnScrollBottom = document.getElementById('btnScrollBottom');

    if (btnScrollBottom) {
      btnScrollBottom.classList.remove('visible');
    }

    if (activeChatObserver) {
      activeChatObserver.disconnect();
      activeChatObserver = null;
    }

    const chatIndexItem = searchIndex.find(c => c.id === chat.id) || {};
    const isPinned = chat.pinned || chatIndexItem.pinned;
    const pinIcon = isPinned ? '📌 ' : '';

    titleEl.innerHTML = `${pinIcon}${escapeHtml(chat.title || 'Без названия')}`;

    const dateFormatted = chatIndexItem.date_formatted || chat.inserted_at?.slice(0, 10) || '';
    const msgsCount = chat.messages ? chat.messages.length : 0;
    const tokens = chat.messages ? Math.max(...chat.messages.map(m => m.accumulated_token_usage || 0), 0) : 0;
    const categoryTag = chatIndexItem.category ? `<span>📂 ${escapeHtml(chatIndexItem.category)}</span>` : '';

    metaEl.innerHTML = `
      ${categoryTag}
      <span>📅 ${dateFormatted}</span>
      <span>💬 ${msgsCount} сообщений</span>
      ${tokens > 0 ? `<span>🔢 ${tokens.toLocaleString()} токенов</span>` : ''}
    `;

    streamEl.innerHTML = '';

    if (!chat.messages || chat.messages.length === 0) {
      streamEl.innerHTML = '<div style="color: var(--text-muted); padding: 40px; text-align: center;">В этом диалоге нет сообщений</div>';
      return;
    }

    const allMessages = chat.messages;
    let nextMsgIndex = 0;

    // If highlightTerm is provided, locate message index to ensure it is in the initial render batch
    let targetIndex = -1;
    if (highlightTerm) {
      const q = highlightTerm.toLowerCase();
      targetIndex = allMessages.findIndex(m => {
        const text = (m.fragments || []).filter(f => f.type === 'REQUEST' || f.type === 'RESPONSE' || f.type === 'TEMPLATE_RESPONSE')
          .map(f => f.content || '').join(' ').toLowerCase();
        return text.includes(q);
      });
    }

    const initialBatchCount = targetIndex !== -1 ? Math.min(allMessages.length, targetIndex + 10) : Math.min(allMessages.length, CHAT_PAGE_SIZE);

    const sentinel = document.createElement('div');
    sentinel.className = 'chat-load-more-sentinel';

    function renderMoreMessages(count = CHAT_PAGE_SIZE) {
      if (nextMsgIndex >= allMessages.length) {
        if (sentinel.parentElement) sentinel.remove();
        return;
      }

      const fragment = document.createDocumentFragment();
      const end = Math.min(allMessages.length, nextMsgIndex + count);

      for (let i = nextMsgIndex; i < end; i++) {
        const msgRow = createMessageRowEl(allMessages[i]);
        fragment.appendChild(msgRow);
      }
      nextMsgIndex = end;

      if (sentinel.parentElement) {
        streamEl.insertBefore(fragment, sentinel);
      } else {
        streamEl.appendChild(fragment);
      }

      updateSentinelUI();
    }
    renderMoreActiveChatMessages = renderMoreMessages;

    function updateSentinelUI() {
      if (nextMsgIndex < allMessages.length) {
        const remaining = allMessages.length - nextMsgIndex;
        sentinel.innerHTML = `
          <div class="sentinel-loader">
            <span class="sentinel-text">Показано ${nextMsgIndex} из ${allMessages.length} сообщений</span>
            <button type="button" class="btn-load-more-chats">Загрузить ещё (+${Math.min(remaining, CHAT_PAGE_SIZE)})</button>
            <button type="button" class="btn-load-all-chats">Показать все (${remaining})</button>
          </div>
        `;

        const btnMore = sentinel.querySelector('.btn-load-more-chats');
        if (btnMore) {
          btnMore.addEventListener('click', (e) => {
            e.stopPropagation();
            renderMoreMessages(CHAT_PAGE_SIZE);
          });
        }
        const btnAll = sentinel.querySelector('.btn-load-all-chats');
        if (btnAll) {
          btnAll.addEventListener('click', (e) => {
            e.stopPropagation();
            renderMoreMessages(allMessages.length - nextMsgIndex);
          });
        }

        if (!sentinel.parentElement) {
          streamEl.appendChild(sentinel);
        }
      } else {
        if (sentinel.parentElement) sentinel.remove();
      }
    }

    // Render initial batch
    renderMoreMessages(initialBatchCount);

    // Setup IntersectionObserver for auto-loading next batch on scroll
    if (window.IntersectionObserver && nextMsgIndex < allMessages.length) {
      activeChatObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && nextMsgIndex < allMessages.length) {
            renderMoreMessages(CHAT_PAGE_SIZE);
          }
        });
      }, { root: streamEl, rootMargin: '300px' });
      activeChatObserver.observe(sentinel);
    }

    if (highlightTerm) {
      setTimeout(() => {
        applySearchHighlightAndScroll(highlightTerm);
      }, 60);
    } else {
      streamEl.scrollTop = 0;
    }
  }

  function createMessageRowEl(msg) {
    const role = msg.role || 'USER';
    const isUser = role === 'USER';
    const row = document.createElement('div');
    row.className = `message-row ${isUser ? 'message-user' : 'message-asst'}`;
    row.setAttribute('data-msg-id', msg.id);

    const timeFormatted = msg.inserted_at ? new Date(msg.inserted_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';

    // Meta Header with Distinct Roles
    const metaRow = document.createElement('div');
    metaRow.className = 'message-meta';
    metaRow.innerHTML = `
      <div class="avatar ${isUser ? 'avatar-user' : 'avatar-asst'}">${isUser ? '👤' : '🤖'}</div>
      <span class="sender-name">${isUser ? 'Вы' : 'DeepSeek'}</span>
      <span style="font-size: 11px;">${timeFormatted}</span>
    `;
    row.appendChild(metaRow);

    const bubble = document.createElement('div');
    bubble.className = 'message-bubble markdown-body';

    // Parse fragments
    const frags = msg.fragments || [];
    let textContent = '';
    const filesList = [];
    let thinkingContent = '';
    let thinkingSecs = 0;
    const searches = [];
    const openedPages = [];

    frags.forEach(fr => {
      const t = fr.type;
      if (t === 'REQUEST' || t === 'RESPONSE' || t === 'TEMPLATE_RESPONSE') {
        textContent += (fr.content || '');
      } else if (t === 'THINK') {
        thinkingContent = fr.content || '';
        thinkingSecs = fr.elapsed_secs || 0;
      } else if (t === 'FILE') {
        (fr.files || []).forEach(f => filesList.push(f));
      } else if (t === 'TOOL_SEARCH') {
        searches.push(fr);
      } else if (t === 'TOOL_OPEN') {
        openedPages.push(fr);
      }
    });

    // 1. Files / Images
    if (filesList.length > 0) {
      const filesWrapper = document.createElement('div');
      filesWrapper.className = 'attached-files';
      filesList.forEach(file => {
        const expPath = file.export_path;
        if (expPath && file.is_image) {
          const img = document.createElement('img');
          img.className = 'image-preview-thumb';
          img.src = expPath;
          img.alt = file.file_name || 'Изображение';
          img.loading = 'lazy';
          img.addEventListener('click', () => {
            if (lightboxImg && lightboxModal) {
              lightboxImg.src = expPath;
              lightboxModal.classList.add('open');
            }
          });
          filesWrapper.appendChild(img);
        } else {
          const card = document.createElement('div');
          card.className = 'file-attachment-card';
          const sz = file.file_size ? `${Math.round(file.file_size / 1024)} КБ` : '';
          card.innerHTML = `<span>📎</span> <span><b>${escapeHtml(file.file_name || 'Файл')}</b> ${sz ? `(${sz})` : ''}</span>`;
          if (expPath) {
            const link = document.createElement('a');
            link.href = expPath;
            link.download = file.file_name || '';
            link.style.cssText = 'color: var(--accent-color); font-size: 12px; margin-left: 6px;';
            link.textContent = 'Скачать';
            card.appendChild(link);
          }
          filesWrapper.appendChild(card);
        }
      });
      bubble.appendChild(filesWrapper);
    }

    // 2. COLLAPSIBLE THINKING BOX (Collapsed by default with toggle arrow!)
    if (thinkingContent) {
      const thinkBox = document.createElement('div');
      thinkBox.className = 'thinking-box';
      const secTag = thinkingSecs ? ` (${Math.round(thinkingSecs)} сек.)` : '';
      thinkBox.innerHTML = `
        <div class="thinking-header">
          <div class="thinking-title">
            <span>💭</span> <span>Ход мыслей${secTag}</span>
          </div>
          <span class="toggle-arrow">▸</span>
        </div>
        <div class="thinking-content" style="display: none;">${escapeHtml(thinkingContent)}</div>
      `;
      const header = thinkBox.querySelector('.thinking-header');
      const content = thinkBox.querySelector('.thinking-content');
      const arrow = thinkBox.querySelector('.toggle-arrow');

      header.addEventListener('click', () => {
        const isCollapsed = content.style.display === 'none';
        content.style.display = isCollapsed ? 'block' : 'none';
        arrow.classList.toggle('open', isCollapsed);
        arrow.textContent = isCollapsed ? '▾' : '▸';
      });
      bubble.appendChild(thinkBox);
    }

    // 3. COLLAPSIBLE WEB SEARCH WIDGET (Collapsed by default with toggle arrow!)
    if (searches.length > 0 || openedPages.length > 0) {
      const searchBox = document.createElement('div');
      searchBox.className = 'search-widget';

      const totalQueries = searches.reduce((acc, s) => acc + (s.queries ? s.queries.length : 0), 0);
      const totalResults = searches.reduce((acc, s) => acc + (s.results ? s.results.length : 0), 0);

      searchBox.innerHTML = `
        <div class="search-widget-header">
          <div class="search-widget-title">
            <span>🔍</span> <span>Поиск в интернете (${totalQueries} запр., ${totalResults} источн.)</span>
          </div>
          <span class="toggle-arrow">▸</span>
        </div>
        <div class="search-widget-content" style="display: none;"></div>
      `;

      const header = searchBox.querySelector('.search-widget-header');
      const content = searchBox.querySelector('.search-widget-content');
      const arrow = searchBox.querySelector('.toggle-arrow');

      header.addEventListener('click', () => {
        const isCollapsed = content.style.display === 'none';
        content.style.display = isCollapsed ? 'block' : 'none';
        arrow.classList.toggle('open', isCollapsed);
        arrow.textContent = isCollapsed ? '▾' : '▸';
      });

      let searchHtml = '';
      searches.forEach(s => {
        if (s.queries && s.queries.length > 0) {
          searchHtml += '<div class="search-queries">';
          s.queries.forEach(q => {
            searchHtml += `<span class="query-chip">${escapeHtml(q)}</span>`;
          });
          searchHtml += '</div>';
        }
        if (s.results && s.results.length > 0) {
          searchHtml += '<div class="search-results-list">';
          s.results.slice(0, 5).forEach(r => {
            searchHtml += `
              <div class="search-result-item">
                <a href="${escapeHtml(r.url || '#')}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.title || 'Источник')}</a>
                <p>${escapeHtml((r.snippet || '').slice(0, 160))}...</p>
              </div>
            `;
          });
          searchHtml += '</div>';
        }
      });
      content.innerHTML = searchHtml;
      bubble.appendChild(searchBox);
    }

    // 4. Main Markdown Response
    if (textContent.trim()) {
      const textContainer = document.createElement('div');
      textContainer.className = 'message-main-text';
      if (window.marked) {
        textContainer.innerHTML = marked.parse(textContent);
      } else {
        textContainer.textContent = textContent;
      }

      // Syntax highlight & Add Copy buttons to code blocks
      textContainer.querySelectorAll('pre code').forEach((block) => {
        const fullCode = block.textContent || '';
        let isTruncated = false;

        // Prevent regex backtracking crashes and WebKit memory limits on massive code dumps (>35KB)
        if (window.hljs && fullCode.length < 35000) {
          try {
            hljs.highlightElement(block);
          } catch (e) {
            console.warn('hljs error:', e);
          }
        }

        // For massive code dumps (>45KB), truncate displayed DOM text to protect iOS WebKit from crashing
        if (fullCode.length > 45000) {
          isTruncated = true;
          block.textContent = fullCode.slice(0, 35000) + `\n\n/* ... [Показаны первые 35 КБ кода из ${Math.round(fullCode.length / 1024)} КБ. Нажмите «Развернуть» или «Скопировать» для получения полного кода] ... */`;
        }

        const pre = block.parentElement;
        const wrapper = document.createElement('div');
        wrapper.className = 'code-block-wrapper';

        const langClass = Array.from(block.classList).find(c => c.startsWith('language-'));
        const lang = langClass ? langClass.replace('language-', '') : 'code';

        const header = document.createElement('div');
        header.className = 'code-block-header';
        header.innerHTML = `
          <div class="code-header-left">
            <span class="code-mac-dots"><span class="mac-dot red"></span><span class="mac-dot yellow"></span><span class="mac-dot green"></span></span>
            <span class="code-lang-tag">${lang}</span>
          </div>
          <div style="display: flex; gap: 8px; align-items: center;">
            ${isTruncated ? `<button type="button" class="btn-expand-code">Развернуть (${Math.round(fullCode.length / 1024)} КБ)</button>` : ''}
            <button type="button" class="btn-copy-code"><span>📋</span> <span>Скопировать</span></button>
          </div>
        `;

        if (isTruncated) {
          const expandBtn = header.querySelector('.btn-expand-code');
          if (expandBtn) {
            expandBtn.addEventListener('click', () => {
              block.textContent = fullCode;
              expandBtn.remove();
            });
          }
        }

        const copyBtn = header.querySelector('.btn-copy-code');
        copyBtn.addEventListener('click', () => {
          navigator.clipboard.writeText(fullCode).then(() => {
            copyBtn.innerHTML = '<span>✅</span> <span>Скопировано!</span>';
            setTimeout(() => {
              copyBtn.innerHTML = '<span>📋</span> <span>Скопировать</span>';
            }, 2000);
          });
        });

        pre.parentNode.insertBefore(wrapper, pre);
        wrapper.appendChild(header);
        wrapper.appendChild(pre);
      });

      bubble.appendChild(textContainer);
    }

    // Auto-render KaTeX math ONLY on this bubble, and ONLY if text contains math delimiters!
    if (window.renderMathInElement && (textContent.includes('$') || textContent.includes('\\(') || textContent.includes('\\['))) {
      try {
        renderMathInElement(bubble, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\(', right: '\\)', display: false },
            { left: '\\[', right: '\\]', display: true }
          ],
          throwOnError: false,
          ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'annotation', 'annotation-xml']
        });
      } catch (e) {
        console.warn('KaTeX render error:', e);
      }
    }

    row.appendChild(bubble);
    return row;
  }

  // DOM Search Highlighter (STRICTLY EXCLUDES .thinking-box and .thinking-content)
  function highlightInChatDOM(searchTerm) {
    clearSearchHighlights();
    if (!searchTerm) return [];

    const streamEl = document.getElementById('chatStream');
    if (!streamEl) return [];

    const regex = new RegExp(`(${escapeRegExp(searchTerm)})`, 'gi');
    const marks = [];

    // TreeWalker that ignores any text inside .thinking-box
    const walker = document.createTreeWalker(
      streamEl,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;

          // STRICTLY EXCLUDE THINKING BOXES!
          if (parent.closest('.thinking-box')) {
            return NodeFilter.FILTER_REJECT;
          }
          // Exclude already marked text or code headers
          if (parent.tagName === 'MARK' || parent.closest('.code-block-header') || parent.closest('.file-attachment-card')) {
            return NodeFilter.FILTER_REJECT;
          }
          if (!node.textContent.trim()) {
            return NodeFilter.FILTER_SKIP;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    const textNodes = [];
    while (walker.nextNode()) {
      textNodes.push(walker.currentNode);
    }

    textNodes.forEach(node => {
      const text = node.textContent;
      if (regex.test(text)) {
        const span = document.createElement('span');
        span.innerHTML = text.replace(regex, '<mark class="search-highlight">$1</mark>');
        span.querySelectorAll('mark.search-highlight').forEach(m => marks.push(m));
        node.parentNode.replaceChild(span, node);
      }
    });

    return marks;
  }

  function clearSearchHighlights() {
    document.querySelectorAll('mark.search-highlight').forEach(mark => {
      const parent = mark.parentNode;
      parent.replaceChild(document.createTextNode(mark.textContent), mark);
      parent.normalize();
    });
    document.querySelectorAll('.target-message-highlight').forEach(el => {
      el.classList.remove('target-message-highlight');
    });
  }

  // Jump to message & highlight word from global search
  function applySearchHighlightAndScroll(term) {
    if (!term) return;
    const marks = highlightInChatDOM(term);
    if (marks.length > 0) {
      const firstMark = marks[0];
      firstMark.classList.add('active-match');

      const targetRow = firstMark.closest('.message-row');
      if (targetRow) {
        targetRow.classList.add('target-message-highlight');
        targetRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      // Open in-chat search bar showing matches
      inChatMatches = marks;
      currentMatchIndex = 0;
      openInChatSearch(term, marks.length);
    }
  }

  // In-Chat Search Bar Logic
  function openInChatSearch(initialQuery = '', totalMatches = 0) {
    if (!inChatSearchBar) return;
    inChatSearchBar.style.display = 'flex';
    if (inChatSearchInput) {
      if (initialQuery) {
        inChatSearchInput.value = initialQuery;
        updateMatchCounter(0, totalMatches);
      } else {
        inChatSearchInput.focus();
        inChatSearchInput.select();
      }
    }
  }

  function closeInChatSearch() {
    if (!inChatSearchBar) return;
    inChatSearchBar.style.display = 'none';
    clearSearchHighlights();
    inChatMatches = [];
    currentMatchIndex = -1;
  }

  function toggleInChatSearch() {
    if (!inChatSearchBar) return;
    if (inChatSearchBar.style.display === 'none') {
      openInChatSearch();
    } else {
      closeInChatSearch();
    }
  }

  function performInChatSearch(term) {
    if (!term) {
      clearSearchHighlights();
      inChatMatches = [];
      currentMatchIndex = -1;
      updateMatchCounter(0, 0);
      return;
    }

    // Ensure all messages are rendered when in-chat search is performed
    if (renderMoreActiveChatMessages && currentChat && currentChat.messages) {
      renderMoreActiveChatMessages(currentChat.messages.length);
    }

    inChatMatches = highlightInChatDOM(term);
    currentMatchIndex = inChatMatches.length > 0 ? 0 : -1;
    updateMatchCounter(currentMatchIndex, inChatMatches.length);

    if (inChatMatches.length > 0) {
      focusMatch(0);
    }
  }

  function navigateInChatMatch(direction) {
    if (inChatMatches.length === 0) return;
    inChatMatches[currentMatchIndex]?.classList.remove('active-match');

    currentMatchIndex += direction;
    if (currentMatchIndex >= inChatMatches.length) {
      currentMatchIndex = 0;
    } else if (currentMatchIndex < 0) {
      currentMatchIndex = inChatMatches.length - 1;
    }

    focusMatch(currentMatchIndex);
    updateMatchCounter(currentMatchIndex, inChatMatches.length);
  }

  function focusMatch(index) {
    const mark = inChatMatches[index];
    if (!mark) return;
    mark.classList.add('active-match');
    mark.scrollIntoView({ behavior: 'smooth', block: 'center' });

    const row = mark.closest('.message-row');
    if (row) {
      document.querySelectorAll('.target-message-highlight').forEach(el => el.classList.remove('target-message-highlight'));
      row.classList.add('target-message-highlight');
    }
  }

  function updateMatchCounter(idx, total) {
    if (!inChatMatchCounter) return;
    if (total === 0) {
      inChatMatchCounter.textContent = '0 совпадений';
    } else {
      inChatMatchCounter.textContent = `${idx + 1} из ${total}`;
    }
  }

  // LLM Export Modal Logic
  function openLlmModal() {
    if (!currentChat) return;
    updateLlmPrompt();
    llmModal.classList.add('open');
  }

  function closeLlmModal() {
    llmModal.classList.remove('open');
  }

  function updateLlmPrompt() {
    if (!currentChat) return;

    const includeSystem = optPromptSystem ? optPromptSystem.checked : true;
    const includeThinking = optIncludeThinking ? optIncludeThinking.checked : false;
    const includeFiles = optIncludeFiles ? optIncludeFiles.checked : true;
    const rangeVal = optMsgRange ? optMsgRange.value : 'all';

    let messages = currentChat.messages || [];
    let isPartial = false;

    if (rangeVal === '5' && messages.length > 5) {
      messages = messages.slice(-5);
      isPartial = true;
    } else if (rangeVal === '10' && messages.length > 10) {
      messages = messages.slice(-10);
      isPartial = true;
    }

    const lines = [];

    if (includeSystem) {
      lines.push("Ты — продвинутый AI-ассистент. Ниже приведена полная история предыдущего диалога пользователя с DeepSeek.");
      lines.push("Пожалуйста, внимательно изучи этот контекст (поставленную задачу, ход обсуждения, принятые решения и текущее состояние).");
      lines.push("Будь готов продолжить беседу с этого места, отвечать на вопросы по ней или помогать в дальнейшей реализации проекта.");
      lines.push("");
    }

    lines.push("=== ПАСПОРТ ДИАЛОГА ===");
    lines.push(`Тема: ${currentChat.title || 'Без названия'}`);
    if (currentChat.inserted_at) {
      lines.push(`Дата: ${new Date(currentChat.inserted_at).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}`);
    }
    lines.push(`Всего сообщений в контексте: ${messages.length}` + (isPartial ? ' (последние)' : ''));
    lines.push("");
    lines.push("=== ИСТОРИЯ ПЕРЕПИСКИ ===");

    messages.forEach(m => {
      const isUser = m.role === 'USER';
      const rName = isUser ? 'ПОЛЬЗОВАТЕЛЬ' : 'АССИСТЕНТ (DeepSeek)';
      const tStr = m.inserted_at ? ` - ${new Date(m.inserted_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : '';
      lines.push(`\n[${rName}${tStr}]:`);

      let text = '';
      let thinking = '';
      const files = [];

      (m.fragments || []).forEach(fr => {
        if (fr.type === 'REQUEST' || fr.type === 'RESPONSE' || fr.type === 'TEMPLATE_RESPONSE') {
          text += (fr.content || '');
        } else if (fr.type === 'THINK') {
          thinking = fr.content || '';
        } else if (fr.type === 'FILE') {
          (fr.files || []).forEach(f => files.push(f));
        }
      });

      if (includeFiles && files.length > 0) {
        files.forEach(f => {
          const sz = f.file_size ? `${Math.round(f.file_size / 1024)} КБ` : '';
          lines.push(`[Прикрепленный файл: ${f.file_name || 'файл'} ${sz ? `(${sz})` : ''}]`);
        });
      }

      if (includeThinking && thinking.trim()) {
        lines.push(`[Ход мыслей:\n${thinking.trim()}\n]`);
      }

      if (text.trim()) {
        lines.push(text.trim());
      }
    });

    lines.push("\n=== КОНЕЦ ИСТОРИИ ДИАЛОГА ===");
    if (includeSystem) {
      lines.push("Контекст передан. Напиши, что ты ознакомился с предысторией, кратко перечисли суть задачи и спроси пользователя, чем продолжить работу.");
    }

    const fullPrompt = lines.join("\n");
    if (llmPromptPreview) {
      llmPromptPreview.value = fullPrompt;
    }

    const words = fullPrompt.trim().split(/\s+/).length;
    const approxTokens = Math.round(fullPrompt.length / 3.8);
    if (llmWordCount) {
      llmWordCount.textContent = `~${words.toLocaleString()} слов | ~${approxTokens.toLocaleString()} токенов — поместится в любую модель`;
    }
  }

  // Dashboard Stats Rendering with Rich Analytics
  function renderDashboard() {
    if (!statsData) return;

    // Top Key Cards
    document.getElementById('statTotalChats').textContent = (statsData.total_chats || 0).toLocaleString();
    document.getElementById('statTotalMsgs').textContent = (statsData.total_messages || 0).toLocaleString();
    document.getElementById('statTotalFiles').textContent = (statsData.total_files || 0).toLocaleString();
    
    const thinkHours = Math.round((statsData.total_thinking_seconds || 0) / 3600 * 10) / 10;
    document.getElementById('statThinkTime').textContent = `${thinkHours} ч.`;

    // 1. Day of Week Chart (Mon -> Sun)
    const dowContainer = document.getElementById('dowChartContainer');
    if (dowContainer && statsData.days_of_week) {
      dowContainer.innerHTML = '';
      const maxCount = Math.max(...statsData.days_of_week.map(d => d.count), 1);

      statsData.days_of_week.forEach(d => {
        const isWeekend = d.short === 'Сб' || d.short === 'Вс';
        const heightPct = Math.max(6, Math.round((d.count / maxCount) * 100));
        const col = document.createElement('div');
        col.className = 'dow-col';
        col.innerHTML = `
          <div class="dow-count">${d.count}</div>
          <div class="dow-bar ${isWeekend ? 'weekend' : ''}" style="height: ${heightPct}%;"></div>
          <div class="dow-label">${d.short}</div>
          <div class="dow-sub">${d.pct}%</div>
        `;
        dowContainer.appendChild(col);
      });
    }

    // 2. Categories Breakdown Progress Bars
    const catContainer = document.getElementById('categoryBreakdownList');
    if (catContainer && statsData.categories_breakdown) {
      catContainer.innerHTML = '';
      statsData.categories_breakdown.forEach(cat => {
        const row = document.createElement('div');
        row.className = 'cat-item-row';
        row.innerHTML = `
          <div class="cat-item-meta">
            <span>${cat.category}</span>
            <span style="color: var(--text-muted); font-weight: 600;">${cat.count} диалогов (${cat.pct}%)</span>
          </div>
          <div class="cat-progress-track">
            <div class="cat-progress-fill" style="width: ${cat.pct}%; background-color: ${cat.color};"></div>
          </div>
        `;
        catContainer.appendChild(row);
      });
    }

    // 3. Time of Day Cards
    const todContainer = document.getElementById('todCardsGrid');
    if (todContainer && statsData.time_of_day) {
      todContainer.innerHTML = '';
      const icons = {
        'Утро (06:00 - 12:00)': '🌅',
        'День (12:00 - 18:00)': '☀️',
        'Вечер (18:00 - 00:00)': '🌆',
        'Ночь (00:00 - 06:00)': '🌙'
      };
      statsData.time_of_day.forEach(tod => {
        const icon = icons[tod.period] || '⏱';
        const card = document.createElement('div');
        card.className = 'tod-card';
        card.innerHTML = `
          <div class="tod-title">${icon} ${tod.period}</div>
          <div class="tod-count">${tod.count}</div>
          <div class="tod-pct" style="color: ${tod.color};">${tod.pct}% активности</div>
        `;
        todContainer.appendChild(card);
      });
    }

    // 4. Top Active Dates Table
    const topDatesBody = document.getElementById('topActiveDatesTableBody');
    if (topDatesBody && statsData.top_active_dates) {
      topDatesBody.innerHTML = '';
      const maxCount = statsData.top_active_dates[0]?.count || 1;

      statsData.top_active_dates.forEach(d => {
        const tr = document.createElement('tr');
        const pct = Math.round((d.count / maxCount) * 100);
        tr.innerHTML = `
          <td><b>${d.date_formatted}</b> <span style="font-size: 11px; color: var(--text-muted);">(${d.date})</span></td>
          <td><span class="badge" style="background: var(--accent-glow); color: var(--accent-color); font-weight: 700;">${d.count} диалогов</span></td>
          <td style="width: 40%;">
            <div style="background: var(--bg-primary); border-radius: 4px; height: 8px; width: 100%; overflow: hidden;">
              <div style="background: linear-gradient(to right, #3b82f6, #60a5fa); height: 100%; width: ${pct}%;"></div>
            </div>
          </td>
        `;
        tr.addEventListener('click', () => {
          // Filter by this date in chats view
          switchView('chats');
          searchInput.value = d.date;
          currentSearch = d.date;
          searchScope = 'all';
          scopeButtons.forEach(b => b.classList.toggle('active', b.getAttribute('data-scope') === 'all'));
          searchClear.style.display = 'block';
          renderSidebar();
        });
        topDatesBody.appendChild(tr);
      });
    }

    // 5. Monthly Bar Chart
    const monthlyContainer = document.getElementById('monthlyChart');
    if (monthlyContainer && statsData.by_year_month) {
      monthlyContainer.innerHTML = '';
      const entries = Object.entries(statsData.by_year_month);
      const maxVal = Math.max(...entries.map(e => e[1]), 1);

      entries.forEach(([month, count]) => {
        const col = document.createElement('div');
        col.className = 'bar-col';
        const heightPct = Math.max(4, Math.round((count / maxVal) * 100));
        col.innerHTML = `
          <div class="bar-count">${count}</div>
          <div class="bar-fill" style="height: ${heightPct}%;"></div>
          <div class="bar-label">${month.slice(5)}/${month.slice(2, 4)}</div>
        `;
        monthlyContainer.appendChild(col);
      });
    }

    // 6. Top Chats Table
    const topChatsBody = document.getElementById('topChatsTableBody');
    if (topChatsBody && statsData.top_chats_by_messages) {
      topChatsBody.innerHTML = '';
      statsData.top_chats_by_messages.slice(0, 10).forEach((item, idx) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td style="font-weight: 700; width: 32px;">${idx + 1}</td>
          <td><b>${escapeHtml(item.title)}</b></td>
          <td>${item.date}</td>
          <td><span class="badge">${item.msgs} сообщений</span></td>
        `;
        tr.addEventListener('click', () => {
          switchView('chats');
          selectChat(item.id);
        });
        topChatsBody.appendChild(tr);
      });
    }
  }

  // Helpers
  function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Start app
  window.addEventListener('DOMContentLoaded', init);
})();
