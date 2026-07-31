// Starbucks Barista Recipe Trainer SPA Router & Main Controller
import { Mode1Quiz } from './components/mode1-quiz.js';
import { BarStation } from './components/bar-station.js';
import { renderDashboardHTML, attachDashboardListeners } from './components/dashboard.js';
import { getNextDrillItem } from './engine/srs.js';

class App {
  constructor() {
    this.mainEl = document.getElementById('mainContainer');
    this.navMode1 = document.getElementById('navMode1');
    this.navMode2 = document.getElementById('navMode2');
    this.navDashboard = document.getElementById('navDashboard');

    this.currentView = 'mode1';
    this.mode1Component = null;
    this.mode2Component = null;
  }

  init() {
    this.bindNavigation();
    this.switchView('mode1');
  }

  bindNavigation() {
    this.navMode1.addEventListener('click', () => this.switchView('mode1'));
    this.navMode2.addEventListener('click', () => this.switchView('mode2'));
    this.navDashboard.addEventListener('click', () => this.switchView('dashboard'));
  }

  switchView(viewName) {
    this.currentView = viewName;

    // Update active tab styles
    this.navMode1.classList.toggle('active', viewName === 'mode1');
    this.navMode2.classList.toggle('active', viewName === 'mode2');
    this.navDashboard.classList.toggle('active', viewName === 'dashboard');

    // Destroy prior components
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
