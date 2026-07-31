// Starbucks Barista Recipe Trainer SPA Router & Main Controller
import { Mode1Quiz } from './components/mode1-quiz.js';
import { BarStation } from './components/bar-station.js';
import { renderDashboardHTML, attachDashboardListeners } from './components/dashboard.js';
import { getNextDrillItem } from './engine/srs.js';
import { getStarbucksLogoSVG } from './components/logo.js';
import { getSyncCode, setSyncCode, pullProgressFromCloud, pushProgressToCloud } from './utils/cloudSync.js';

class App {
  constructor() {
    this.mainEl = document.getElementById('mainContainer');
    this.navMode1 = document.getElementById('navMode1');
    this.navMode2 = document.getElementById('navMode2');
    this.navDashboard = document.getElementById('navDashboard');
    this.themeToggleBtn = document.getElementById('themeToggleBtn');
    this.brandLogoEl = document.getElementById('brandLogo');

    this.syncCodeInput = document.getElementById('syncCodeInput');
    this.syncNowBtn = document.getElementById('syncNowBtn');

    this.currentView = 'mode1';
    this.currentTheme = localStorage.getItem('sbux_theme') || 'light';
    this.mode1Component = null;
    this.mode2Component = null;
  }

  async init() {
    this.applyTheme(this.currentTheme);
    this.renderHeaderLogo();
    this.bindNavigation();
    this.bindThemeToggle();
    this.bindCloudSync();
    
    // Auto-pull progress from cloud if sync code is set
    const activeSyncCode = getSyncCode();
    if (activeSyncCode) {
      this.syncCodeInput.value = activeSyncCode;
      await pullProgressFromCloud();
    }

    this.switchView('mode1');
  }

  renderHeaderLogo() {
    if (this.brandLogoEl) {
      this.brandLogoEl.innerHTML = `
        ${getStarbucksLogoSVG(32)}
        <span>BARISTA RECIPE TRAINER</span>
      `;
    }
  }

  applyTheme(theme) {
    this.currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('sbux_theme', theme);

    const icon = document.getElementById('themeIcon');
    const text = document.getElementById('themeText');
    if (icon && text) {
      icon.textContent = theme === 'light' ? '☀️' : '🌙';
      text.textContent = theme === 'light' ? 'Light' : 'Dark';
    }
  }

  bindThemeToggle() {
    if (this.themeToggleBtn) {
      this.themeToggleBtn.addEventListener('click', () => {
        const nextTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(nextTheme);
      });
    }
  }

  bindCloudSync() {
    if (this.syncCodeInput && this.syncNowBtn) {
      this.syncNowBtn.addEventListener('click', async () => {
        const rawCode = this.syncCodeInput.value;
        if (!rawCode) {
          alert('Please enter a Sync Code (e.g. MILES) to sync across devices!');
          return;
        }
        const clean = setSyncCode(rawCode);
        this.syncCodeInput.value = clean;

        this.syncNowBtn.textContent = '⏳ Syncing...';
        const pullRes = await pullProgressFromCloud();
        if (pullRes.success) {
          alert(`Cloud Progress Synced successfully! Sync Code: ${clean}`);
        } else {
          // If no cloud data yet, push local data to create cloud record
          await pushProgressToCloud();
          alert(`Created new Cloud Sync record for code: ${clean}`);
        }
        this.syncNowBtn.textContent = '☁️ Synced';
        setTimeout(() => { this.syncNowBtn.textContent = '☁️ Sync'; }, 3000);
        this.switchView(this.currentView);
      });
    }
  }

  bindNavigation() {
    this.navMode1.addEventListener('click', () => this.switchView('mode1'));
    this.navMode2.addEventListener('click', () => this.switchView('mode2'));
    this.navDashboard.addEventListener('click', () => this.switchView('dashboard'));
  }

  switchView(viewName) {
    this.currentView = viewName;

    this.navMode1.classList.toggle('active', viewName === 'mode1');
    this.navMode2.classList.toggle('active', viewName === 'mode2');
    this.navDashboard.classList.toggle('active', viewName === 'dashboard');

    if (this.mode2Component) {
      this.mode2Component.destroy();
      this.mode2Component = null;
    }

    this.mainEl.innerHTML = '';

    if (viewName === 'mode1') {
      this.mode1Component = new Mode1Quiz(this.mainEl, () => {
        const next = getNextDrillItem();
        this.mode1Component.startNewDrill(next);
      });
      const firstItem = getNextDrillItem();
      this.mode1Component.startNewDrill(firstItem);
    } else if (viewName === 'mode2') {
      this.mode2Component = new BarStation(this.mainEl, () => {
        this.mode2Component.startOrder();
      });
      this.mode2Component.startOrder();
    } else if (viewName === 'dashboard') {
      this.mainEl.innerHTML = renderDashboardHTML();
      attachDashboardListeners(this.mainEl, () => this.switchView('dashboard'));
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.init();
});
