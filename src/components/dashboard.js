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

  // Group recipes into drink families (Hot and Iced side-by-side)
  const families = [
    {
      familyName: 'Mocha (M)',
      recipes: RECIPES.filter(r => r.code === 'M')
    },
    {
      familyName: 'Caramel Macchiato (CM)',
      recipes: RECIPES.filter(r => r.code === 'CM')
    },
    {
      familyName: 'Asian Dolce Latte (ADL)',
      recipes: RECIPES.filter(r => r.code === 'ADL')
    },
    {
      familyName: 'Salted Caramel Cold Foam Dolce Espresso (SCDE)',
      recipes: RECIPES.filter(r => r.code === 'SCDE')
    },
    {
      familyName: 'Coconut Dolce Espresso (CDE)',
      recipes: RECIPES.filter(r => r.code === 'CDE')
    }
  ];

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
          <div class="stat-label">Overall Accuracy Rate</div>
        </div>
        <div class="stat-card">
          <div class="stat-value text-blue">${streak}</div>
          <div class="stat-label">Current Streak 🔥</div>
        </div>
      </div>

      <!-- Hierarchical Family Cards -->
      <div class="dash-section mt-6">
        <h3>HIERARCHICAL DRINK FAMILY MASTERY</h3>
        <p class="dash-subtitle">Drinks are grouped into families. Hot and Iced variants share parent confidence boosts. Expand any drink to view size-level metrics.</p>

        <div class="families-list mt-3">
          ${families.map(family => `
            <div class="family-card card-glass mb-4">
              <div class="family-header">
                <span class="family-title">${family.familyName}</span>
                <span class="family-badge">${family.recipes.length} Variant${family.recipes.length > 1 ? 's' : ''}</span>
              </div>

              <div class="versions-grid ${family.recipes.length > 1 ? 'two-cols' : 'one-col'}">
                ${family.recipes.map(recipe => {
                  const pData = srsData[recipe.id] || {
                    easeFactor: 2.5,
                    errorCount: 0,
                    drillsSinceLastSeen: 0,
                    starvationLimit: 8,
                    sizes: {}
                  };

                  const isHot = recipe.temp === 'hot';
                  const parentEase = pData.easeFactor || 2.5;
                  const totalErrors = pData.errorCount || 0;
                  const lastSeen = pData.drillsSinceLastSeen || 0;
                  const limit = pData.starvationLimit || 8;

                  const parentStatus = parentEase >= 2.8 ? 'MASTERED' : (parentEase >= 2.0 ? 'PRACTICING' : 'NEEDS WORK');
                  const badgeColor = parentStatus === 'MASTERED' ? 'badge-green' : (parentStatus === 'PRACTICING' ? 'badge-blue' : 'badge-red');

                  return `
                    <div class="version-card">
                      <div class="version-header">
                        <div class="version-title-row">
                          <span class="quiz-badge ${recipe.temp}">${recipe.temp.toUpperCase()}</span>
                          <strong class="recipe-name">${recipe.name}</strong>
                        </div>
                        <span class="badge ${badgeColor}">${parentStatus}</span>
                      </div>

                      <div class="parent-metrics-grid">
                        <div class="metric-box">
                          <span class="m-label">Parent Ease</span>
                          <span class="m-val">${parentEase.toFixed(2)}</span>
                        </div>
                        <div class="metric-box">
                          <span class="m-label">Total Errors</span>
                          <span class="m-val ${totalErrors > 0 ? 'text-amber' : ''}">${totalErrors}</span>
                        </div>
                        <div class="metric-box">
                          <span class="m-label">Last Seen</span>
                          <span class="m-val">${lastSeen} / ${limit} drills</span>
                        </div>
                      </div>

                      <!-- Expand/Collapse Sizes Button -->
                      <button class="btn btn-secondary btn-sm full-width toggle-sizes-btn mt-3" data-recipe="${recipe.id}">
                        <span class="toggle-icon">▼</span> View Size Metrics (4 Sizes)
                      </button>

                      <!-- Collapsible Sizes Container -->
                      <div id="sizes-${recipe.id}" class="size-details-box hidden mt-2">
                        <table class="size-subtable">
                          <thead>
                            <tr>
                              <th>Size</th>
                              <th>Ease</th>
                              <th>Reps</th>
                              <th>Errors</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${SIZES.map(sz => {
                              const szData = (pData.sizes && pData.sizes[sz]) || { easeFactor: 2.5, repetitions: 0, errorCount: 0 };
                              const szEase = szData.easeFactor || 2.5;
                              const reps = szData.repetitions || 0;
                              const errs = szData.errorCount || 0;

                              const szStatus = reps >= 4 ? 'SOLID' : (reps >= 1 ? 'LEARNING' : 'NEW');
                              const szBadge = szStatus === 'SOLID' ? 'badge-green' : (szStatus === 'LEARNING' ? 'badge-blue' : 'badge-red');

                              return `
                                <tr>
                                  <td><strong>${SIZE_NAMES[sz]}</strong></td>
                                  <td>${szEase.toFixed(2)}</td>
                                  <td>${reps}</td>
                                  <td>${errs}</td>
                                  <td><span class="badge ${szBadge}">${szStatus}</span></td>
                                </tr>
                              `;
                            }).join('')}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="dash-actions mt-6">
        <button id="resetDataBtn" class="btn btn-danger btn-sm">Reset All Progress Data</button>
      </div>
    </div>
  `;
}

export function attachDashboardListeners(containerEl, onRefresh) {
  // Expand/collapse size details
  containerEl.querySelectorAll('.toggle-sizes-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const recipeId = e.currentTarget.dataset.recipe;
      const targetBox = containerEl.querySelector(`#sizes-${recipeId}`);
      const icon = e.currentTarget.querySelector('.toggle-icon');

      if (targetBox.classList.contains('hidden')) {
        targetBox.classList.remove('hidden');
        if (icon) icon.textContent = '▲';
      } else {
        targetBox.classList.add('hidden');
        if (icon) icon.textContent = '▼';
      }
    });
  });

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
