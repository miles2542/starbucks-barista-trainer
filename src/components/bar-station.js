// Mode 2: Bar Station Simulator Interactive Component
import { generateRandomOrder, renderTicketHTML } from './ticket.js';
import { createColdCupSVG } from './cold-cup.js';
import { createPitcherSVG } from './pitcher.js';
import { createHotCupSVG } from './hot-cup.js';
import { validateDrinkAssembly } from '../engine/validator.js';
import { updateSRSItem, getSRSItemKey } from '../engine/srs.js';
import { recordDrillResult } from '../utils/storage.js';
import { MILKS } from '../data/recipes.js';

export class BarStation {
  constructor(containerEl, onNextDrill) {
    this.container = containerEl;
    this.onNextDrill = onNextDrill;
    this.currentOrder = null;
    this.userSteps = [];
    this.selectedMilk = MILKS[0]; // Whole Milk default
    this.boundKeyHandler = this.handleKeyPress.bind(this);
  }

  startOrder(order = null) {
    this.currentOrder = order || generateRandomOrder();
    this.userSteps = [];
    this.selectedMilk = MILKS[0];
    this.render();
    this.attachEventListeners();
  }

  render() {
    if (!this.currentOrder) return;

    const { recipe, size } = this.currentOrder;
    const isHot = recipe.temp === 'hot';

    // Calculate vessel liquid heights based on user steps
    let milkFillPct = 0;
    let iceFillPct = 0;
    let pitcherMilkPct = 0;
    let activeTarget = null;

    for (const step of this.userSteps) {
      if (step.type === 'STEAM_MILK') {
        pitcherMilkPct = 85;
      }
      if (step.type === 'POUR_MILK') {
        milkFillPct = step.target === 'top_line' ? 78 : (step.target === '12mm_rim' ? 88 : 55);
        activeTarget = step.target;
      }
      if (step.type === 'ADD_ICE') {
        iceFillPct = step.target === '6mm_rim' ? 95 : 88;
        activeTarget = step.target;
      }
    }

    this.container.innerHTML = `
      <div class="bar-station-layout">
        <!-- Left Panel: Ticket Sticker -->
        <div class="station-side ticket-side">
          <div class="side-header">
            <span class="side-title font-mono">1. TICKET STICKER</span>
            <button id="refreshTicketBtn" class="btn btn-secondary btn-sm" title="Refresh order ticket">🔄 Refresh</button>
          </div>
          ${renderTicketHTML(this.currentOrder)}
          <div class="hotkey-tip card-glass mt-4">
            <div class="tip-title">⚡ FAST HOTKEYS:</div>
            <div class="hotkey-grid">
              <span><b>1-5</b> Pumps/Shots</span>
              <span><b>M</b> Select Milk</span>
              <span><b>P</b> Pour Milk</span>
              <span><b>I</b> Add Ice</span>
              <span><b>Q</b> Pull Shots</span>
              <span><b>T</b> Stir Spoon</span>
              <span><b>D</b> Toppings</span>
              <span><b>L</b> Put Lid</span>
              <span><b>Enter</b> Submit</span>
            </div>
          </div>
        </div>

        <!-- Center Panel: Vessel Visualizer -->
        <div class="station-center vessel-side">
          <div class="side-title font-mono">2. CUP ASSEMBLY CANVAS</div>
          <div class="vessels-stage">
            ${isHot ? `
              ${createPitcherSVG(pitcherMilkPct, activeTarget)}
              ${createHotCupSVG(milkFillPct, activeTarget)}
            ` : `
              ${createColdCupSVG(milkFillPct, iceFillPct, activeTarget)}
            `}
          </div>

          <!-- Step Sequence History Log -->
          <div class="step-sequence-box card-glass">
            <div class="sequence-header">
              <span>POURING SEQUENCE STEPS (${this.userSteps.length})</span>
              <button id="resetStepsBtn" class="btn btn-sm btn-danger">Clear [Backspace]</button>
            </div>
            <ul class="sequence-list">
              ${this.userSteps.length === 0 ? `
                <li class="empty-step">No steps taken yet. Perform bar actions below in exact order!</li>
              ` : `
                ${this.userSteps.map((step, idx) => `
                  <li class="step-item">
                    <span class="step-num">${idx + 1}.</span>
                    <span class="step-desc">${formatStepSummary(step)}</span>
                  </li>
                `).join('')}
              `}
            </ul>
          </div>
        </div>

        <!-- Right Panel: Action Control Deck -->
        <div class="station-side control-side">
          <div class="side-title font-mono">3. BAR ACTIONS</div>

          <div class="controls-deck card-glass">
            <!-- Milk Selector -->
            <div class="control-group">
              <label>Select Milk Type [M]:</label>
              <div class="btn-group">
                ${MILKS.map(m => `
                  <button class="btn btn-sm milk-btn ${this.selectedMilk.id === m.id ? 'active' : ''}" data-milk="${m.id}">
                    ${m.code}
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Action Buttons Grid -->
            <div class="action-buttons-grid">
              <!-- Syrup Action -->
              <div class="action-card">
                <div class="action-title">PUMP SYRUP</div>
                <div class="flex-row gap-2">
                  <select id="syrupTypeSelect">
                    <option value="Vanilla Syrup">Vanilla Syrup</option>
                    <option value="Mocha Sauce">Mocha Sauce</option>
                    <option value="Classic Syrup">Classic Syrup</option>
                  </select>
                  <input type="number" id="syrupPumpsInput" min="1" max="10" value="2" style="width: 55px;">
                  <button id="addSyrupBtn" class="btn btn-primary btn-sm">Add</button>
                </div>
              </div>

              <!-- Shots Action -->
              <div class="action-card">
                <div class="action-title">QUEUE Q-SHOTS [Q]</div>
                <div class="flex-row gap-2">
                  <input type="number" id="shotsCountInput" min="1" max="10" value="${recipe.shots[size]}" style="width: 55px;">
                  <select id="shotPlacementSelect">
                    <option value="bottom">Bottom of Cup</option>
                    <option value="top">Pour ON TOP (Macchiato)</option>
                  </select>
                  <button id="addShotsBtn" class="btn btn-primary btn-sm">Pull</button>
                </div>
              </div>

              <!-- Stir Spoon Action -->
              <div class="action-card">
                <div class="action-title">STIR SPOON [T]</div>
                <button id="stirSpoonBtn" class="btn btn-secondary btn-sm full-width">Stir Spoon (Mocha)</button>
              </div>

              <!-- Steam Milk (Hot Only) -->
              ${isHot ? `
                <div class="action-card">
                  <div class="action-title">STEAM MILK [S]</div>
                  <div class="flex-row gap-2">
                    <select id="steamFoamSelect">
                      <option value="no_foam">1-3s (no foam)</option>
                      <option value="standard">1-3s (standard)</option>
                    </select>
                    <button id="steamMilkBtn" class="btn btn-primary btn-sm">Steam</button>
                  </div>
                </div>
              ` : ''}

              <!-- Pour Milk Action -->
              <div class="action-card">
                <div class="action-title">POUR MILK [P]</div>
                <div class="flex-row gap-2">
                  <select id="milkLineSelect">
                    ${isHot ? `
                      <option value="12mm_rim">12mm from Rim (Hot Cup)</option>
                    ` : `
                      <option value="top_line">Top Line (Cold Cup)</option>
                      <option value="middle_line">Middle Line</option>
                    `}
                  </select>
                  <button id="pourMilkBtn" class="btn btn-primary btn-sm">Pour</button>
                </div>
              </div>

              <!-- Add Ice Action (Iced Only) -->
              ${!isHot ? `
                <div class="action-card">
                  <div class="action-title">ADD ICE [I]</div>
                  <div class="flex-row gap-2">
                    <select id="iceLineSelect">
                      <option value="6mm_rim">6mm from Rim (Mocha)</option>
                      <option value="12mm_rim">12mm from Rim (Macchiato)</option>
                    </select>
                    <button id="addIceBtn" class="btn btn-primary btn-sm">Add Ice</button>
                  </div>
                </div>
              ` : ''}

              <!-- Topping Action -->
              <div class="action-card">
                <div class="action-title">TOPPING [D]</div>
                <div class="flex-row gap-2">
                  <select id="toppingSelect">
                    <option value="whip_cream">Whipping Cream (Stir & Top)</option>
                    <option value="caramel_drizzle">Caramel Sauce (7-7-2)</option>
                  </select>
                  <button id="addToppingBtn" class="btn btn-primary btn-sm">Apply</button>
                </div>
              </div>

              <!-- Lid Selection -->
              <div class="action-card">
                <div class="action-title">PUT LID [L]</div>
                <div class="flex-row gap-2">
                  <button id="flatLidBtn" class="btn btn-secondary btn-sm flex-1">Flat Lid</button>
                  <button id="domeCapBtn" class="btn btn-secondary btn-sm flex-1">Dome Cap</button>
                </div>
              </div>
            </div>

            <!-- Submit Final Cup Button -->
            <button id="submitCupBtn" class="btn btn-accent btn-lg full-width mt-3">
              FINISH & CONNECT [ENTER]
            </button>
          </div>
        </div>
      </div>

      <!-- Result Modal Overlay -->
      <div id="simResultModal" class="modal-overlay hidden">
        <div class="modal-content card-glass">
          <div id="modalBody"></div>
        </div>
      </div>
    `;
  }

  attachEventListeners() {
    window.removeEventListener('keydown', this.boundKeyHandler);
    window.addEventListener('keydown', this.boundKeyHandler);

    // Refresh Ticket Button
    const refreshBtn = this.container.querySelector('#refreshTicketBtn');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        if (this.onNextDrill) this.onNextDrill();
      });
    }

    // Milk selection buttons
    this.container.querySelectorAll('.milk-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const milkId = e.target.dataset.milk;
        this.selectedMilk = MILKS.find(m => m.id === milkId);
        this.render();
        this.attachEventListeners();
      });
    });

    // Add Syrup
    const addSyrupBtn = this.container.querySelector('#addSyrupBtn');
    if (addSyrupBtn) {
      addSyrupBtn.addEventListener('click', () => {
        const name = this.container.querySelector('#syrupTypeSelect').value;
        const pumps = parseInt(this.container.querySelector('#syrupPumpsInput').value, 10);
        this.userSteps.push({ type: 'SYRUP', syrupName: name, pumps });
        this.render();
        this.attachEventListeners();
      });
    }

    // Queue Shots
    const addShotsBtn = this.container.querySelector('#addShotsBtn');
    if (addShotsBtn) {
      addShotsBtn.addEventListener('click', () => {
        const shots = parseInt(this.container.querySelector('#shotsCountInput').value, 10);
        const placement = this.container.querySelector('#shotPlacementSelect').value;
        this.userSteps.push({ type: 'SHOTS', shots, placement });
        this.render();
        this.attachEventListeners();
      });
    }

    // Stir Spoon
    const stirSpoonBtn = this.container.querySelector('#stirSpoonBtn');
    if (stirSpoonBtn) {
      stirSpoonBtn.addEventListener('click', () => {
        this.userSteps.push({ type: 'ACTION', action: 'STIR_SPOON' });
        this.render();
        this.attachEventListeners();
      });
    }

    // Steam Milk
    const steamMilkBtn = this.container.querySelector('#steamMilkBtn');
    if (steamMilkBtn) {
      steamMilkBtn.addEventListener('click', () => {
        const foam = this.container.querySelector('#steamFoamSelect').value;
        this.userSteps.push({
          type: 'STEAM_MILK',
          milkCode: this.selectedMilk.code,
          milkName: this.selectedMilk.name,
          foam,
          pitcherTarget: this.currentOrder.size
        });
        this.render();
        this.attachEventListeners();
      });
    }

    // Pour Milk
    const pourMilkBtn = this.container.querySelector('#pourMilkBtn');
    if (pourMilkBtn) {
      pourMilkBtn.addEventListener('click', () => {
        const target = this.container.querySelector('#milkLineSelect').value;
        this.userSteps.push({
          type: 'POUR_MILK',
          milkCode: this.selectedMilk.code,
          milkName: this.selectedMilk.name,
          target
        });
        this.render();
        this.attachEventListeners();
      });
    }

    // Add Ice
    const addIceBtn = this.container.querySelector('#addIceBtn');
    if (addIceBtn) {
      addIceBtn.addEventListener('click', () => {
        const target = this.container.querySelector('#iceLineSelect').value;
        this.userSteps.push({ type: 'ADD_ICE', target });
        this.render();
        this.attachEventListeners();
      });
    }

    // Add Topping
    const addToppingBtn = this.container.querySelector('#addToppingBtn');
    if (addToppingBtn) {
      addToppingBtn.addEventListener('click', () => {
        const topping = this.container.querySelector('#toppingSelect').value;
        const pattern = topping === 'caramel_drizzle' ? '7-7-2' : 'round_and_middle';
        this.userSteps.push({ type: 'TOPPING', topping, pattern });
        this.render();
        this.attachEventListeners();
      });
    }

    // Put Lid
    const flatLidBtn = this.container.querySelector('#flatLidBtn');
    const domeCapBtn = this.container.querySelector('#domeCapBtn');
    if (flatLidBtn) {
      flatLidBtn.addEventListener('click', () => {
        this.userSteps.push({ type: 'LID', lid: 'flat_lid' });
        this.render();
        this.attachEventListeners();
      });
    }
    if (domeCapBtn) {
      domeCapBtn.addEventListener('click', () => {
        this.userSteps.push({ type: 'LID', lid: 'dome_cap' });
        this.render();
        this.attachEventListeners();
      });
    }

    // Clear steps
    const resetBtn = this.container.querySelector('#resetStepsBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        this.userSteps = [];
        this.render();
        this.attachEventListeners();
      });
    }

    // Submit Cup
    const submitBtn = this.container.querySelector('#submitCupBtn');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        this.validateAndShowResult();
      });
    }
  }

  handleKeyPress(e) {
    if (e.key === 'Backspace') {
      this.userSteps = [];
      this.render();
      this.attachEventListeners();
    } else if (e.key === 'Enter') {
      this.validateAndShowResult();
    }
  }

  validateAndShowResult() {
    window.removeEventListener('keydown', this.boundKeyHandler);
    const result = validateDrinkAssembly(this.currentOrder, this.userSteps);
    const itemKey = getSRSItemKey(this.currentOrder.recipe.id, this.currentOrder.size);

    const quality = result.isSuccess ? 5 : 0;
    updateSRSItem(itemKey, quality);
    recordDrillResult(itemKey, result.isSuccess, { mode: 'mode2', errors: result.errors });

    const modal = this.container.querySelector('#simResultModal');
    const body = this.container.querySelector('#modalBody');
    modal.classList.remove('hidden');

    if (result.isSuccess) {
      body.innerHTML = `
        <div class="result-icon success-icon">✓</div>
        <h2>PERFECT CUP FULFILLMENT!</h2>
        <p class="mt-2">Drink ${this.currentOrder.recipe.name} (${this.currentOrder.size.toUpperCase()}) prepared in exact pour sequence!</p>
        <div class="log-summary card-glass mt-3">
          ${result.stepLog.map(log => `<div>${log}</div>`).join('')}
        </div>
        <button id="modalNextBtn" class="btn btn-accent btn-lg mt-4 full-width">Next Customer Ticket [Enter] →</button>
      `;
    } else {
      body.innerHTML = `
        <div class="result-icon error-icon">✗</div>
        <h2>BAR DRINK ERROR!</h2>
        <div class="error-summary card-glass mt-3">
          <ul class="error-list">
            ${result.errors.map(err => `<li>${err}</li>`).join('')}
          </ul>
        </div>
        <button id="modalNextBtn" class="btn btn-accent btn-lg mt-4 full-width">Try Next Ticket →</button>
      `;
    }

    const nextBtn = body.querySelector('#modalNextBtn');
    nextBtn.focus();
    nextBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
      if (this.onNextDrill) this.onNextDrill();
    });
  }

  destroy() {
    window.removeEventListener('keydown', this.boundKeyHandler);
  }
}

function formatStepSummary(step) {
  if (step.type === 'SYRUP') return `Add ${step.pumps} pumps ${step.syrupName}`;
  if (step.type === 'SHOTS') return `Pull ${step.shots} Q-shots (${step.placement || 'bottom'})`;
  if (step.type === 'ACTION') return `Stir with spoon`;
  if (step.type === 'STEAM_MILK') return `Steam ${step.milkName} in Pitcher (${step.foam})`;
  if (step.type === 'POUR_MILK') return `Pour ${step.milkName} to ${step.target}`;
  if (step.type === 'ADD_ICE') return `Add ice to ${step.target}`;
  if (step.type === 'TOPPING') return `Apply ${step.topping} (${step.pattern || ''})`;
  if (step.type === 'LID') return `Put on ${step.lid}`;
  return step.type;
}
