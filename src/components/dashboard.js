// SRS Progress & Mastery Dashboard Component
import { loadStats, loadSRSData, clearAllProgress } from '../utils/storage.js';
import { RECIPES, SIZES, SIZE_NAMES } from '../data/recipes.js';

export function renderDashboardHTML() {
  const stats = loadStats();
  const srsData = loadSRSData();

  const totalDrills = stats.totalDrills || 0;
  const correctDrills = stats.correctDrills || 0;
  const accuracy = totalDrills > 0 ? Math.round((correctDrills / totalDrills) * 100) : 0;
  const streak = stats.streak || 0;

  // Build item mastery table
  const items = [];
  for (const recipe of RECIPES) {
    for (const size of SIZES) {
      const key = `${recipe.id}:${size}`;
      const data = srsData[key] || { easeFactor: 2.5, repetitions: 0, errorCount: 0 };
      items.push({
        recipe,
        size,
        key,
        ...data
      });
    }
  }

  // Sort by weakest (lowest ease factor / highest error count)
  items.sort((a, b) => b.errorCount - a.errorCount || a.easeFactor - b.easeFactor);

  return `
    <div class="dashboard-container card-glass">
      <h2 class="dash-title">BARISTA SRS MASTERY DASHBOARD</h2>

      <div class="stats-cards-grid">
        <div class="stat-card">
          <div class="stat-value">${totalDrills}</div>
          <div class="stat-label">Total Drills Completed</div>
        </div>
        <div class="stat-card">
          <div class="stat-value ${accuracy >= 80 ? 'text-green' : 'text-amber'}">${accuracy}%</div>
          <div class="stat-label">Accuracy Rate</div>
        </div>
        <div class="stat-card">
          <div class="stat-value text-blue">${streak}</div>
          <div class="stat-label">Current Streak 🔥</div>
        </div>
      </div>

      <div class="dash-section mt-6">
        <h3>RECIPE MASTERY BY SIZE</h3>
        <div class="table-wrapper">
          <table class="mastery-table">
            <thead>
              <tr>
                <th>Drink Recipe</th>
                <th>Size</th>
                <th>Ease Factor</th>
                <th>Repetitions</th>
                <th>Errors</th>
                <th>Mastery Level</th>
              </tr>
            </thead>
            <tbody>
              ${items.map(item => {
                const mastery = item.repetitions >= 5 ? 'MASTERED' : (item.repetitions >= 2 ? 'LEARNING' : 'WEAK');
                const badgeClass = mastery === 'MASTERED' ? 'badge-green' : (mastery === 'LEARNING' ? 'badge-blue' : 'badge-red');

                return `
                  <tr>
                    <td><strong>${item.recipe.name} (${item.recipe.code})</strong> [${item.recipe.temp.toUpperCase()}]</td>
                    <td>${SIZE_NAMES[item.size]}</td>
                    <td>${item.easeFactor.toFixed(2)}</td>
                    <td>${item.repetitions}</td>
                    <td>${item.errorCount}</td>
                    <td><span class="badge ${badgeClass}">${mastery}</span></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="dash-actions mt-6">
        <button id="resetDataBtn" class="btn btn-danger btn-sm">Reset Progress Data</button>
      </div>
    </div>
  `;
}

export function attachDashboardListeners(containerEl, onRefresh) {
  const resetBtn = containerEl.querySelector('#resetDataBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm('Are you sure you want to reset all barista drill progress data?')) {
        clearAllProgress();
        onRefresh();
      }
    });
  }
}
