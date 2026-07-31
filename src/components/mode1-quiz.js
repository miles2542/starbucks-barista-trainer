// Mode 1: Rapid Spec & Formula Quiz Component
import { RECIPES, SIZES, SIZE_NAMES } from '../data/recipes.js';
import { updateSRSItem } from '../engine/srs.js';
import { recordDrillResult } from '../utils/storage.js';

export class Mode1Quiz {
  constructor(containerEl, onComplete) {
    this.container = containerEl;
    this.onComplete = onComplete;
    this.currentDrill = null;
  }

  startNewDrill(drillItem) {
    this.currentDrill = drillItem;
    this.render();
  }

  render() {
    if (!this.currentDrill) return;

    const { recipe, size } = this.currentDrill;
    const isHot = recipe.temp === 'hot';

    this.container.innerHTML = `
      <div class="quiz-card card-glass">
        <div class="quiz-header">
          <div class="quiz-meta-row">
            <div>
              <span class="quiz-badge ${recipe.temp}">${recipe.temp.toUpperCase()}</span>
              <span class="quiz-size">${SIZE_NAMES[size]}</span>
            </div>
            <button id="refreshQuizBtn" class="btn btn-secondary btn-sm" title="Skip to another drink">
              🔄 Refresh Drink
            </button>
          </div>
          <h2 class="quiz-title">${recipe.name} (${recipe.code})</h2>
        </div>

        <form id="quizForm" class="quiz-form">
          <div class="form-grid">
            <!-- Q-Shots -->
            <div class="form-group">
              <label for="shotsInput">Q-Shots Count:</label>
              <input type="number" id="shotsInput" min="0" max="10" required autofocus placeholder="e.g. 2">
            </div>

            <!-- Classic / Syrup Pumps -->
            <div class="form-group">
              <label for="pumpsInput">${recipe.syrupName} Pumps:</label>
              <input type="number" id="pumpsInput" min="0" max="10" required placeholder="e.g. 3">
            </div>

            <!-- Flavor Syrup Rule check if applicable -->
            ${recipe.code === 'CM' ? `
              <div class="form-group">
                <label for="cmFlavorSelect">CM Flavor Syrup Constraint:</label>
                <select id="cmFlavorSelect" required>
                  <option value="">-- Select Flavor --</option>
                  <option value="Vanilla">Vanilla Syrup Only</option>
                  <option value="Caramel">Caramel Syrup</option>
                  <option value="Hazelnut">Hazelnut Syrup</option>
                  <option value="Any">Any Flavor Syrup</option>
                </select>
              </div>
            ` : ''}

            <!-- Steam Milk Duration (if hot) -->
            ${isHot ? `
              <div class="form-group">
                <label for="steamInput">Milk Steam Time:</label>
                <select id="steamInput" required>
                  <option value="">-- Select Steam Time --</option>
                  <option value="1-3s (no foam)">1-3s (no foam)</option>
                  <option value="1-3s (standard)">1-3s (standard foam)</option>
                  <option value="3-5s (extra foam)">3-5s (extra foam)</option>
                  <option value="No Steam">No Steam (Cold Pour)</option>
                </select>
              </div>
            ` : ''}

            <!-- Special Action / Stir Rule -->
            ${recipe.stirSpoon ? `
              <div class="form-group full-width">
                <label class="checkbox-label">
                  <input type="checkbox" id="stirSpoonCheck">
                  Requires Stirring/Mixing with Spoon
                </label>
              </div>
            ` : ''}
          </div>

          <div class="quiz-actions">
            <button type="submit" class="btn btn-primary btn-lg full-width">Submit Answer [Enter]</button>
          </div>
        </form>

        <div id="quizResult" class="quiz-result hidden"></div>
      </div>
    `;

    const refreshBtn = this.container.querySelector('#refreshQuizBtn');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        if (this.onComplete) this.onComplete();
      });
    }

    const form = this.container.querySelector('#quizForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.evaluateAnswer();
    });
  }

  evaluateAnswer() {
    const { recipe, size, itemKey } = this.currentDrill;
    const isHot = recipe.temp === 'hot';

    const userShots = parseInt(this.container.querySelector('#shotsInput').value, 10);
    const userPumps = parseInt(this.container.querySelector('#pumpsInput').value, 10);

    const expectedShots = recipe.shots[size];
    const expectedPumps = recipe.pumps[size];

    let isCorrect = true;
    const errors = [];

    if (userShots !== expectedShots) {
      isCorrect = false;
      errors.push(`Shots: Expected ${expectedShots}, got ${userShots}`);
    }

    if (userPumps !== expectedPumps) {
      isCorrect = false;
      errors.push(`${recipe.syrupName}: Expected ${expectedPumps} pumps, got ${userPumps}`);
    }

    if (recipe.code === 'CM') {
      const cmFlavor = this.container.querySelector('#cmFlavorSelect').value;
      if (cmFlavor !== 'Vanilla') {
        isCorrect = false;
        errors.push(`CM Syrup Rule: Caramel Macchiato MUST use Vanilla Syrup only!`);
      }
    }

    if (isHot) {
      const userSteam = this.container.querySelector('#steamInput').value;
      if (userSteam !== recipe.steamTime) {
        isCorrect = false;
        errors.push(`Steam Time: Expected '${recipe.steamTime}', got '${userSteam}'`);
      }
    }

    if (recipe.stirSpoon) {
      const userStir = this.container.querySelector('#stirSpoonCheck').checked;
      if (!userStir) {
        isCorrect = false;
        errors.push(`Stir Rule: ${recipe.name} MUST be stirred with spoon!`);
      }
    }

    const quality = isCorrect ? 5 : 0;
    updateSRSItem(recipe.id, size, quality);
    recordDrillResult(itemKey, isCorrect, { mode: 'mode1', errors });

    const resultEl = this.container.querySelector('#quizResult');
    resultEl.classList.remove('hidden');

    if (isCorrect) {
      resultEl.className = 'quiz-result result-success';
      resultEl.innerHTML = `
        <div class="result-icon">✓</div>
        <h3>EXCELLENT! PERFECT RECALL!</h3>
        <p>${recipe.name} (${SIZE_NAMES[size]}): ${expectedShots} shots, ${expectedPumps} pumps ${recipe.syrupName}${isHot ? `, Steam: ${recipe.steamTime}` : ''}.</p>
        <button id="nextDrillBtn" class="btn btn-accent mt-4">Next Question →</button>
      `;
    } else {
      resultEl.className = 'quiz-result result-error';
      resultEl.innerHTML = `
        <div class="result-icon">✗</div>
        <h3>MISSED SPECIFICATIONS!</h3>
        <ul class="error-list">
          ${errors.map(err => `<li>${err}</li>`).join('')}
        </ul>
        <div class="correction-box">
          <strong>Correct Recipe Spec:</strong><br>
          Shots: ${expectedShots} | ${recipe.syrupName}: ${expectedPumps} pumps
          ${isHot ? `| Steam: ${recipe.steamTime}` : ''}
          ${recipe.stirSpoon ? '| Requires Spoon Stirring' : ''}
        </div>
        <button id="nextDrillBtn" class="btn btn-accent mt-4">Try Next →</button>
      `;
    }

    this.container.querySelector('#nextDrillBtn').focus();
    this.container.querySelector('#nextDrillBtn').addEventListener('click', () => {
      if (this.onComplete) this.onComplete();
    });
  }
}
