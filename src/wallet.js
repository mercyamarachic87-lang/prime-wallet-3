class PrimeWallet {
  constructor() {
    this.balances = {
      NGN: 10000, USD: 50, GBP: 25, EUR: 30, GHS: 500, KES: 5000,
      ZAR: 800, EGP: 1500, TZS: 100000, UGX: 150000, RWF: 50000,
      XOF: 25000, XAF: 25000, ETB: 2500, MAD: 400, BWP: 600,
      MUR: 2000, NAD: 800, ZMW: 800, MZN: 2500, AOA: 40000,
      JPY: 5000, CNY: 300, INR: 3500, BRL: 200, CAD: 60, AUD: 70,
      CHF: 40, SEK: 400, NZD: 75, SGD: 60, HKD: 350, MXN: 800,
      KRW: 60000, THB: 1500, TRY: 1200, RUB: 4000, AED: 150, SAR: 150
    };
    
    this.defaultCurrency = 'NGN';
    this.currentCurrency = 'NGN';
    
    this.exchangeRates = {
      NGN: 1, USD: 1500, EUR: 1650, GBP: 1900, GHS: 120, KES: 11,
      ZAR: 80, EGP: 48, TZS: 0.58, UGX: 0.40, RWF: 1.15,
      XOF: 2.5, XAF: 2.5, ETB: 26, MAD: 150, BWP: 110,
      MUR: 33, NAD: 80, ZMW: 60, MZN: 23, AOA: 1.8,
      JPY: 10, CNY: 210, INR: 18, BRL: 300, CAD: 1100, AUD: 980,
      CHF: 1700, SEK: 145, NZD: 920, SGD: 1100, HKD: 190, MXN: 88,
      KRW: 1.1, THB: 42, TRY: 46, RUB: 16, AED: 408, SAR: 400
    };
    
    this.currencyMeta = {
      NGN: { name: 'Nigerian Naira', flag: '🇳🇬', symbol: '₦' },
      USD: { name: 'US Dollar', flag: '🇺🇸', symbol: '$' },
      GBP: { name: 'British Pound', flag: '🇬🇧', symbol: '£' },
      EUR: { name: 'Euro', flag: '🇪🇺', symbol: '€' },
      GHS: { name: 'Ghanaian Cedi', flag: '🇬🇭', symbol: 'GH₵' },
      KES: { name: 'Kenyan Shilling', flag: '🇰🇪', symbol: 'KSh' },
      ZAR: { name: 'South African Rand', flag: '🇿🇦', symbol: 'R' },
      EGP: { name: 'Egyptian Pound', flag: '🇪🇬', symbol: 'E£' },
      TZS: { name: 'Tanzanian Shilling', flag: '🇹🇿', symbol: 'TSh' },
      UGX: { name: 'Ugandan Shilling', flag: '🇺🇬', symbol: 'USh' },
      RWF: { name: 'Rwandan Franc', flag: '🇷🇼', symbol: 'RF' },
      XOF: { name: 'West African CFA', flag: '🌍', symbol: 'CFA' },
      XAF: { name: 'Central African CFA', flag: '🌍', symbol: 'FCFA' },
      ETB: { name: 'Ethiopian Birr', flag: '🇪🇹', symbol: 'Br' },
      MAD: { name: 'Moroccan Dirham', flag: '🇲🇦', symbol: 'MAD' },
      BWP: { name: 'Botswana Pula', flag: '🇧🇼', symbol: 'P' },
      MUR: { name: 'Mauritian Rupee', flag: '🇲🇺', symbol: '₨' },
      NAD: { name: 'Namibian Dollar', flag: '🇳🇦', symbol: 'N$' },
      ZMW: { name: 'Zambian Kwacha', flag: '🇿🇲', symbol: 'ZK' },
      MZN: { name: 'Mozambican Metical', flag: '🇲🇿', symbol: 'MT' },
      AOA: { name: 'Angolan Kwanza', flag: '🇦🇴', symbol: 'Kz' },
      JPY: { name: 'Japanese Yen', flag: '🇯🇵', symbol: '¥' },
      CNY: { name: 'Chinese Yuan', flag: '🇨🇳', symbol: '¥' },
      INR: { name: 'Indian Rupee', flag: '🇮🇳', symbol: '₹' },
      BRL: { name: 'Brazilian Real', flag: '🇧🇷', symbol: 'R$' },
      CAD: { name: 'Canadian Dollar', flag: '🇨🇦', symbol: 'C$' },
      AUD: { name: 'Australian Dollar', flag: '🇦🇺', symbol: 'A$' },
      CHF: { name: 'Swiss Franc', flag: '🇨🇭', symbol: 'CHF' },
      SEK: { name: 'Swedish Krona', flag: '🇸🇪', symbol: 'kr' },
      NZD: { name: 'New Zealand Dollar', flag: '🇳🇿', symbol: 'NZ$' },
      SGD: { name: 'Singapore Dollar', flag: '🇸🇬', symbol: 'S$' },
      HKD: { name: 'Hong Kong Dollar', flag: '🇭🇰', symbol: 'HK$' },
      MXN: { name: 'Mexican Peso', flag: '🇲🇽', symbol: 'MX$' },
      KRW: { name: 'South Korean Won', flag: '🇰🇷', symbol: '₩' },
      THB: { name: 'Thai Baht', flag: '🇹🇭', symbol: '฿' },
      TRY: { name: 'Turkish Lira', flag: '🇹🇷', symbol: '₺' },
      RUB: { name: 'Russian Ruble', flag: '🇷🇺', symbol: '₽' },
      AED: { name: 'UAE Dirham', flag: '🇦🇪', symbol: 'د.إ' },
      SAR: { name: 'Saudi Riyal', flag: '🇸🇦', symbol: '﷼' }
    };
    
    this.transactions = [];
    this.pendingTransactions = [];
    this.disputedTransactions = [];
    
    this.savingsGoals = [];
    this.investments = [];
    this.activeLoans = [];
    
    this.cryptoBalances = {};
    this.cryptoPrices = {
      btc: 64500, eth: 3450, usdt: 1.00, bnb: 580, xrp: 0.52,
      ada: 0.45, doge: 0.12, sol: 145, dot: 7.20, matic: 0.85,
      ltc: 72, avax: 35, link: 14.50, atom: 8.90, uni: 9.80,
      xlm: 0.11, algo: 0.18, vET: 2.40, apt: 8.50, arb: 1.10,
      op: 2.30, inj: 25, aave: 95, mkR: 2800, snx: 3.20,
      ftm: 0.70, near: 5.50, aud: 0.55, rose: 0.08, one: 0.02,
      bch: 480, ldo: 1.80, mkr: 2800, rend: 4.20, ENS: 22,
      sand: 0.42, mana: 0.38, axs: 7.20, slp: 0.003,APE: 1.20,
      gala: 0.025, imx: 1.90, oax: 0.45, dydx: 2.60, etc: 28,
      zec: 28, dash: 30, xmr: 160, algo: 0.18, xtz: 0.90,
      btt: 0.0000012, stx: 1.50, rune: 5.20, kava: 0.75, iota: 0.22
    };
    
    this.cryptoMeta = {
      btc: { name: 'Bitcoin', symbol: 'BTC', color: '#F7931A', icon: '₿' },
      eth: { name: 'Ethereum', symbol: 'ETH', color: '#627EEA', icon: 'Ξ' },
      usdt: { name: 'Tether', symbol: 'USDT', color: '#26A17B', icon: '₮' },
      bnb: { name: 'BNB', symbol: 'BNB', color: '#F3BA2F', icon: 'B' },
      xrp: { name: 'Ripple', symbol: 'XRP', color: '#23292F', icon: 'X' },
      ada: { name: 'Cardano', symbol: 'ADA', color: '#0033AD', icon: 'A' },
      doge: { name: 'Dogecoin', symbol: 'DOGE', color: '#C2A633', icon: 'Ð' },
      sol: { name: 'Solana', symbol: 'SOL', color: '#9945FF', icon: 'S' },
      dot: { name: 'Polkadot', symbol: 'DOT', color: '#E6007A', icon: 'D' },
      matic: { name: 'Polygon', symbol: 'MATIC', color: '#8247E5', icon: 'M' },
      ltc: { name: 'Litecoin', symbol: 'LTC', color: '#345D9D', icon: 'Ł' },
      avax: { name: 'Avalanche', symbol: 'AVAX', color: '#E84142', icon: 'A' },
      link: { name: 'Chainlink', symbol: 'LINK', color: '#375BD2', icon: '⬡' },
      atom: { name: 'Cosmos', symbol: 'ATOM', color: '#2E3148', icon: 'ATOM' },
      uni: { name: 'Uniswap', symbol: 'UNI', color: '#FF007A', icon: 'U' },
      xlm: { name: 'Stellar', symbol: 'XLM', color: '#14B6E7', icon: 'X' },
      apt: { name: 'Aptos', symbol: 'APT', color: '#6BCB77', icon: 'APT' },
      arb: { name: 'Arbitrum', symbol: 'ARB', color: '#28A0F0', icon: 'ARB' },
      op: { name: 'Optimism', symbol: 'OP', color: '#FF0420', icon: 'OP' },
      inj: { name: 'Injective', symbol: 'INJ', color: '#00B2A9', icon: 'INJ' },
      aave: { name: 'Aave', symbol: 'AAVE', color: '#B6509E', icon: 'a' },
      mkr: { name: 'Maker', symbol: 'MKR', color: '#1AAB9B', icon: 'M' },
      snx: { name: 'Synthetix', symbol: 'SNX', color: '#00D1FF', icon: 'S' },
      ftm: { name: 'Fantom', symbol: 'FTM', color: '#1969FF', icon: 'F' },
      near: { name: 'NEAR Protocol', symbol: 'NEAR', color: '#000000', icon: 'NEAR' },
      bch: { name: 'Bitcoin Cash', symbol: 'BCH', color: '#8DC351', icon: 'BCH' },
      ldo: { name: 'Lido DAO', symbol: 'LDO', color: '#00A3FF', icon: 'LDO' },
      sand: { name: 'The Sandbox', symbol: 'SAND', color: '#00ADEE', icon: 'S' },
      mana: { name: 'Decentraland', symbol: 'MANA', color: '#FF2D55', icon: 'M' },
      axs: { name: 'Axie Infinity', symbol: 'AXS', color: '#0055D5', icon: 'AXS' },
      gala: { name: 'Gala', symbol: 'GALA', color: '#0069FE', icon: 'G' },
      imx: { name: 'Immutable X', symbol: 'IMX', color: '#00B2FF', icon: 'IMX' },
      etc: { name: 'Ethereum Classic', symbol: 'ETC', color: '#328332', icon: 'ETC' },
      zec: { name: 'Zcash', symbol: 'ZEC', color: '#F4B728', icon: 'Z' },
      dash: { name: 'Dash', symbol: 'DASH', color: '#008DE4', icon: 'D' },
      xmr: { name: 'Monero', symbol: 'XMR', color: '#FF6600', icon: 'XMR' },
      algo: { name: 'Algorand', symbol: 'ALGO', color: '#000000', icon: 'ALGO' },
      xtz: { name: 'Tezos', symbol: 'XTZ', color: '#2C7DF7', icon: 'XTZ' },
      btt: { name: 'BitTorrent', symbol: 'BTT', color: '#CF0A2C', icon: 'BTT' },
      stx: { name: 'Stacks', symbol: 'STX', color: '#5546FF', icon: 'STX' },
      rune: { name: 'THORChain', symbol: 'RUNE', color: '#00F0C0', icon: 'R' },
      kava: { name: 'Kava', symbol: 'KAVA', color: '#FF5631', icon: 'K' },
      iota: { name: 'IOTA', symbol: 'IOTA', color: '#000000', icon: 'IOTA' }
    };
    
    this.indicesData = {
      us30: { name: 'US Wall Street 30', symbol: 'US30', price: 38950, change: 0.85 },
      us100: { name: 'US Tech 100', symbol: 'US100', price: 17850, change: 1.20 },
      us500: { name: 'US SPX 500', symbol: 'US500', price: 5240, change: 0.65 },
      uk100: { name: 'UK FTSE 100', symbol: 'UK100', price: 8120, change: -0.30 },
      de40: { name: 'Germany DAX 40', symbol: 'DE40', price: 18450, change: 0.45 },
      fr40: { name: 'France CAC 40', symbol: 'FR40', price: 8150, change: -0.15 },
      nl25: { name: 'Netherlands AEX', symbol: 'NL25', price: 895, change: 0.25 },
      es35: { name: 'Spain IBEX 35', symbol: 'ES35', price: 10980, change: 0.10 },
      it40: { name: 'Italy MIB 40', symbol: 'IT40', price: 34560, change: -0.40 },
      eu50: { name: 'Euro Stoxx 50', symbol: 'EU50', price: 5020, change: 0.35 },
      ch20: { name: 'Switzerland SMI', symbol: 'CH20', price: 11850, change: 0.20 },
      au200: { name: 'Australia ASX 200', symbol: 'AU200', price: 7880, change: 0.55 },
      jp225: { name: 'Japan Nikkei 225', symbol: 'JP225', price: 39850, change: 1.10 },
      hk50: { name: 'Hong Kong 50', symbol: 'HK50', price: 18200, change: -0.80 },
      cn50: { name: 'China A50', symbol: 'CN50', price: 12450, change: 0.30 },
      in50: { name: 'India Nifty 50', symbol: 'IN50', price: 22450, change: 0.75 },
      br57: { name: 'Brazil Bovespa', symbol: 'BR57', price: 132850, change: -0.25 },
      za40: { name: 'South Africa JSE', symbol: 'ZA40', price: 75200, change: 0.45 }
    };
    
    this.connectedApps = {
      trading: [
        { id: 'mt5', name: 'MetaTrader 5', shortName: 'MT5', connected: false },
        { id: 'mt4', name: 'MetaTrader 4', shortName: 'MT4', connected: false },
        { id: 'deriv', name: 'Deriv', shortName: 'Deriv', connected: false }
      ],
      exchange: [
        { id: 'binance', name: 'Binance', shortName: 'BNB', connected: false },
        { id: 'tradingview', name: 'TradingView', shortName: 'TV', connected: false },
        { id: 'okx', name: 'OKX', shortName: 'OKX', connected: false },
        { id: 'coinbase', name: 'Coinbase', shortName: 'CBP', connected: false },
        { id: 'kucoin', name: 'KuCoin', shortName: 'KCS', connected: false }
      ],
      wallets: [
        { id: 'opay', name: 'Opay', shortName: 'Opay', connected: false },
        { id: 'palmpay', name: 'PalmPay', shortName: 'PP', connected: false },
        { id: 'kuda', name: 'Kuda Bank', shortName: 'Kuda', connected: false }
      ]
    };
    
    this.paymentMethods = {
      cards: [],
      wallets: []
    };
    
    this.tradingAllocation = {
      mt5: 0,
      other: 0
    };
    this.tradeHistory = [];
    this.totalProfit = 0;
    this.totalLoss = 0;
    
    this.userName = 'Guest User';
    this.balanceHidden = false;
    this.isLoggedIn = false;
    
    this.apiBase = 'http://localhost:5000/api';
    this.token = localStorage.getItem('prime_wallet_token') || null;
    
    this.initTheme();
    this.checkAuth();
    this.init();
  }

  async apiFetch(endpoint, options = {}) {
    const headers = { 'Content-Type': 'application/json' };
    if (this.token) headers['Authorization'] = `Bearer ${this.token}`;
    
    const res = await fetch(`${this.apiBase}${endpoint}`, {
      ...options,
      headers: { ...headers, ...options.headers }
    });
    
    if (res.status === 401) {
      this.logout();
      throw new Error('Session expired');
    }
    
    return res.json();
  }

  async checkAuth() {
    if (!this.token) return;
    try {
      const data = await this.apiFetch('/auth/me');
      if (data.user) {
        this.userName = data.user.phone || data.user.email || 'User';
        this.isLoggedIn = true;
      }
    } catch (e) {
      this.token = null;
      this.isLoggedIn = false;
      localStorage.removeItem('prime_wallet_token');
    }
  }

  submitTransactionReport() {
    const ref = document.getElementById('report-tx-id')?.value;
    const type = document.getElementById('report-issue-type')?.value;
    const desc = document.getElementById('report-description')?.value;
    if (!ref || !type || !desc) {
      this.showToast('Please fill all fields for the transaction report', 'error');
      return;
    }
    // Simulate a report submission and provide a toast
    this.showToast(`Report submitted for ${ref} - ${type}`, 'success');
    // Clear form
    document.getElementById('report-tx-id').value = '';
    document.getElementById('report-issue-type').value = '';
    document.getElementById('report-description').value = '';
    this.hideModal('report-modal');
  }

  // Simple AI chat UI interactions
  showAiChat() {
    const popup = document.getElementById('ai-chat-popup');
    if (popup) { popup.classList.remove('hidden'); popup.style.display = 'flex'; }
    this.prepareAiChat();
  }

  hideAiChat() {
    const popup = document.getElementById('ai-chat-popup');
    if (popup) { popup.classList.add('hidden'); popup.style.display = 'none'; }
  }

  prepareAiChat() {
    const msgBox = document.getElementById('ai-chat-messages');
    if (!msgBox) return;
    // Initialize with a welcome message
    if (msgBox.children.length === 0) {
      const intro = document.createElement('div'); intro.style.padding = '6px 8px'; intro.style.color = '#555'; intro.textContent = 'Hello! I am Prime Assistant. Ask me anything or lodge a concern.'; msgBox.appendChild(intro);
    }
  }

  sendAiMessage() {
    const input = document.getElementById('ai-chat-input');
    const text = input?.value?.trim();
    if (!text) return;
    const msgBox = document.getElementById('ai-chat-messages');
    const userMsg = document.createElement('div'); userMsg.style.textAlign = 'right'; userMsg.style.margin = '6px 0'; userMsg.innerHTML = `<span style="background:#0b5ed7; color:white; padding:8px 12px; border-radius:12px; display:inline-block;">You: ${text}</span>`;
    msgBox.appendChild(userMsg);
    input.value = '';
    // Simple simulated AI response
    const aiResp = document.createElement('div'); aiResp.style.margin = '6px 0'; aiResp.innerHTML = `<span style="background:#f1f5f9; padding:8px 12px; border-radius:12px; display:inline-block; color:#333;">AI: Let me check that for you...</span>`;
    setTimeout(() => { msgBox.appendChild(aiResp); msgBox.scrollTop = msgBox.scrollHeight; }, 600);
  }
  initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      this.setTheme(savedTheme);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.setTheme(prefersDark ? 'dark' : 'light');
    }
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('theme')) this.setTheme(e.matches ? 'dark' : 'light');
    });
  }

  setTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.getElementById('sun-icon').style.display = 'none';
      document.getElementById('moon-icon').style.display = 'block';
    } else {
      document.documentElement.removeAttribute('data-theme');
      document.getElementById('sun-icon').style.display = 'block';
      document.getElementById('moon-icon').style.display = 'none';
    }
  }

  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    this.setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    this.showToast(`Switched to ${newTheme} mode`);
  }

  init() {
    this.bindEvents();
    this.updateUI();
    this.renderTransactions();
    this.updateCurrencyUI();
    this.updateMiniBalances();
  }

  // Simple login/signup navigation handlers
  showLoginView() {
    this.hideAllViews();
    document.getElementById('login-view').classList.remove('hidden');
    document.getElementById('main-view').classList.add('hidden');
  }

  showSignupView() {
    this.hideAllViews();
    document.getElementById('signup-view').classList.remove('hidden');
    document.getElementById('main-view').classList.add('hidden');
  }

  showDashboard() {
    this.hideAllViews();
    document.getElementById('dashboard-view').classList.remove('hidden');
    document.getElementById('main-view').classList.remove('hidden');
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.view === 'dashboard-view');
    });
  }

  hideAllViews() {
    ['dashboard-view','login-view','signup-view','notifications-view','transaction-report-view'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add('hidden');
    });
    document.getElementById('main-view').classList.remove('hidden');
  }

  // Guest mode - allow browsing without login
  skipToDashboard() {
    this.hideAllViews();
    document.getElementById('dashboard-view').classList.remove('hidden');
    document.getElementById('main-view').classList.remove('hidden');
    document.getElementById('user-name').textContent = 'Guest User';
    this.showToast('Browsing as guest. Login to make transactions.');
  }

  // Require authentication for protected actions
  requireAuth(action) {
    if (this.isLoggedIn && this.token) {
      return true;
    }
    this.showToast('Please login to continue', 'warning');
    this.showLoginView();
    return false;
  }

  // Backend-connected login/signup actions
  async loginWithPhone() {
    const phone = document.getElementById('login-phone')?.value?.trim() || '';
    const password = document.getElementById('login-password')?.value || '';
    const phoneOk = /^\+?\d{7,15}$/.test(phone);
    if (!phoneOk) {
      this.showToast('Please enter a valid phone number', 'error');
      return;
    }
    if (!password || password.length < 6) {
      this.showToast('Please enter a password (min 6 chars)', 'error');
      return;
    }
    try {
      const data = await this.apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ phone, password })
      });
      if (data.error) { this.showToast(data.error, 'error'); return; }
      this.token = data.token;
      this.isLoggedIn = true;
      localStorage.setItem('prime_wallet_token', data.token);
      this.userName = data.user.phone || data.user.email || 'User';
      this.showToast('Login successful', 'success');
      this.showDashboard();
    } catch (e) {
      this.showToast(e.message || 'Login failed. Is backend running?', 'error');
    }
  }

  async signupWithPhone() {
    const phone = document.getElementById('signup-phone')?.value?.trim() || '';
    const pass1 = document.getElementById('signup-password')?.value || '';
    const pass2 = document.getElementById('signup-password2')?.value || '';
    const phoneOk = /^\+?\d{7,15}$/.test(phone);
    if (!phoneOk) {
      this.showToast('Please enter a valid phone number', 'error');
      return;
    }
    if (!pass1 || pass1.length < 6) {
      this.showToast('Password must be at least 6 characters', 'error');
      return;
    }
    if (pass1 !== pass2) {
      this.showToast('Passwords do not match', 'error');
      return;
    }
    try {
      const data = await this.apiFetch('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ phone, password: pass1 })
      });
      if (data.error) { this.showToast(data.error, 'error'); return; }
      this.showToast('Account created. You can login now', 'success');
      const loginPhone = document.getElementById('login-phone');
      if (loginPhone) loginPhone.value = phone;
      this.showLoginView();
    } catch (e) {
      this.showToast(e.message || 'Signup failed', 'error');
    }
  }

  async googleSignIn(mode) {
    this.showToast(`Google Sign-In requires backend OAuth setup`, 'warning');
  }

  logout() {
    this.token = null;
    this.isLoggedIn = false;
    localStorage.removeItem('prime_wallet_token');
    this.userName = 'Guest User';
    this.showToast('Logged out', 'success');
    this.showDashboard();
  }

  bindEvents() {
    document.getElementById('theme-toggle').addEventListener('click', () => this.toggleTheme());
    document.getElementById('toggle-balance').addEventListener('click', () => this.toggleBalance());
    // Transaction buttons - open directly (no auth required for testing)
    document.getElementById('btn-deposit').addEventListener('click', () => this.showView('fund-view'));
    document.getElementById('btn-send').addEventListener('click', () => this.showView('transfer-view'));
    document.getElementById('btn-withdraw').addEventListener('click', () => this.showView('transfer-view'));
    document.getElementById('btn-fund-wallet').addEventListener('click', () => this.showView('fund-view'));
    document.getElementById('btn-logout').addEventListener('click', () => this.logout());
    document.getElementById('btn-report-issue').addEventListener('click', () => this.showReportModal());
    document.getElementById('btn-transaction-dispute').addEventListener('click', () => this.showReportModal());
    document.getElementById('setup-trading').addEventListener('click', () => this.showView('trading-view'));
    
    document.querySelectorAll('.currency-tab').forEach(tab => {
      tab.addEventListener('click', () => this.selectCurrency(tab.dataset.currency));
    });

    document.querySelectorAll('.balance-chip').forEach(chip => {
      chip.addEventListener('click', () => this.selectCurrency(chip.dataset.curr));
    });

    document.querySelectorAll('.service-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const service = btn.dataset.service;
        switch(service) {
          case 'airtime': this.showView('airtime-view'); break;
          case 'data': this.showView('data-view'); break;
          case 'transfer': this.showView('transfer-view'); break;
          case 'bills': this.showView('bills-view'); break;
          case 'savings': this.showView('savings-view'); break;
          case 'loans': this.showView('loans-view'); break;
          case 'invest': this.showView('invest-view'); break;
          case 'crypto': this.showView('crypto-view'); break;
          case 'currency': this.showView('currency-view'); break;
          case 'indices': this.showView('indices-view'); this.renderIndices(); break;
          case 'links': this.showView('connections-view'); this.renderConnections(); break;
          case 'pay': this.showView('payment-view'); this.renderPaymentMethods(); break;
          case 'history': this.showView('history-view'); break;
          case 'exchange': this.showView('currency-view'); break;
          case 'profile': this.showView('profile-view'); break;
        }
      });
    });

    document.querySelectorAll('.back-btn').forEach(btn => {
      btn.addEventListener('click', () => this.showDashboard());
    });

    // Notifications view back button
    const notifBack = document.getElementById('back-from-notifications');
    if (notifBack) notifBack.addEventListener('click', () => this.showDashboard());

    // AI Chat button
    const aiChatBtn = document.getElementById('ai-chat-btn');
    if (aiChatBtn) aiChatBtn.addEventListener('click', () => this.showAiChat());

    // AI Chat popup close
    const aiChatClose = document.getElementById('ai-chat-close');
    if (aiChatClose) aiChatClose.addEventListener('click', () => this.hideAiChat());

    // AI Chat send
    const aiChatSend = document.getElementById('ai-chat-send');
    if (aiChatSend) aiChatSend.addEventListener('click', () => this.sendAiMessage());
    const aiChatInput = document.getElementById('ai-chat-input');
    if (aiChatInput) aiChatInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') this.sendAiMessage(); });

    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        this.showView(item.dataset.view);
      });
    });

    document.getElementById('view-all-transactions').addEventListener('click', () => this.showView('history-view'));
    // Notifications navigation
    const notifBtn = document.getElementById('notification-btn');
    if (notifBtn) notifBtn.addEventListener('click', () => this.showView('notifications-view'));
    // Login/Signup navigation
    const loginNav = document.getElementById('login-nav');
    const signupNav = document.getElementById('signup-nav');
    if (loginNav) loginNav.addEventListener('click', () => this.showLoginView());
    if (signupNav) signupNav.addEventListener('click', () => this.showSignupView());
    // Auth view toggles
    const toSignup = document.getElementById('to-signup');
    if (toSignup) toSignup.addEventListener('click', (e) => { e.preventDefault(); this.showSignupView(); });
    const toLogin = document.getElementById('to-login');
    if (toLogin) toLogin.addEventListener('click', (e) => { e.preventDefault(); this.showLoginView(); });

    // Skip buttons - continue as guest
    const skipLogin = document.getElementById('skip-login');
    if (skipLogin) skipLogin.addEventListener('click', (e) => { e.preventDefault(); this.skipToDashboard(); });
    const skipSignup = document.getElementById('skip-signup');
    if (skipSignup) skipSignup.addEventListener('click', (e) => { e.preventDefault(); this.skipToDashboard(); });

    // Back from login/signup
    const backLogin = document.getElementById('back-from-login');
    if (backLogin) backLogin.addEventListener('click', () => this.skipToDashboard());
    const backSignup = document.getElementById('back-from-signup');
    if (backSignup) backSignup.addEventListener('click', () => this.skipToDashboard());

    // Back from notifications
    const backNotif = document.getElementById('back-from-notifications');
    if (backNotif) backNotif.addEventListener('click', () => this.showDashboard());

    // Login/Signup actions
    const loginSubmit = document.getElementById('login-submit');
    const loginGoogle = document.getElementById('login-google');
    const signupSubmit = document.getElementById('signup-submit');
    const signupGoogle = document.getElementById('signup-google');
    if (loginSubmit) loginSubmit.addEventListener('click', () => this.loginWithPhone());
    if (loginGoogle) loginGoogle.addEventListener('click', () => this.googleSignIn('login'));
    if (signupSubmit) signupSubmit.addEventListener('click', () => this.signupWithPhone());
    if (signupGoogle) signupGoogle.addEventListener('click', () => this.googleSignIn('signup'));
    document.getElementById('confirm-transfer-btn').addEventListener('click', () => this.processTransfer());
    document.getElementById('buy-airtime-btn').addEventListener('click', () => this.buyAirtime());
    document.getElementById('buy-data-btn').addEventListener('click', () => this.buyData());
    document.getElementById('pay-bill-btn').addEventListener('click', () => this.payBill());
    document.getElementById('fund-wallet-btn').addEventListener('click', () => this.fundWallet());
    document.getElementById('apply-loan-btn').addEventListener('click', () => this.applyLoan());
    document.getElementById('execute-conversion').addEventListener('click', () => this.executeConversion());
    document.getElementById('swap-currency').addEventListener('click', () => this.swapCurrencies());
    document.getElementById('update-allocation').addEventListener('click', () => this.updateTradingAllocation());
    document.getElementById('sync-trades').addEventListener('click', () => this.syncTrades());
    document.getElementById('open-liquidation').addEventListener('click', () => this.showView('liquidation-view'));
    document.getElementById('create-goal-btn').addEventListener('click', () => this.createSavingsGoal());
    document.getElementById('add-goal-btn').addEventListener('click', () => this.toggleGoalForm());
    document.getElementById('submit-dispute').addEventListener('click', () => this.submitDispute());
    // Transaction report submission
    const txReportBtn = document.getElementById('submit-transaction-report');
    if (txReportBtn) txReportBtn.addEventListener('click', () => this.submitTransactionReport());
    document.getElementById('cancel-dispute').addEventListener('click', () => this.hideModal('report-modal'));
    document.getElementById('close-tx-modal').addEventListener('click', () => this.hideModal('tx-actions-modal'));
    document.getElementById('halt-tx-btn').addEventListener('click', () => this.haltTransaction());
    document.getElementById('report-tx-btn').addEventListener('click', () => this.showReportModal());

    document.getElementById('add-card-btn').addEventListener('click', () => {
      document.getElementById('add-card-modal').classList.remove('hidden');
    });
    document.getElementById('add-wallet-btn').addEventListener('click', () => {
      document.getElementById('add-wallet-modal').classList.remove('hidden');
    });
    document.getElementById('cancel-add-card').addEventListener('click', () => {
      document.getElementById('add-card-modal').classList.add('hidden');
      this.clearCardForm();
    });
    document.getElementById('cancel-add-wallet').addEventListener('click', () => {
      document.getElementById('add-wallet-modal').classList.add('hidden');
      this.clearWalletForm();
    });
    document.getElementById('confirm-add-card').addEventListener('click', () => this.addCard());
    document.getElementById('confirm-add-wallet').addEventListener('click', () => this.addLinkedWallet());

    document.querySelectorAll('.network-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.network-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    document.querySelectorAll('.category-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.showBillForm(btn.dataset.category);
      });
    });

    document.querySelectorAll('.invest-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.invest-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.showInvestContent(tab.dataset.invest);
      });
    });

    document.querySelectorAll('.invest-btn').forEach(btn => {
      btn.addEventListener('click', () => this.openInvestmentModal(btn.dataset.investBtn));
    });

    document.querySelectorAll('.liquidate-btn').forEach(btn => {
      btn.addEventListener('click', () => this.liquidateInvestment(btn.dataset.invest));
    });

    document.querySelectorAll('.crypto-action-btn').forEach(btn => {
      btn.addEventListener('click', () => this.handleCryptoAction(btn.dataset.cryptoAction));
    });

    document.querySelectorAll('.quick-amount-btn').forEach(btn => {
      btn.addEventListener('click', () => document.getElementById('airtime-amount').value = btn.dataset.amount);
    });

    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.renderTransactions(tab.dataset.filter);
      });
    });

    document.querySelectorAll('.currency-select').forEach(sel => {
      if (sel.id !== 'convert-from' && sel.id !== 'convert-to') return;
      sel.addEventListener('change', () => this.updateConversionRates());
    });

    document.getElementById('convert-from').addEventListener('change', () => this.updateConversionRates());
    document.getElementById('convert-to').addEventListener('change', () => this.updateConversionRates());
    document.getElementById('convert-amount').addEventListener('input', () => this.convertCurrency());

    document.getElementById('transfer-currency').addEventListener('change', (e) => this.updateTransferCurrency(e.target.value));
    document.getElementById('fund-currency').addEventListener('change', (e) => this.updateFundCurrency(e.target.value));

    document.getElementById('mt5-slider').addEventListener('input', (e) => this.updateSliderDisplay('mt5', e.target.value));
    document.getElementById('other-slider').addEventListener('input', (e) => this.updateSliderDisplay('other', e.target.value));

    document.getElementById('modal-cancel').addEventListener('click', () => this.closeModal());
    document.getElementById('modal-confirm').addEventListener('click', () => this.confirmTransaction());

    document.getElementById('recipient-account').addEventListener('input', (e) => this.lookupAccount(e.target.value));

    document.querySelectorAll('.convert-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.convert-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const convertType = tab.dataset.convert;
        document.getElementById('convert-fiat-crypto').classList.toggle('hidden', convertType !== 'fiat-to-crypto');
        document.getElementById('convert-crypto-fiat').classList.toggle('hidden', convertType !== 'crypto-to-fiat');
        this.updateConvertPreview();
      });
    });

    document.getElementById('convert-from-currency').addEventListener('change', () => {
      this.updateConvertFiatBalance();
      this.updateConvertPreview();
    });
    document.getElementById('convert-to-crypto').addEventListener('change', () => this.updateConvertPreview());
    document.getElementById('convert-fiat-amount').addEventListener('input', () => this.updateConvertPreview());
    document.getElementById('convert-crypto-amount').addEventListener('input', () => this.updateConvertPreview());
    document.getElementById('convert-from-crypto').addEventListener('change', () => {
      this.updateConvertCryptoBalance();
      this.updateConvertPreview();
    });
    document.getElementById('convert-to-fiat').addEventListener('change', () => this.updateConvertPreview());

    document.getElementById('cancel-convert-fiat').addEventListener('click', () => {
      document.getElementById('crypto-convert-modal').classList.add('hidden');
    });
    document.getElementById('cancel-convert-crypto').addEventListener('click', () => {
      document.getElementById('crypto-convert-modal').classList.add('hidden');
    });
    document.getElementById('confirm-convert-fiat').addEventListener('click', () => this.executeFiatToCrypto());
    document.getElementById('confirm-convert-crypto').addEventListener('click', () => this.executeCryptoToFiat());
  }

  showView(viewId) {
    const views = ['dashboard-view', 'transfer-view', 'airtime-view', 'data-view', 'bills-view', 'notifications-view',
                   'savings-view', 'loans-view', 'history-view', 'profile-view', 'fund-view',
                   'currency-view', 'invest-view', 'crypto-view', 'trading-view', 'liquidation-view', 
                   'indices-view', 'connections-view', 'payment-view'];
    views.forEach(id => document.getElementById(id).classList.add('hidden'));
    document.getElementById(viewId).classList.remove('hidden');
    
    if (viewId === 'history-view') this.renderTransactions('all');
    if (viewId === 'savings-view') this.renderSavingsGoals();
    if (viewId === 'loans-view') this.renderLoans();
    if (viewId === 'invest-view') this.renderInvestments();
    if (viewId === 'crypto-view') this.renderCryptoWallets();
    if (viewId === 'trading-view') this.updateTradingDisplay();
    if (viewId === 'currency-view') this.updateCurrencyExchange();
    if (viewId === 'liquidation-view') this.renderLiquidationList();
    if (viewId === 'notifications-view') this.renderNotifications();
    if (viewId === 'indices-view') this.renderIndices();
    if (viewId === 'connections-view') this.renderConnections();
    if (viewId === 'payment-view') this.renderPaymentMethods();
  }

  showDashboard() {
    this.showView('dashboard-view');
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.view === 'dashboard-view');
    });
  }

  selectCurrency(curr) {
    if (curr === 'CRYPTO') {
      this.currentCurrency = 'CRYPTO';
      this.showView('crypto-view');
      return;
    }
    
    this.currentCurrency = curr;
    document.querySelectorAll('.currency-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.currency === curr);
    });
    
    this.updateCurrencyUI();
    this.updateMiniBalances();
  }

  updateCurrencyUI() {
    const curr = this.currentCurrency;
    const symbols = { NGN: '₦', USD: '$', GBP: '£', EUR: '€' };
    const labels = { NGN: 'Total NGN Balance', USD: 'Total USD Balance', GBP: 'Total GBP Balance', EUR: 'Total EUR Balance' };
    
    document.getElementById('balance-symbol').textContent = symbols[curr] || curr;
    document.getElementById('current-currency-label').textContent = labels[curr] || 'Balance';
    
    if (this.balanceHidden) {
      document.getElementById('balance-amount').textContent = '*****';
    } else {
      document.getElementById('balance-amount').textContent = this.formatBalance(this.balances[curr] || 0);
    }
    
    const inNaira = this.toNaira(this.balances[curr] || 0, curr);
    document.getElementById('balance-in-naira').textContent = curr === 'NGN' ? '' : `≈ ₦${this.formatBalance(inNaira)}`;
  }

  updateMiniBalances() {
    document.getElementById('mini-ngn').textContent = '₦' + this.formatBalance(this.balances.NGN);
    document.getElementById('mini-usd').textContent = '$' + this.formatBalance(this.balances.USD);
    document.getElementById('mini-gbp').textContent = '£' + this.formatBalance(this.balances.GBP);
    document.getElementById('mini-eur').textContent = '€' + this.formatBalance(this.balances.EUR);
  }

  formatBalance(amount) {
    return amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  formatMoney(amount, currency = 'NGN') {
    return amount.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  toNaira(amount, fromCurrency) {
    if (fromCurrency === 'NGN') return amount;
    return amount * this.exchangeRates[fromCurrency];
  }

  fromNaira(amount, toCurrency) {
    if (toCurrency === 'NGN') return amount;
    return amount / this.exchangeRates[toCurrency];
  }

  toggleBalance() {
    this.balanceHidden = !this.balanceHidden;
    const balanceEl = document.getElementById('balance-amount');
    balanceEl.textContent = this.balanceHidden ? '*****' : this.formatBalance(this.balances[this.currentCurrency] || 0);
    const eyeIcon = document.getElementById('eye-icon');
    if (this.balanceHidden) {
      eyeIcon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><line x1="1" y1="1" x2="23" y2="23"/>';
    } else {
      eyeIcon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
    }
  }

  updateUI() {
    this.updateCurrencyUI();
    this.updateMiniBalances();
    document.getElementById('user-name').textContent = this.userName;
    document.getElementById('profile-name').textContent = this.userName;
    document.getElementById('user-avatar').textContent = this.userName.charAt(0).toUpperCase();
    document.getElementById('savings-balance').textContent = this.formatMoney(this.getTotalSavings());
    document.getElementById('loan-limit').textContent = this.formatMoney(50000);
    document.getElementById('investment-balance').textContent = this.formatMoney(this.getTotalInvestments());
    document.getElementById('portfolio-value').textContent = this.formatMoney(this.getTotalInvestments());
    this.updateTradingDisplay();
    this.renderPendingTransactions();
  }

  showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  showModal(title, bodyContent) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyContent;
    document.getElementById('confirm-modal').classList.remove('hidden');
  }

  closeModal() {
    document.getElementById('confirm-modal').classList.add('hidden');
    this.pendingTransaction = null;
  }

  hideModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
  }

  showReportModal() {
    document.getElementById('report-modal').classList.remove('hidden');
  }

  updateTransferCurrency(curr) {
    const symbols = { NGN: '₦', USD: '$', GBP: '£', EUR: '€' };
    document.getElementById('transfer-currency-prefix').textContent = symbols[curr];
    const fee = curr === 'NGN' ? '₦10.00' : `${symbols[curr]}0.50`;
    document.getElementById('transfer-fee-note').textContent = `Transfer fee: ${fee}`;
  }

  updateFundCurrency(curr) {
    const symbols = { NGN: '₦', USD: '$', GBP: '£', EUR: '€' };
    document.getElementById('fund-currency-prefix').textContent = symbols[curr];
  }

  processTransfer() {
    const currency = document.getElementById('transfer-currency').value;
    const account = document.getElementById('recipient-account').value;
    const bank = document.getElementById('select-bank').value;
    const amount = parseFloat(document.getElementById('transfer-amount').value);
    const remark = document.getElementById('transfer-remark').value;

    if (!account || account.length < 8) {
      this.showToast('Please enter a valid account number', 'error');
      return;
    }
    if (!amount || amount < 1) {
      this.showToast('Minimum transfer is 1 unit', 'error');
      return;
    }
    if (amount > this.balances[currency]) {
      this.showToast('Insufficient balance', 'error');
      return;
    }

    const symbols = { NGN: '₦', USD: '$', GBP: '£', EUR: '€' };
    const fee = currency === 'NGN' ? 10 : 0.50;
    
    this.showModal('Confirm Transfer', `
      <div class="modal-detail"><span>Currency</span><span>${currency}</span></div>
      <div class="modal-detail"><span>Recipient</span><span>${account}</span></div>
      <div class="modal-detail"><span>Bank</span><span>${bank || 'Opay'}</span></div>
      <div class="modal-detail"><span>Amount</span><span>${symbols[currency]}${this.formatBalance(amount)}</span></div>
      <div class="modal-detail"><span>Fee</span><span>${symbols[currency]}${this.formatBalance(fee)}</span></div>
      <div class="modal-detail" style="font-weight: bold;"><span>Total</span><span>${symbols[currency]}${this.formatBalance(amount + fee)}</span></div>
    `);
    
    this.pendingTransaction = { type: 'transfer', currency, account, bank, amount, remark, fee };
  }

  fundWallet() {
    const currency = document.getElementById('fund-currency').value;
    const amount = parseFloat(document.getElementById('fund-amount').value);
    const method = document.querySelector('input[name="payment"]:checked').value;

    if (!amount || amount < 1) {
      this.showToast('Minimum funding is 1 unit', 'error');
      return;
    }

    const symbols = { NGN: '₦', USD: '$', GBP: '£', EUR: '€' };
    
    this.showModal('Confirm Funding', `
      <div class="modal-detail"><span>Currency</span><span>${currency}</span></div>
      <div class="modal-detail"><span>Amount</span><span>${symbols[currency]}${this.formatBalance(amount)}</span></div>
      <div class="modal-detail"><span>Method</span><span>${method === 'card' ? 'Card' : 'Bank Transfer'}</span></div>
    `);
    
    this.pendingTransaction = { type: 'fund', currency, amount, method };
  }

  executeConversion() {
    const from = document.getElementById('convert-from').value;
    const to = document.getElementById('convert-to').value;
    const amount = parseFloat(document.getElementById('convert-amount').value);

    if (!amount || amount <= 0) {
      this.showToast('Please enter a valid amount', 'error');
      return;
    }
    if (amount > this.balances[from]) {
      this.showToast(`Insufficient ${from} balance`, 'error');
      return;
    }
    if (from === to) {
      this.showToast('Select different currencies', 'error');
      return;
    }

    const result = this.convert(from, to, amount);
    const symbols = { NGN: '₦', USD: '$', GBP: '£', EUR: '€' };

    this.showModal('Confirm Conversion', `
      <div class="modal-detail"><span>From</span><span>${symbols[from]}${this.formatBalance(amount)} ${from}</span></div>
      <div class="modal-detail"><span>To</span><span>${symbols[to]}${this.formatBalance(result)} ${to}</span></div>
      <div class="modal-detail"><span>Fee (0.5%)</span><span>${symbols[from]}${this.formatBalance(amount * 0.005)}</span></div>
    `);

    this.pendingTransaction = { type: 'conversion', from, to, amount, result, fee: amount * 0.005 };
  }

  convert(from, to, amount) {
    const fromRate = this.exchangeRates[from];
    const toRate = this.exchangeRates[to];
    const nairaValue = from === 'NGN' ? amount : (amount * fromRate);
    const result = to === 'NGN' ? nairaValue : (nairaValue / toRate);
    return result * 0.995;
  }

  swapCurrencies() {
    const from = document.getElementById('convert-from');
    const to = document.getElementById('convert-to');
    const temp = from.value;
    from.value = to.value;
    to.value = temp;
    this.updateConversionRates();
  }

  updateConversionRates() {
    const from = document.getElementById('convert-from').value;
    const to = document.getElementById('convert-to').value;
    const fromBal = this.balances[from] || 0;
    const toBal = this.balances[to] || 0;
    
    document.getElementById('from-balance').textContent = `Available: ${this.formatBalance(fromBal)} ${from}`;
    document.getElementById('to-balance').textContent = `Available: ${this.formatBalance(toBal)} ${to}`;
    
    const rate = this.exchangeRates[to] / this.exchangeRates[from];
    document.getElementById('conversion-rate-display').textContent = `1 ${from} = ${rate.toFixed(4)} ${to}`;
    this.convertCurrency();
  }

  convertCurrency() {
    const from = document.getElementById('convert-from').value;
    const to = document.getElementById('convert-to').value;
    const amount = parseFloat(document.getElementById('convert-amount').value) || 0;
    const result = this.convert(from, to, amount);
    document.getElementById('converted-result').value = this.formatBalance(result);
  }

  updateCurrencyExchange() {
    document.getElementById('ex-ngn').textContent = '₦' + this.formatBalance(this.balances.NGN);
    document.getElementById('ex-usd').textContent = '$' + this.formatBalance(this.balances.USD);
    document.getElementById('ex-gbp').textContent = '£' + this.formatBalance(this.balances.GBP);
    document.getElementById('ex-eur').textContent = '€' + this.formatBalance(this.balances.EUR);
    this.updateConversionRates();
  }

  confirmTransaction() {
    if (!this.pendingTransaction) return;
    
    const tx = this.pendingTransaction;
    const symbols = { NGN: '₦', USD: '$', GBP: '£', EUR: '€' };
    const ref = 'TX' + Date.now();

    if (tx.type === 'transfer') {
      this.balances[tx.currency] -= (tx.amount + tx.fee);
      this.addTransaction({
        id: ref, type: 'debit', currency: tx.currency,
        title: `Transfer to ${tx.account}`,
        subtitle: tx.bank || 'Opay',
        amount: tx.amount + tx.fee, status: 'success'
      });
      this.showToast(`Transferred ${symbols[tx.currency]}${this.formatBalance(tx.amount)} successfully`);
    } else if (tx.type === 'fund') {
      this.balances[tx.currency] += tx.amount;
      this.addTransaction({
        id: ref, type: 'credit', currency: tx.currency,
        title: 'Wallet Funding',
        subtitle: tx.method === 'card' ? 'Card' : 'Bank Transfer',
        amount: tx.amount, status: 'success'
      });
      this.showToast(`Funded with ${symbols[tx.currency]}${this.formatBalance(tx.amount)}`);
    } else if (tx.type === 'conversion') {
      this.balances[tx.from] -= (tx.amount + tx.fee);
      this.balances[tx.to] += tx.result;
      this.addTransaction({
        id: ref, type: 'debit', currency: tx.from,
        title: `Convert to ${tx.to}`,
        subtitle: `${symbols[tx.from]}${this.formatBalance(tx.amount)} → ${symbols[tx.to]}${this.formatBalance(tx.result)}`,
        amount: tx.amount + tx.fee, status: 'success'
      });
      this.addTransaction({
        id: ref + 'R', type: 'credit', currency: tx.to,
        title: `Convert from ${tx.from}`,
        subtitle: 'Currency Conversion',
        amount: tx.result, status: 'success'
      });
      this.showToast(`Converted ${symbols[tx.from]}${this.formatBalance(tx.amount)} to ${symbols[tx.to]}${this.formatBalance(tx.result)}`);
    } else if (tx.type === 'airtime') {
      this.balances.NGN -= tx.amount;
      this.addTransaction({
        id: ref, type: 'debit', currency: 'NGN',
        title: 'Airtime Purchase',
        subtitle: `${tx.network.toUpperCase()} - ${tx.phone}`,
        amount: tx.amount, status: 'success'
      });
      this.showToast('Airtime purchased successfully');
    } else if (tx.type === 'data') {
      this.balances.NGN -= tx.amount;
      this.addTransaction({
        id: ref, type: 'debit', currency: 'NGN',
        title: 'Data Purchase',
        subtitle: `${tx.network.toUpperCase()} - ${tx.phone}`,
        amount: tx.amount, status: 'success'
      });
      this.showToast('Data purchased successfully');
    } else if (tx.type === 'bill') {
      this.balances.NGN -= tx.amount;
      this.addTransaction({
        id: ref, type: 'debit', currency: 'NGN',
        title: `${tx.category} Payment`,
        subtitle: tx.reference,
        amount: tx.amount, status: 'success'
      });
      this.showToast('Bill payment successful');
    } else if (tx.type === 'investment') {
      this.balances.NGN -= tx.amount;
      this.investments.push({
        id: ref, name: tx.name, type: tx.investType,
        amount: tx.amount, units: tx.units || 1,
        purchasePrice: tx.amount, date: new Date()
      });
      this.addTransaction({
        id: ref, type: 'debit', currency: 'NGN',
        title: `Invested in ${tx.name}`,
        subtitle: tx.investType,
        amount: tx.amount, status: 'success'
      });
      this.showToast(`Invested ₦${this.formatBalance(tx.amount)} in ${tx.name}`);
    } else if (tx.type === 'liquidation') {
      const nairaValue = this.toNaira(tx.amount, tx.currency);
      this.balances[tx.currency] += tx.amount;
      this.balances.NGN -= nairaValue;
      this.investments = this.investments.filter(i => i.id !== tx.investId);
      this.addTransaction({
        id: ref, type: 'credit', currency: tx.currency,
        title: `Liquidated: ${tx.investName}`,
        subtitle: `Converted to ${tx.currency}`,
        amount: tx.amount, status: 'success'
      });
      this.showToast(`Liquidated ${tx.investName} to ${tx.currency}`);
    } else if (tx.type === 'crypto-buy') {
      const nairaValue = tx.cryptoAmount * this.cryptoPrices[tx.crypto] * this.exchangeRates.USD;
      if (nairaValue > this.balances.NGN) {
        this.showToast('Insufficient NGN balance', 'error');
        this.pendingTransaction = null;
        this.closeModal();
        return;
      }
      this.balances.NGN -= nairaValue;
      this.cryptoBalances[tx.crypto] = (this.cryptoBalances[tx.crypto] || 0) + tx.cryptoAmount;
      this.addTransaction({
        id: ref, type: 'debit', currency: 'NGN',
        title: `Buy ${tx.crypto.toUpperCase()}`,
        subtitle: `${tx.cryptoAmount} ${tx.crypto.toUpperCase()}`,
        amount: nairaValue, status: 'success'
      });
      this.showToast(`Purchased ${tx.cryptoAmount} ${tx.crypto.toUpperCase()}`);
    } else if (tx.type === 'crypto-sell') {
      const nairaValue = tx.cryptoAmount * this.cryptoPrices[tx.crypto] * this.exchangeRates.USD;
      this.cryptoBalances[tx.crypto] -= tx.cryptoAmount;
      this.balances.NGN += nairaValue;
      this.addTransaction({
        id: ref, type: 'credit', currency: 'NGN',
        title: `Sell ${tx.crypto.toUpperCase()}`,
        subtitle: `${tx.cryptoAmount} ${tx.crypto.toUpperCase()}`,
        amount: nairaValue, status: 'success'
      });
      this.showToast(`Sold for ₦${this.formatBalance(nairaValue)}`);
    } else if (tx.type === 'trade-profit') {
      this.balances.USD += tx.amount;
      this.totalProfit += tx.amount;
      this.addTransaction({
        id: ref, type: 'credit', currency: 'USD',
        title: `Trading Profit`,
        subtitle: tx.platform,
        amount: tx.amount, status: 'success'
      });
      this.showToast(`Profit of $${this.formatBalance(tx.amount)} added`);
    } else if (tx.type === 'trade-loss') {
      this.balances.USD -= tx.amount;
      this.totalLoss += tx.amount;
      this.addTransaction({
        id: ref, type: 'debit', currency: 'USD',
        title: `Trading Loss`,
        subtitle: tx.platform,
        amount: tx.amount, status: 'success'
      });
      this.showToast(`Loss of $${this.formatBalance(tx.amount)} deducted`);
    }

    this.pendingTransaction = null;
    this.closeModal();
    this.updateUI();
    this.updateMiniBalances();
    this.renderTransactions();
  }

  addTransaction(tx) {
    this.transactions.unshift({ ...tx, date: new Date() });
  }

  buyAirtime() {
    const network = document.querySelector('.network-btn.active')?.dataset.network || 'mtn';
    const phone = document.getElementById('airtime-phone').value;
    const amount = parseFloat(document.getElementById('airtime-amount').value);

    if (!phone || phone.length < 10) {
      this.showToast('Please enter a valid phone number', 'error');
      return;
    }
    if (!amount || amount < 50) {
      this.showToast('Minimum airtime is ₦50', 'error');
      return;
    }
    if (amount > this.balances.NGN) {
      this.showToast('Insufficient NGN balance', 'error');
      return;
    }

    this.showModal('Confirm Purchase', `
      <div class="modal-detail"><span>Network</span><span>${network.toUpperCase()}</span></div>
      <div class="modal-detail"><span>Phone</span><span>${phone}</span></div>
      <div class="modal-detail"><span>Amount</span><span>₦${this.formatBalance(amount)}</span></div>
    `);
    
    this.pendingTransaction = { type: 'airtime', network, phone, amount };
  }

  buyData() {
    const network = document.querySelector('.network-btn.active')?.dataset.network || 'mtn';
    const phone = document.getElementById('data-phone').value;
    const planSelect = document.getElementById('data-plan-select');
    const selectedOption = planSelect.options[planSelect.selectedIndex];
    
    if (!phone || phone.length < 10) {
      this.showToast('Please enter a valid phone number', 'error');
      return;
    }
    if (!selectedOption || !selectedOption.value) {
      this.showToast('Please select a data plan', 'error');
      return;
    }

    const amount = parseFloat(selectedOption.dataset.amount);
    if (amount > this.balances.NGN) {
      this.showToast('Insufficient NGN balance', 'error');
      return;
    }

    this.showModal('Confirm Purchase', `
      <div class="modal-detail"><span>Network</span><span>${network.toUpperCase()}</span></div>
      <div class="modal-detail"><span>Phone</span><span>${phone}</span></div>
      <div class="modal-detail"><span>Plan</span><span>${selectedOption.dataset.size}</span></div>
      <div class="modal-detail"><span>Amount</span><span>₦${this.formatBalance(amount)}</span></div>
    `);
    
    this.pendingTransaction = { type: 'data', network, phone, amount };
  }

  payBill() {
    const amount = parseFloat(document.getElementById('electricity-amount').value) || 0;
    
    if (!amount || amount < 500) {
      this.showToast('Minimum bill payment is ₦500', 'error');
      return;
    }
    if (amount > this.balances.NGN) {
      this.showToast('Insufficient NGN balance', 'error');
      return;
    }

    this.showModal('Confirm Payment', `
      <div class="modal-detail"><span>Type</span><span>Electricity</span></div>
      <div class="modal-detail"><span>Amount</span><span>₦${this.formatBalance(amount)}</span></div>
    `);
    
    this.pendingTransaction = { type: 'bill', category: 'Electricity', reference: 'Meter Payment', amount };
  }

  showBillForm(category) {
    document.getElementById('electricity-form').classList.add('hidden');
    document.getElementById('tv-form').classList.add('hidden');
    if (category === 'electricity') document.getElementById('electricity-form').classList.remove('hidden');
    if (category === 'tv') document.getElementById('tv-form').classList.remove('hidden');
  }

  applyLoan() {
    const amount = parseFloat(document.getElementById('loan-amount').value);
    if (!amount || amount < 1000) {
      this.showToast('Minimum loan is ₦1,000', 'error');
      return;
    }
    if (amount > 50000) {
      this.showToast('Maximum loan is ₦50,000', 'error');
      return;
    }

    this.balances.NGN += amount;
    this.activeLoans.push({
      id: Date.now(), amount, interest: amount * 0.015,
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    });
    
    this.addTransaction({
      id: 'LN' + Date.now(), type: 'credit', currency: 'NGN',
      title: 'Loan Received',
      subtitle: 'Prime Wallet Loan',
      amount, status: 'success'
    });

    this.showToast(`Loan of ₦${this.formatBalance(amount)} approved!`);
    this.updateUI();
    this.renderLoans();
    this.renderTransactions();
  }

  renderLoans() {
    const container = document.getElementById('loans-list');
    if (this.activeLoans.length === 0) {
      container.innerHTML = '<div class="empty-loans"><p>No active loans</p></div>';
      return;
    }
    container.innerHTML = this.activeLoans.map(loan => `
      <div class="loan-item">
        <div class="loan-header">
          <span class="loan-amount">₦${this.formatBalance(loan.amount)}</span>
          <span class="loan-status active">ACTIVE</span>
        </div>
        <div class="loan-details">
          <span>Repay: ₦${this.formatBalance(loan.amount + loan.interest)}</span>
          <span>Due: ${new Date(loan.dueDate).toLocaleDateString()}</span>
        </div>
      </div>
    `).join('');
  }

  createSavingsGoal() {
    const name = document.getElementById('goal-name').value;
    const targetAmount = parseFloat(document.getElementById('goal-amount').value);
    const targetDate = document.getElementById('goal-date').value;

    if (!name || !targetAmount || targetAmount < 1000) {
      this.showToast('Please fill all fields correctly', 'error');
      return;
    }

    this.savingsGoals.push({ id: Date.now(), name, targetAmount, targetDate, currentAmount: 0 });
    document.getElementById('goal-name').value = '';
    document.getElementById('goal-amount').value = '';
    document.getElementById('goal-date').value = '';
    this.toggleGoalForm();
    this.renderSavingsGoals();
    this.showToast('Savings goal created!');
  }

  toggleGoalForm() {
    const form = document.getElementById('create-goal-form');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
  }

  renderSavingsGoals() {
    const container = document.getElementById('goals-list');
    if (this.savingsGoals.length === 0) {
      container.innerHTML = '<div class="empty-goals"><p>No savings goals yet</p></div>';
      return;
    }
    container.innerHTML = this.savingsGoals.map(goal => `
      <div class="goal-item">
        <div class="goal-header">
          <span class="goal-name">${goal.name}</span>
          <span class="goal-progress">${Math.round((goal.currentAmount / goal.targetAmount) * 100)}%</span>
        </div>
        <div class="goal-progress-bar">
          <div class="goal-progress-fill" style="width: ${Math.min((goal.currentAmount / goal.targetAmount) * 100, 100)}%"></div>
        </div>
        <div class="goal-amounts">
          <span class="current">₦${this.formatBalance(goal.currentAmount)}</span>
          <span class="target">₦${this.formatBalance(goal.targetAmount)}</span>
        </div>
      </div>
    `).join('');
  }

  getTotalSavings() {
    return this.savingsGoals.reduce((sum, g) => sum + g.currentAmount, 0);
  }

  getTotalInvestments() {
    return this.investments.reduce((sum, i) => sum + i.amount, 0);
  }

  showInvestContent(type) {
    document.querySelectorAll('.invest-content').forEach(el => el.classList.add('hidden'));
    document.getElementById(`${type}-content`).classList.remove('hidden');
  }

  openInvestmentModal(investType) {
    const investData = this.getInvestmentData(investType);
    
    this.showModal(`Invest in ${investData.name}`, `
      <div class="modal-detail"><span>Product</span><span>${investData.name}</span></div>
      <div class="modal-detail"><span>Type</span><span>${investData.type}</span></div>
      <div class="modal-detail"><span>Return</span><span>${investData.return}</span></div>
      <div class="form-group" style="margin-top: 16px;">
        <label>Amount (NGN)</label>
        <input type="number" id="invest-amount" placeholder="Enter amount" min="${investData.min}">
      </div>
    `);

    document.getElementById('modal-confirm').onclick = () => {
      const amount = parseFloat(document.getElementById('invest-amount').value);
      if (!amount || amount < investData.min) {
        this.showToast(`Minimum is ₦${this.formatBalance(investData.min)}`, 'error');
        return;
      }
      if (amount > this.balances.NGN) {
        this.showToast('Insufficient NGN balance', 'error');
        return;
      }
      this.pendingTransaction = { type: 'investment', name: investData.name, investType: investData.type, amount };
      this.confirmTransaction();
    };
  }

  getInvestmentData(type) {
    const data = {
      agr: { name: 'Anchor Growth Fund', type: 'Mutual Fund', return: '+18.5%', min: 5000 },
      bfi: { name: 'Benchmark Fixed Income', type: 'Mutual Fund', return: '+12.3%', min: 1000 },
      aapl: { name: 'Apple Inc.', type: 'Stock', return: '+2.3%', min: 1000, priceUsd: 178.50 },
      msft: { name: 'Microsoft', type: 'Stock', return: '+1.5%', min: 1000, priceUsd: 378.90 },
      '91d': { name: '91-Day Treasury Bill', type: 'Treasury', return: '+8.5%', min: 10000 },
      '365d': { name: '364-Day Treasury Bill', type: 'Treasury', return: '+10.8%', min: 10000 }
    };
    return data[type] || { name: 'Unknown', type: 'Investment', return: 'N/A', min: 1000 };
  }

  renderInvestments() {
    const container = document.getElementById('investments-list');
    const totalInvested = this.getTotalInvestments();
    const returns = totalInvested * 0.1;
    
    document.getElementById('investment-balance').textContent = this.formatMoney(totalInvested);
    document.getElementById('total-returns').textContent = '+₦' + this.formatBalance(returns);

    if (this.investments.length === 0) {
      container.innerHTML = '<div class="empty-investments"><p>No investments yet</p></div>';
      return;
    }

    container.innerHTML = this.investments.map(inv => `
      <div class="investment-holding">
        <div class="holding-icon">${inv.name.substring(0, 2).toUpperCase()}</div>
        <div class="holding-info">
          <div class="holding-name">${inv.name}</div>
          <div class="holding-units">${inv.type}</div>
        </div>
        <div class="holding-value">
          <div class="holding-amount">₦${this.formatBalance(inv.amount)}</div>
          <div class="holding-return">+${(Math.random() * 15).toFixed(2)}%</div>
        </div>
      </div>
    `).join('');
  }

  renderLiquidationList() {
    const container = document.getElementById('liquidate-list');
    document.getElementById('portfolio-value').textContent = this.formatMoney(this.getTotalInvestments());

    if (this.investments.length === 0) {
      container.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: 20px;">No investments to liquidate</p>';
      return;
    }

    container.innerHTML = this.investments.map(inv => `
      <div class="investment-liquidate-item">
        <div class="inv-header">
          <span class="inv-name">${inv.name}</span>
          <span class="inv-value">₦${this.formatBalance(inv.amount)}</span>
        </div>
        <div class="inv-details">
          <span>Type: ${inv.type}</span>
          <span>Units: ${inv.units}</span>
        </div>
        <div class="inv-actions">
          <input type="number" placeholder="Amount" class="liquidate-amount-input" id="liq-amount-${inv.id}">
          <select class="liquidate-currency-select" id="liq-curr-${inv.id}">
            <option value="NGN">NGN</option>
            <option value="USD">USD</option>
            <option value="GBP">GBP</option>
            <option value="EUR">EUR</option>
          </select>
        </div>
        <button class="liquidate-btn" onclick="wallet.liquidateInvestment('${inv.id}')">Liquidate</button>
      </div>
    `).join('');
  }

  liquidateInvestment(investId) {
    const invest = this.investments.find(i => i.id == investId);
    if (!invest) return;

    const amountInput = document.getElementById(`liq-amount-${investId}`);
    const currSelect = document.getElementById(`liq-curr-${investId}`);
    const amount = parseFloat(amountInput?.value) || invest.amount;
    const currency = currSelect?.value || 'NGN';

    if (amount <= 0 || amount > invest.amount) {
      this.showToast('Invalid liquidation amount', 'error');
      return;
    }

    this.showModal('Confirm Liquidation', `
      <div class="modal-detail"><span>Investment</span><span>${invest.name}</span></div>
      <div class="modal-detail"><span>Amount</span><span>₦${this.formatBalance(amount)}</span></div>
      <div class="modal-detail"><span>Convert To</span><span>${currency}</span></div>
    `);

    this.pendingTransaction = {
      type: 'liquidation',
      investId: invest.id,
      investName: invest.name,
      amount: this.fromNaira(amount, currency),
      currency
    };
  }

  handleCryptoAction(action) {
    const cryptos = [
      { id: 'btc', name: 'Bitcoin', symbol: 'BTC' },
      { id: 'eth', name: 'Ethereum', symbol: 'ETH' },
      { id: 'usdt', name: 'Tether', symbol: 'USDT' }
    ];

    if (action === 'convert') {
      this.showCryptoConvertModal();
      return;
    }

    if (action === 'receive') {
      const address = '0x' + Math.random().toString(16).substr(2, 40);
      this.showModal('Receive Crypto', `
        <p style="text-align: center; margin-bottom: 16px;">Scan or copy this address:</p>
        <div style="background: var(--bg); padding: 16px; border-radius: 12px; text-align: center; font-family: monospace; word-break: break-all; font-size: 0.75rem;">${address}</div>
      `);
      document.getElementById('modal-confirm').textContent = 'Done';
      document.getElementById('modal-cancel').style.display = 'none';
      document.getElementById('modal-confirm').onclick = () => this.closeModal();
      return;
    }

    this.showModal(action === 'buy' ? 'Buy Crypto' : action === 'sell' ? 'Sell Crypto' : 'Send Crypto', `
      <div class="form-group">
        <label>Cryptocurrency</label>
        <select id="crypto-select" style="margin-bottom: 16px;">
          ${cryptos.map(c => `<option value="${c.id}">${c.name} (${c.symbol})</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>${action === 'buy' ? 'Amount in NGN' : 'Amount in Crypto'}</label>
        <input type="number" id="crypto-modal-amount" placeholder="Enter amount">
      </div>
      ${action === 'send' ? `
        <div class="form-group">
          <label>Wallet Address</label>
          <input type="text" id="crypto-address" placeholder="Enter address">
        </div>
      ` : ''}
    `);

    document.getElementById('modal-confirm').onclick = () => {
      const crypto = document.getElementById('crypto-select').value;
      const amount = parseFloat(document.getElementById('crypto-modal-amount').value);
      
      if (!amount || amount <= 0) {
        this.showToast('Enter valid amount', 'error');
        return;
      }

      if (action === 'buy') {
        const cryptoAmount = amount / (this.cryptoPrices[crypto] * this.exchangeRates.USD);
        this.pendingTransaction = { type: 'crypto-buy', crypto, cryptoAmount, amount };
      } else if (action === 'sell') {
        const cryptoAmount = amount / (this.cryptoPrices[crypto] * this.exchangeRates.USD);
        if (!this.cryptoBalances[crypto] || this.cryptoBalances[crypto] < cryptoAmount) {
          this.showToast('Insufficient crypto balance', 'error');
          return;
        }
        this.pendingTransaction = { type: 'crypto-sell', crypto, cryptoAmount, amount };
      }
      this.confirmTransaction();
    };
  }

  showCryptoConvertModal() {
    document.getElementById('crypto-convert-modal').classList.remove('hidden');
    this.updateConvertFiatBalance();
    this.updateConvertCryptoBalance();
    this.updateConvertPreview();
  }

  updateConvertFiatBalance() {
    const currency = document.getElementById('convert-from-currency').value;
    const symbols = { NGN: '₦', USD: '$', GBP: '£', EUR: '€' };
    document.getElementById('convert-fiat-balance').textContent = symbols[currency] + this.formatBalance(this.balances[currency] || 0);
  }

  updateConvertCryptoBalance() {
    const crypto = document.getElementById('convert-from-crypto').value;
    const symbol = crypto.toLowerCase();
    const balance = this.cryptoBalances[symbol] || 0;
    document.getElementById('convert-crypto-balance').textContent = balance.toFixed(8);
  }

  updateConvertPreview() {
    const tab = document.querySelector('.convert-tab.active');
    if (!tab) return;

    if (tab.dataset.convert === 'fiat-to-crypto') {
      const amount = parseFloat(document.getElementById('convert-fiat-amount').value) || 0;
      const crypto = document.getElementById('convert-to-crypto').value.toLowerCase();
      const rate = (this.cryptoPrices[crypto] || 1) * (this.exchangeRates.USD || 1);
      const cryptoAmount = amount / rate;
      document.getElementById('convert-rate-fiat').textContent = `1 ${crypto.toUpperCase()} = ${this.formatBalance(rate)} USD`;
      document.getElementById('convert-result-fiat').textContent = cryptoAmount.toFixed(8) + ' ' + crypto.toUpperCase();
    } else {
      const amount = parseFloat(document.getElementById('convert-crypto-amount').value) || 0;
      const crypto = document.getElementById('convert-from-crypto').value.toLowerCase();
      const toCurrency = document.getElementById('convert-to-fiat').value;
      const rate = (this.cryptoPrices[crypto] || 1) * (this.exchangeRates[toCurrency] || 1);
      const fiatAmount = amount * rate;
      const symbols = { NGN: '₦', USD: '$', GBP: '£', EUR: '€' };
      document.getElementById('convert-rate-crypto').textContent = `1 ${crypto.toUpperCase()} = ${this.formatBalance(rate)} ${toCurrency}`;
      document.getElementById('convert-result-crypto').textContent = symbols[toCurrency] + this.formatBalance(fiatAmount);
    }
  }

  executeFiatToCrypto() {
    const currency = document.getElementById('convert-from-currency').value;
    const amount = parseFloat(document.getElementById('convert-fiat-amount').value) || 0;
    const crypto = document.getElementById('convert-to-crypto').value.toLowerCase();
    
    if (amount <= 0) {
      this.showToast('Enter valid amount', 'error');
      return;
    }
    
    const balance = this.balances[currency] || 0;
    if (amount > balance) {
      this.showToast(`Insufficient ${currency} balance`, 'error');
      return;
    }
    
    const rate = (this.cryptoPrices[crypto] || 1) * (this.exchangeRates.USD || 1);
    const cryptoAmount = amount / rate;
    
    this.balances[currency] -= amount;
    this.cryptoBalances[crypto] = (this.cryptoBalances[crypto] || 0) + cryptoAmount;
    
    this.pendingTransaction = {
      type: 'convert-fiat-crypto',
      fromCurrency: currency,
      toCrypto: crypto,
      fiatAmount: amount,
      cryptoAmount: cryptoAmount
    };
    
    this.addTransaction({
      type: 'crypto-conversion',
      currency: currency,
      crypto: crypto.toUpperCase(),
      amount: amount,
      cryptoAmount: cryptoAmount,
      status: 'completed',
      direction: 'out'
    });
    
    document.getElementById('crypto-convert-modal').classList.add('hidden');
    this.showToast(`Converted ${amount} ${currency} to ${cryptoAmount.toFixed(8)} ${crypto.toUpperCase()}`);
    this.updateAllBalances();
    this.renderCryptoWallets();
  }

  executeCryptoToFiat() {
    const crypto = document.getElementById('convert-from-crypto').value.toLowerCase();
    const amount = parseFloat(document.getElementById('convert-crypto-amount').value) || 0;
    const toCurrency = document.getElementById('convert-to-fiat').value;
    
    if (amount <= 0) {
      this.showToast('Enter valid amount', 'error');
      return;
    }
    
    const balance = this.cryptoBalances[crypto] || 0;
    if (amount > balance) {
      this.showToast(`Insufficient ${crypto.toUpperCase()} balance`, 'error');
      return;
    }
    
    const rate = (this.cryptoPrices[crypto] || 1) * (this.exchangeRates[toCurrency] || 1);
    const fiatAmount = amount * rate;
    
    this.cryptoBalances[crypto] -= amount;
    this.balances[toCurrency] = (this.balances[toCurrency] || 0) + fiatAmount;
    
    this.pendingTransaction = {
      type: 'convert-crypto-fiat',
      fromCrypto: crypto,
      toCurrency: toCurrency,
      cryptoAmount: amount,
      fiatAmount: fiatAmount
    };
    
    this.addTransaction({
      type: 'crypto-conversion',
      currency: toCurrency,
      crypto: crypto.toUpperCase(),
      amount: fiatAmount,
      cryptoAmount: amount,
      status: 'completed',
      direction: 'in'
    });
    
    document.getElementById('crypto-convert-modal').classList.add('hidden');
    this.showToast(`Converted ${amount} ${crypto.toUpperCase()} to ${fiatAmount.toFixed(2)} ${toCurrency}`);
    this.updateAllBalances();
    this.renderCryptoWallets();
  }

  renderCryptoWallets() {
    let totalUsd = 0;
    for (let crypto in this.cryptoBalances) {
      totalUsd += (this.cryptoBalances[crypto] || 0) * (this.cryptoPrices[crypto] || 0);
    }
    
    const nairaValue = totalUsd * (this.exchangeRates.USD || 1);
    document.getElementById('crypto-balance').innerHTML = `
      <div style="font-weight:700; font-size:1.8rem; color:var(--text);">$${this.formatBalance(totalUsd)}</div>
      <div style="font-size:0.95rem; color:var(--text-muted); margin-top:4px;">≈ ₦${this.formatBalance(nairaValue)}</div>
    `;
    document.getElementById('crypto-naira').textContent = '';

    const cryptoListContainer = document.getElementById('crypto-list');
    if (cryptoListContainer) {
      cryptoListContainer.innerHTML = Object.keys(this.cryptoMeta).map(cryptoId => {
        const meta = this.cryptoMeta[cryptoId];
        const price = this.cryptoPrices[cryptoId] || 0;
        const change = (Math.random() * 10 - 5).toFixed(2);
        const isUp = parseFloat(change) >= 0;
        return `
        <div class="index-item" data-crypto="${cryptoId}">
          <div class="crypto-icon" style="width:48px; height:48px; border-radius:50%; background:${meta.color}; display:flex; align-items:center; justify-content:center; color:white; font-weight:700; font-size:1rem; flex-shrink:0;">
            ${meta.symbol.substring(0, 3)}
          </div>
          <div class="index-info">
            <h4>${meta.name}</h4>
            <p>${meta.symbol}</p>
          </div>
          <div class="index-price">
            <div class="index-value">$${this.formatBalance(price)}</div>
            <div class="index-change ${isUp ? 'positive' : 'negative'}">${isUp ? '+' : ''}${change}%</div>
          </div>
        </div>
      `}).join('');
    }

    const container = document.getElementById('wallets-list');
    const wallets = Object.keys(this.cryptoBalances).filter(k => this.cryptoBalances[k] > 0);
    
    if (wallets.length === 0) {
      container.innerHTML = '<div class="empty-wallets"><p>No crypto assets yet</p><p style="font-size:0.85rem; color:var(--text-muted);">Buy crypto or connect Binance to get started</p></div>';
      return;
    }

    container.innerHTML = wallets.map(crypto => {
      const meta = this.cryptoMeta[crypto] || { name: crypto.toUpperCase(), symbol: crypto.toUpperCase(), color: '#888' };
      const balance = this.cryptoBalances[crypto] || 0;
      const usdValue = balance * (this.cryptoPrices[crypto] || 0);
      return `
      <div class="wallet-asset" style="display:flex; align-items:center; padding:16px; background:var(--card); border-radius:12px; margin-bottom:12px; border:1px solid var(--border);">
        <div class="crypto-icon" style="width:48px; height:48px; border-radius:50%; background:${meta.color}; display:flex; align-items:center; justify-content:center; color:white; font-weight:700; font-size:1.2rem; margin-right:16px; flex-shrink:0;">
          ${crypto.toUpperCase().substring(0, 3)}
        </div>
        <div class="wallet-details" style="flex:1;">
          <div class="wallet-symbol" style="font-weight:600; font-size:1rem; color:var(--text);">${meta.name}</div>
          <div class="wallet-balance" style="font-size:0.85rem; color:var(--text-muted); margin-top:2px;">${meta.symbol}</div>
        </div>
        <div class="wallet-value" style="text-align:right;">
          <div class="wallet-amount" style="font-weight:700; font-size:1.1rem; color:var(--text);">${this.formatCryptoBalance(balance)} ${crypto.toUpperCase()}</div>
          <div class="wallet-usd" style="font-size:0.85rem; color:var(--success); margin-top:4px;">$${this.formatBalance(usdValue)}</div>
        </div>
      </div>
    `}).join('');
  }
  
  formatCryptoBalance(amount) {
    if (amount >= 1) return amount.toFixed(4);
    if (amount >= 0.0001) return amount.toFixed(6);
    return amount.toFixed(8);
  }
  
  renderIndices() {
    const container = document.getElementById('indices-list');
    if (!container) return;
    
    const ngnRate = this.exchangeRates['NGN'] || 1500;
    
    container.innerHTML = Object.keys(this.indicesData).map(index => {
      const data = this.indicesData[index];
      const isUp = data.change >= 0;
      const countryCode = data.symbol.substring(0, 2).toLowerCase();
      return `
      <div class="index-item" data-index="${index}">
        <div class="index-flag ${countryCode}">${data.symbol.substring(0, 2)}</div>
        <div class="index-info">
          <h4>${data.name}</h4>
          <p>${data.symbol}</p>
        </div>
        <div class="index-price">
          <div class="index-value">$${this.formatBalance(data.price)}</div>
          <div class="index-change ${isUp ? 'positive' : 'negative'}">${isUp ? '+' : ''}${data.change.toFixed(2)}%</div>
        </div>
      </div>
    `}).join('');
  }

  renderConnections() {
    const tradingList = document.getElementById('connections-trading-list');
    const exchangeList = document.getElementById('connections-exchange-list');
    const walletsList = document.getElementById('connections-wallets-list');
    
    if (tradingList) {
      tradingList.innerHTML = this.connectedApps.trading.map(app => this.renderConnectionItem(app)).join('');
    }
    
    if (exchangeList) {
      exchangeList.innerHTML = this.connectedApps.exchange.map(app => this.renderConnectionItem(app)).join('');
    }
    
    if (walletsList) {
      walletsList.innerHTML = this.connectedApps.wallets.map(app => this.renderConnectionItem(app)).join('');
    }
    
    const totalConnected = [
      ...this.connectedApps.trading,
      ...this.connectedApps.exchange,
      ...this.connectedApps.wallets
    ].filter(app => app.connected).length;
    
    const countEl = document.getElementById('connected-count');
    if (countEl) countEl.textContent = totalConnected;
    
    document.querySelectorAll('.connection-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const appId = btn.dataset.appId;
        const action = btn.dataset.action;
        this.toggleAppConnection(appId, action);
      });
    });
  }

  renderConnectionItem(app) {
    return `
    <div class="connection-item" data-app="${app.id}">
      <div class="connection-logo ${app.id}-logo">${app.shortName}</div>
      <div class="connection-info">
        <h4>${app.name}</h4>
        <p>${app.connected ? 'Connected' : 'Not connected'}</p>
      </div>
      <div class="connection-actions">
        <span class="connection-status ${app.connected ? 'connected' : 'disconnected'}">${app.connected ? 'Active' : 'Inactive'}</span>
        <button class="connection-btn ${app.connected ? 'disconnect' : 'connect'}" data-app-id="${app.id}" data-action="${app.connected ? 'disconnect' : 'connect'}">
          ${app.connected ? 'Disconnect' : 'Connect'}
        </button>
      </div>
    </div>
    `;
  }

  toggleAppConnection(appId, action) {
    const allApps = [...this.connectedApps.trading, ...this.connectedApps.exchange, ...this.connectedApps.wallets];
    const app = allApps.find(a => a.id === appId);
    
    if (!app) return;
    
    if (action === 'connect') {
      this.showModal('Connect ' + app.name, `
        <div class="connect-app-content">
          <div class="app-preview ${app.id}-logo">${app.shortName}</div>
          <h3>Connect ${app.name}</h3>
          <p>Link your ${app.name} account to sync transactions automatically</p>
        </div>
      `);
      document.getElementById('modal-confirm').textContent = 'Connect';
      document.getElementById('modal-cancel').textContent = 'Cancel';
      document.getElementById('modal-confirm').onclick = () => {
        app.connected = true;
        this.closeModal();
        this.showToast(app.name + ' connected successfully');
        this.renderConnections();
      };
    } else {
      this.showModal('Disconnect ' + app.name, `
        <div class="connect-app-content">
          <p style="color: var(--text-muted);">Are you sure you want to disconnect ${app.name}? You'll need to reconnect manually to sync new transactions.</p>
        </div>
      `);
      document.getElementById('modal-confirm').textContent = 'Disconnect';
      document.getElementById('modal-confirm').style.background = 'var(--danger)';
      document.getElementById('modal-cancel').textContent = 'Cancel';
      document.getElementById('modal-confirm').onclick = () => {
        app.connected = false;
        this.closeModal();
        this.showToast(app.name + ' disconnected');
        this.renderConnections();
        document.getElementById('modal-confirm').style.background = '';
      };
    }
  }

  renderPaymentMethods() {
    const cardsList = document.getElementById('cards-list');
    const walletsList = document.getElementById('wallets-linked-list');
    
    if (cardsList) {
      if (this.paymentMethods.cards.length === 0) {
        cardsList.innerHTML = `
          <div class="empty-state-card">
            <p>No cards added yet</p>
            <small>Add a card to fund your wallet instantly</small>
          </div>
        `;
      } else {
        cardsList.innerHTML = this.paymentMethods.cards.map((card, index) => `
          <div class="card-item" data-card-index="${index}">
            <div class="card-icon ${card.type.toLowerCase()}">${card.type.substring(0, 1)}</div>
            <div class="card-info">
              <h4>${card.type} •••• ${card.last4}</h4>
              <p>Expires ${card.expiry}</p>
            </div>
            <div class="card-actions">
              <button class="card-delete" data-card-index="${index}">Remove</button>
            </div>
          </div>
        `).join('');
      }
    }
    
    if (walletsList) {
      if (this.paymentMethods.wallets.length === 0) {
        walletsList.innerHTML = `
          <div class="empty-state-card">
            <p>No wallets linked yet</p>
            <small>Link other wallets to transfer funds</small>
          </div>
        `;
      } else {
        walletsList.innerHTML = this.paymentMethods.wallets.map((wallet, index) => `
          <div class="wallet-linked-item" data-wallet-index="${index}">
            <div class="wallet-icon ${wallet.provider.toLowerCase()}">${wallet.provider.substring(0, 2)}</div>
            <div class="wallet-info">
              <h4>${wallet.name}</h4>
              <p>${wallet.account}</p>
            </div>
            <div class="card-actions">
              <button class="card-delete" data-wallet-index="${index}" data-type="wallet">Remove</button>
            </div>
          </div>
        `).join('');
      }
    }
    
    const totalMethods = this.paymentMethods.cards.length + this.paymentMethods.wallets.length;
    const countEl = document.getElementById('payment-methods-count');
    if (countEl) countEl.textContent = totalMethods;
    
    document.querySelectorAll('.card-delete[data-card-index]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const index = parseInt(btn.dataset.cardIndex);
        this.removeCard(index);
      });
    });
    
    document.querySelectorAll('.card-delete[data-wallet-index]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const index = parseInt(btn.dataset.walletIndex);
        this.removeLinkedWallet(index);
      });
    });
  }

  addCard() {
    const number = document.getElementById('card-number').value.replace(/\s/g, '');
    const holder = document.getElementById('card-holder').value;
    const expiry = document.getElementById('card-expiry').value;
    const cvv = document.getElementById('card-cvv').value;
    
    if (number.length < 13 || holder.length < 2 || expiry.length < 5 || cvv.length < 3) {
      this.showToast('Please fill all card details correctly', 'error');
      return;
    }
    
    let cardType = 'Visa';
    if (number.startsWith('5')) cardType = 'Mastercard';
    else if (number.startsWith('5')) cardType = 'Mastercard';
    
    this.paymentMethods.cards.push({
      type: cardType,
      last4: number.slice(-4),
      holder: holder,
      expiry: expiry,
      cvv: cvv
    });
    
    document.getElementById('add-card-modal').classList.add('hidden');
    this.clearCardForm();
    this.renderPaymentMethods();
    this.showToast(cardType + ' card added successfully');
  }

  removeCard(index) {
    const card = this.paymentMethods.cards[index];
    this.showModal('Remove Card', `<p>Remove ${card.type} card ending in ${card.last4}?</p>`);
    document.getElementById('modal-confirm').textContent = 'Remove';
    document.getElementById('modal-confirm').style.background = 'var(--danger)';
    document.getElementById('modal-confirm').onclick = () => {
      this.paymentMethods.cards.splice(index, 1);
      this.closeModal();
      this.renderPaymentMethods();
      this.showToast('Card removed');
      document.getElementById('modal-confirm').style.background = '';
    };
  }

  addLinkedWallet() {
    const provider = document.getElementById('wallet-provider').value;
    const account = document.getElementById('wallet-account').value;
    const name = document.getElementById('wallet-name').value;
    
    if (!provider || account.length < 10 || name.length < 2) {
      this.showToast('Please fill all wallet details correctly', 'error');
      return;
    }
    
    this.paymentMethods.wallets.push({
      provider: provider,
      account: account,
      name: name
    });
    
    document.getElementById('add-wallet-modal').classList.add('hidden');
    this.clearWalletForm();
    this.renderPaymentMethods();
    this.showToast(name + ' wallet linked successfully');
  }

  removeLinkedWallet(index) {
    const wallet = this.paymentMethods.wallets[index];
    this.showModal('Remove Wallet', `<p>Remove ${wallet.name} (${wallet.account})?</p>`);
    document.getElementById('modal-confirm').textContent = 'Remove';
    document.getElementById('modal-confirm').style.background = 'var(--danger)';
    document.getElementById('modal-confirm').onclick = () => {
      this.paymentMethods.wallets.splice(index, 1);
      this.closeModal();
      this.renderPaymentMethods();
      this.showToast('Wallet unlinked');
      document.getElementById('modal-confirm').style.background = '';
    };
  }

  clearCardForm() {
    document.getElementById('card-number').value = '';
    document.getElementById('card-holder').value = '';
    document.getElementById('card-expiry').value = '';
    document.getElementById('card-cvv').value = '';
  }

  clearWalletForm() {
    document.getElementById('wallet-provider').value = '';
    document.getElementById('wallet-account').value = '';
    document.getElementById('wallet-name').value = '';
  }

  updateTradingDisplay() {
    const usdBalance = this.balances.USD;
    const mt5Allocation = (usdBalance * this.tradingAllocation.mt5) / 100;
    const otherAllocation = (usdBalance * this.tradingAllocation.other) / 100;
    
    document.getElementById('trading-capital').textContent = this.formatBalance(usdBalance);
    document.getElementById('mt5-amount').textContent = '$' + this.formatBalance(mt5Allocation);
    document.getElementById('mt5-percent').textContent = this.tradingAllocation.mt5 + '%';
    document.getElementById('mt5-bar').style.width = this.tradingAllocation.mt5 + '%';
    document.getElementById('other-amount').textContent = '$' + this.formatBalance(otherAllocation);
    document.getElementById('other-percent').textContent = this.tradingAllocation.other + '%';
    document.getElementById('other-bar').style.width = this.tradingAllocation.other + '%';
    document.getElementById('total-tradeable').textContent = `Tradeable: $${this.formatBalance(mt5Allocation + otherAllocation)} (${this.tradingAllocation.mt5 + this.tradingAllocation.other}% of USD)`;

    document.getElementById('total-profit').textContent = '$' + this.formatBalance(this.totalProfit);
    document.getElementById('total-loss').textContent = '$' + this.formatBalance(this.totalLoss);
    document.getElementById('net-pnl').textContent = '$' + this.formatBalance(this.totalProfit - this.totalLoss);
    document.getElementById('net-pnl').parentElement.className = this.totalProfit >= this.totalLoss ? 'pnl-card net' : 'pnl-card loss';

    document.getElementById('mt5-slider').value = this.tradingAllocation.mt5;
    document.getElementById('other-slider').value = this.tradingAllocation.other;
    document.getElementById('mt5-slider-value').textContent = this.tradingAllocation.mt5 + '%';
    document.getElementById('other-slider-value').textContent = this.tradingAllocation.other + '%';

    this.renderTradeHistory();
  }

  updateSliderDisplay(type, value) {
    const usdBalance = this.balances.USD;
    document.getElementById(`${type}-slider-value`).textContent = value + '%';
    const amount = (usdBalance * value) / 100;
    document.getElementById(`${type}-usd-amount`).textContent = '$' + this.formatBalance(amount);
  }

  updateTradingAllocation() {
    const mt5Percent = parseInt(document.getElementById('mt5-slider').value);
    const otherPercent = parseInt(document.getElementById('other-slider').value);
    
    if (mt5Percent + otherPercent > 100) {
      document.getElementById('allocation-warning').textContent = 'Total allocation cannot exceed 100%';
      return;
    }
    document.getElementById('allocation-warning').textContent = '';
    
    this.tradingAllocation.mt5 = mt5Percent;
    this.tradingAllocation.other = otherPercent;
    this.showToast('Trading allocation updated');
    this.updateTradingDisplay();
  }

  syncTrades() {
    const mt5Profit = Math.random() * 100 - 20;
    const mt5Loss = Math.random() * 30;
    
    if (mt5Profit > 0) {
      this.pendingTransaction = { type: 'trade-profit', amount: mt5Profit, platform: 'MT5' };
      this.confirmTransaction();
    }
    
    if (mt5Loss > 0 && mt5Loss < this.balances.USD) {
      this.pendingTransaction = { type: 'trade-loss', amount: mt5Loss, platform: 'MT5' };
      this.confirmTransaction();
    }

    if (this.tradeHistory.length === 0) {
      this.showToast('No new trades to sync', 'warning');
    } else {
      this.showToast(`Synced ${this.tradeHistory.length} trades from MT5`);
    }
  }

  renderTradeHistory() {
    const container = document.getElementById('trade-list');
    if (this.tradeHistory.length === 0) {
      container.innerHTML = '<div class="empty-trades"><p>No trade activity</p><span>Connect MT5/MT4 to start</span></div>';
      return;
    }
    container.innerHTML = this.tradeHistory.map(trade => `
      <div class="trade-item">
        <div class="trade-info">
          <h4>${trade.symbol}</h4>
          <span>${trade.platform} - ${new Date(trade.date).toLocaleDateString()}</span>
        </div>
        <div class="trade-result ${trade.profit > 0 ? 'profit' : 'loss'}">
          ${trade.profit > 0 ? '+' : ''}$${this.formatBalance(trade.profit)}
        </div>
      </div>
    `).join('');
  }

  addPendingTransaction(tx) {
    const pending = {
      ...tx,
      id: 'P' + Date.now(),
      status: 'pending',
      createdAt: new Date()
    };
    this.pendingTransactions.push(pending);
    this.renderPendingTransactions();
    return pending.id;
  }

  renderPendingTransactions() {
    const container = document.getElementById('pending-list');
    const alertSection = document.getElementById('pending-alerts');
    
    if (this.pendingTransactions.length === 0) {
      alertSection.classList.add('hidden');
      return;
    }

    alertSection.classList.remove('hidden');
    document.getElementById('pending-count').textContent = this.pendingTransactions.length;
    
    container.innerHTML = this.pendingTransactions.map(tx => `
      <div class="pending-item">
        <div class="pending-info">
          <strong>${tx.title || 'Transaction'}</strong>
          <span>${tx.type === 'credit' ? '+' : '-'}₦${this.formatBalance(tx.amount)} • Pending</span>
        </div>
        <div class="pending-actions">
          <button class="halt-btn" onclick="wallet.haltTransaction('${tx.id}')">Halt</button>
          <button class="cancel-btn" onclick="wallet.cancelTransaction('${tx.id}')">Cancel</button>
        </div>
      </div>
    `).join('');
  }

  haltTransaction(txId) {
    const tx = this.pendingTransactions.find(t => t.id === txId);
    if (!tx) return;
    
    tx.status = 'halted';
    this.showToast('Transaction halted');
    this.renderPendingTransactions();
    this.addTransaction({ ...tx, status: 'halted', title: `${tx.title} (Halted)` });
  }

  cancelTransaction(txId) {
    const txIndex = this.pendingTransactions.findIndex(t => t.id === txId);
    if (txIndex === -1) return;
    
    const tx = this.pendingTransactions[txIndex];
    this.pendingTransactions.splice(txIndex, 1);
    this.showToast('Transaction cancelled');
    this.renderPendingTransactions();
    this.addTransaction({ ...tx, status: 'cancelled', title: `${tx.title} (Cancelled)` });
    this.renderTransactions();
  }

  submitDispute() {
    const ref = document.getElementById('dispute-reference').value;
    const type = document.getElementById('dispute-type').value;
    const desc = document.getElementById('dispute-description').value;

    if (!ref || !type || !desc) {
      this.showToast('Please fill all fields', 'error');
      return;
    }

    const dispute = {
      id: 'DS' + Date.now(),
      reference: ref,
      type,
      description: desc,
      status: 'pending',
      createdAt: new Date(),
      autoRefund: true
    };

    this.disputedTransactions.push(dispute);
    
    const tx = this.transactions.find(t => t.id === ref || t.reference === ref);
    if (tx) {
      tx.status = 'disputed';
      if (tx.type === 'debit') {
        this.balances[tx.currency] += tx.amount;
        this.addTransaction({
          id: 'RF' + Date.now(),
          type: 'credit',
          currency: tx.currency,
          title: 'Auto-Refund',
          subtitle: `Refund for ${ref}`,
          amount: tx.amount,
          status: 'success'
        });
        this.showToast('Dispute submitted. Auto-refund initiated.', 'success');
      }
    } else {
      this.showToast('Dispute submitted. Our team will review shortly.', 'warning');
    }

    document.getElementById('dispute-reference').value = '';
    document.getElementById('dispute-type').value = '';
    document.getElementById('dispute-description').value = '';
    this.hideModal('report-modal');
    this.updateUI();
    this.renderTransactions();
  }

  renderTransactions(filter = 'all') {
    const recentContainer = document.getElementById('transactions-list');
    const fullContainer = document.getElementById('transactions-full-list');
    
    let filtered = this.transactions;
    if (filter === 'credit') filtered = this.transactions.filter(t => t.type === 'credit');
    if (filter === 'debit') filtered = this.transactions.filter(t => t.type === 'debit');
    if (filter === 'pending') filtered = this.transactions.filter(t => t.status === 'pending');

    const getSymbol = (curr) => (this.currencyMeta[curr]?.symbol) || curr;

    const renderList = (tx) => `
      <div class="transaction-item" onclick="wallet.showTransactionDetails('${tx.id}')">
        <div class="tx-icon ${tx.status === 'pending' ? 'pending' : tx.type}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            ${tx.type === 'credit' ? '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/>' : '<polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>'}
          </svg>
        </div>
        <div class="tx-details">
          <div class="tx-title">${tx.title}</div>
          <div class="tx-date">${tx.subtitle || ''} • ${new Date(tx.date).toLocaleDateString()}</div>
        </div>
        <div class="tx-amount ${tx.status === 'pending' ? 'pending' : tx.type}">
          ${tx.type === 'credit' ? '+' : '-'}${getSymbol(tx.currency)}${this.formatBalance(tx.amount)}
          <span class="tx-currency">${tx.currency}</span>
        </div>
      </div>
    `;

    const emptyHtml = `
      <div class="empty-state">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
        </svg>
        <p>No transactions yet</p>
      </div>
    `;

    if (filtered.length === 0) {
      recentContainer.innerHTML = emptyHtml;
      fullContainer.innerHTML = emptyHtml;
    } else {
      recentContainer.innerHTML = filtered.slice(0, 5).map(renderList).join('');
      fullContainer.innerHTML = filtered.map(renderList).join('');
    }
  }

  renderNotifications() {
    const list = document.getElementById('notifications-list');
    if (!list) return;
    // Simple static sample notifications to illustrate UI
    list.innerHTML = `
      <div class="transaction-item" style="cursor:default;">
        <div class="tx-details" style="flex:1;">
          <div class="tx-title">Welcome to Prime Wallet</div>
          <div class="tx-date">Your account is ready for use</div>
        </div>
        <div class="tx-amount" style="color:var(--text-muted);">Now</div>
      </div>
      <div class="transaction-item" style="cursor:default;">
        <div class="tx-details" style="flex:1;">
          <div class="tx-title">Security update</div>
          <div class="tx-date">Enable two-factor authentication for extra safety</div>
        </div>
        <div class="tx-amount" style="color:var(--text-muted);">Info</div>
      </div>
    `;
  }

  showTransactionDetails(txId) {
    const tx = this.transactions.find(t => t.id === txId);
    if (!tx) return;

    const symbols = { NGN: '₦', USD: '$', GBP: '£', EUR: '€' };
    
    document.getElementById('tx-modal-title').textContent = 'Transaction Details';
    document.getElementById('tx-modal-body').innerHTML = `
      <div class="modal-detail"><span>Reference</span><span>${tx.id}</span></div>
      <div class="modal-detail"><span>Type</span><span>${tx.type.toUpperCase()}</span></div>
      <div class="modal-detail"><span>Amount</span><span>${symbols[tx.currency] || '₦'}${this.formatBalance(tx.amount)}</span></div>
      <div class="modal-detail"><span>Status</span><span style="color: ${tx.status === 'success' ? 'var(--success)' : 'var(--warning)'}">${tx.status.toUpperCase()}</span></div>
      <div class="modal-detail"><span>Date</span><span>${new Date(tx.date).toLocaleString()}</span></div>
    `;
    document.getElementById('tx-actions-modal').classList.remove('hidden');
    document.getElementById('halt-tx-btn').style.display = tx.status === 'pending' ? 'block' : 'none';
    
    document.getElementById('halt-tx-btn').onclick = () => {
      tx.status = 'cancelled';
      if (tx.type === 'debit') {
        this.balances[tx.currency] += tx.amount;
      }
      this.hideModal('tx-actions-modal');
      this.showToast('Transaction cancelled and refunded');
      this.updateUI();
      this.renderTransactions();
    };
  }

  lookupAccount(accountNumber) {
    const info = document.getElementById('recipient-info');
    if (accountNumber.length >= 8) {
      const names = ['Chukwuemeka Johnson', 'Amina Bello', 'Oluwaseun Adeyemi', 'Ngozi Okonkwo', 'Emeka Mathew'];
      const name = names[Math.floor(Math.random() * names.length)];
      info.innerHTML = `<strong>${name}</strong>`;
    } else {
      info.innerHTML = '';
    }
  }

  logout() {
    this.token = null;
    localStorage.removeItem('prime_wallet_token');
    this.userName = 'Guest User';
    this.showLoginView();
    this.showToast('Logged out successfully', 'success');
  }
}

    document.addEventListener('DOMContentLoaded', () => {
      window.wallet = new PrimeWallet();
    });
