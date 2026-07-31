// Mode 2: Bar Station Simulator Interactive Component
import { generateRandomOrder, renderTicketHTML } from './ticket.js';
import { createColdCupSVG } from './cold-cup.js';
import { createPitcherSVG } from './pitcher.js';
import { createHotCupSVG } from './hot-cup.js';
import { validateDrinkAssembly } from '../engine/validator.js';
import { updateSRSItem } from '../engine/srs.js';
import { recordDrillResult } from '../utils/storage.js';
import { MILKS } from '../data/recipes.js';

export class BarStation {
  constructor(containerEl, onNextDrill) {
    this.container = containerEl;
    this.onNextDrill = onNextDrill;
    this.currentOrder = null;
    this.userSteps = [];
    this.selectedMilk = MILKS[0];
    this.selectedSyrupName = 'Asian Dolce Sauce';
    this.shotPlacement = 'bottom';
    this.boundKeyHandler = this.handleKeyPress.bind(this);
  }

  startOrder(order = null) {
    this.currentOrder = order || generateRandomOrder();
    this.userSteps = [];
    this.selectedMilk = MILKS[0];
    this.selectedSyrupName = this.currentOrder.recipe.syrupName || 'Asian Dolce Sauce';
    this.shotPlacement = 'bottom';
    this.render();
    this.attachEventListeners();
  }

  render() {
    if (!this.currentOrder) return;

    const { recipe } = this.currentOrder;
    const isHot = recipe.temp === 'hot';

    // Calculate vessel liquid heights based on user steps
    let milkFillPct = 0;
    let iceFillPct = 0;
    let pitcherMilkPct = 0;
    let activeTarget = null;

    for (const step of this.userSteps) {
      if (step.type === 'POUR_WATER') {
        milkFillPct = 50;
        activeTarget = step.target;
      }
      if (step.type === 'STEAM_MILK') {
        if (step.steamTime !== 'no_steam') pitcherMilkPct = 85;
      }
      if (step.type === 'POUR_MILK') {
        milkFillPct = step.target === 'top_line' ? 78 : (step.target === '12mm_rim' ? 88 : (step.target === 'logo_top' ? 68 : 55));
        activeTarget = step.target;
      }
      if (step.type === 'ADD_ICE') {
        iceFillPct = step.target === '6mm_rim' ? 95 : (step.target === '12mm_rim' ? 88 : 68);
        activeTarget = step.target;
      }
      if (step.type === 'POUR_FOAM') {
        iceFillPct = 95;
        activeTarget = step.target;
      }
    }

    this.container.innerHTML = `
      <div class="bar-station-layout">
        <!-- Left Panel: Ticket Sticker & Hotkeys -->
        <div class="station-side ticket-side">
          <div class="side-header">
            <span class="side-title font-mono">1. TICKET STICKER</span>
            <button id="refreshTicketBtn" class="btn btn-secondary btn-sm" title="Refresh order ticket">🔄 Refresh</button>
          </div>
          ${renderTicketHTML(this.currentOrder)}
          
          <div class="hotkey-tip card-glass mt-3">
            <div class="tip-title">⚡ INSTANT CHIPS & HOTKEYS:</div>
            <div class="hotkey-grid">
              <span><b>1-5</b> Pumps/Shots</span>
              <span><b>M</b> Select Milk</span>
              <span><b>P</b> Pour Milk</span>
              <span><b>I</b> Add Ice</span>
              <span><b>Q</b> Pull Shots</span>
              <span><b>T</b> Stir/Swirl</span>
              <span><b>D</b> Topping/Foam</span>
              <span><b>L</b> Put Lid</span>
              <span><b>Enter</b> Submit</span>
            </div>
          </div>
        </div>

        <!-- Center Panel: Vessel Visualizer & Step History -->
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

          <!-- Interactive Step Sequence Editor -->
          <div class="step-sequence-box card-glass">
            <div class="sequence-header">
              <span>POURING SEQUENCE STEPS (${this.userSteps.length})</span>
              <button id="resetStepsBtn" class="btn btn-sm btn-danger">Clear All [Backspace]</button>
            </div>
            <ul class="sequence-list">
              ${this.userSteps.length === 0 ? `
                <li class="empty-step">No steps taken yet. Tap action chips on the right in exact pour sequence!</li>
              ` : `
                ${this.userSteps.map((step, idx) => `
                  <li class="step-item" data-idx="${idx}">
                    <span class="step-num">${idx + 1}.</span>
                    <span class="step-desc">${formatStepSummary(step)}</span>
                    <div class="step-controls">
                      <button class="step-btn move-up-btn" data-idx="${idx}" title="Move Up" ${idx === 0 ? 'disabled' : ''}>↑</button>
                      <button class="step-btn move-down-btn" data-idx="${idx}" title="Move Down" ${idx === this.userSteps.length - 1 ? 'disabled' : ''}>↓</button>
                      <button class="step-btn delete-step-btn" data-idx="${idx}" title="Delete Step">✕</button>
                    </div>
                  </li>
                `).join('')}
              `}
            </ul>
          </div>
        </div>

        <!-- Right Panel: Always-Visible 1-Click Action Chips -->
        <div class="station-side control-side">
          <div class="side-title font-mono">3. BAR ACTIONS (ALWAYS VISIBLE)</div>

          <div class="controls-deck card-glass">
            <!-- Milk Selector Chips -->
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

            <!-- Action Chips Grid -->
            <div class="action-buttons-grid">
              <!-- Syrup Action Chips -->
              <div class="action-card">
                <div class="action-title">1-TAP PUMP SYRUP / SAUCE</div>
                <div class="chip-row mb-1">
                  <button class="chip-btn ${this.selectedSyrupName === 'Asian Dolce Sauce' ? 'active' : ''}" data-syrup="Asian Dolce Sauce">AD Sauce</button>
                  <button class="chip-btn ${this.selectedSyrupName === 'Mocha Sauce' ? 'active' : ''}" data-syrup="Mocha Sauce">Mocha</button>
                  <button class="chip-btn ${this.selectedSyrupName === 'Vanilla Syrup' ? 'active' : ''}" data-syrup="Vanilla Syrup">Vanilla</button>
                  <button class="chip-btn ${this.selectedSyrupName === 'Classic Syrup' ? 'active' : ''}" data-syrup="Classic Syrup">Classic</button>
                </div>
                <div class="chip-row">
                  <span class="chip-label">Pumps:</span>
                  ${[1, 2, 3, 4, 5].map(p => `
                    <button class="chip-btn pump-chip" data-pumps="${p}">+${p}</button>
                  `).join('')}
                </div>
              </div>

              <!-- Hot Water Chip -->
              <div class="action-card">
                <div class="action-title">POUR HOT WATER</div>
                <div class="chip-row">
                  <button id="hotWaterHalfChip" class="chip-btn flex-1">Hot Water to Half Cup</button>
                </div>
              </div>

              <!-- Shots Action Chips -->
              <div class="action-card">
                <div class="action-title">1-TAP QUEUE Q-SHOTS [Q]</div>
                <div class="chip-row mb-1">
                  <span class="chip-label">Placement:</span>
                  <button class="chip-btn ${this.shotPlacement === 'bottom' ? 'active' : ''}" data-placement="bottom">Bottom</button>
                  <button class="chip-btn ${this.shotPlacement === 'top' ? 'active' : ''}" data-placement="top">ON TOP</button>
                </div>
                <div class="chip-row">
                  ${[1, 2, 3, 4].map(s => `
                    <button class="chip-btn shot-chip flex-1" data-shots="${s}">${s} Shot${s > 1 ? 's' : ''}</button>
                  `).join('')}
                </div>
              </div>

              <!-- Stir & Swirl Action Chips -->
              <div class="action-card">
                <div class="action-title">MIX / STIR / SWIRL [T]</div>
                <div class="chip-row">
                  <button id="stirSpoonChip" class="chip-btn flex-1">Stir Spoon</button>
                  <button id="swirlCupChip" class="chip-btn flex-1">Swirl Cup</button>
                </div>
              </div>

              <!-- Steam Milk Chips (ALWAYS VISIBLE) -->
              <div class="action-card">
                <div class="action-title">STEAM MILK [S] (ALWAYS VISIBLE)</div>
                <div class="chip-row">
                  <button class="chip-btn steam-chip flex-1" data-foam="no_steam" data-time="no_steam">No Steam (Cold)</button>
                  <button class="chip-btn steam-chip flex-1" data-foam="no_foam" data-time="1-3s">1-3s (No Foam)</button>
                  <button class="chip-btn steam-chip flex-1" data-foam="standard" data-time="1-3s">1-3s (Standard)</button>
                </div>
              </div>

              <!-- Pour Milk Chips (ALWAYS VISIBLE) -->
              <div class="action-card">
                <div class="action-title">POUR MILK TO LINE [P] (ALWAYS VISIBLE)</div>
                <div class="chip-row">
                  <button class="chip-btn pour-milk-chip flex-1" data-target="middle_line">Middle Line</button>
                  <button class="chip-btn pour-milk-chip flex-1" data-target="top_line">Top Line</button>
                  <button class="chip-btn pour-milk-chip flex-1" data-target="logo_top">Top of Logo</button>
                  <button class="chip-btn pour-milk-chip flex-1" data-target="12mm_rim">12mm Rim</button>
                </div>
              </div>

              <!-- Add Ice Chips (ALWAYS VISIBLE) -->
              <div class="action-card">
                <div class="action-title">ADD ICE TO LINE [I] (ALWAYS VISIBLE)</div>
                <div class="chip-row">
                  <button class="chip-btn ice-chip flex-1" data-target="logo_top">Top of Logo</button>
                  <button class="chip-btn ice-chip flex-1" data-target="12mm_rim">12mm Rim</button>
                  <button class="chip-btn ice-chip flex-1" data-target="6mm_rim">6mm Rim</button>
                </div>
              </div>

              <!-- Cold Foam Chips -->
              <div class="action-card">
                <div class="action-title">POUR COLD FOAM</div>
                <div class="chip-row">
                  <button class="chip-btn foam-chip flex-1" data-foam="scde_foam">SCDE Foam to 6mm</button>
                  <button class="chip-btn foam-chip flex-1" data-foam="coconut_foam">Coconut Foam to 6mm</button>
                </div>
              </div>

              <!-- Topping Action Chips -->
              <div class="action-card">
                <div class="action-title">ADD TOPPING [D]</div>
                <div class="chip-row mb-1">
                  <button class="chip-btn topping-chip flex-1" data-topping="whip_cream" data-pattern="round_and_middle">Whip Cream</button>
                  <button class="chip-btn topping-chip flex-1" data-topping="caramel_drizzle" data-pattern="7-7-2">Caramel 7-7-2</button>
                </div>
                <div class="chip-row">
                  <button class="chip-btn topping-chip flex-1" data-topping="cinnamon_powder" data-pattern="3-4_shakes">Cinnamon (3-4 Shakes)</button>
                  <button class="chip-btn topping-chip flex-1" data-topping="coffee_powder" data-pattern="3-4_shakes">Coffee Powder (3-4 Shakes)</button>
                </div>
              </div>

              <!-- Lid Selection Chips -->
              <div class="action-card">
                <div class="action-title">PUT LID [L]</div>
                <div class="chip-row">
                  <button class="chip-btn lid-chip flex-1" data-lid="flat_lid">Flat Lid</button>
                  <button class="chip-btn lid-chip flex-1" data-lid="dome_cap">Dome Cap</button>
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
        const milkId = e.currentTarget.dataset.milk;
        this.selectedMilk = MILKS.find(m => m.id === milkId);
        this.render();
        this.attachEventListeners();
      });
    });

    // Syrup type selection chips
    this.container.querySelectorAll('[data-syrup]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.selectedSyrupName = e.currentTarget.dataset.syrup;
        this.render();
        this.attachEventListeners();
      });
    });

    // 1-Tap Pump Chips
    this.container.querySelectorAll('.pump-chip').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const pumps = parseInt(e.currentTarget.dataset.pumps, 10);
        this.userSteps.push({ type: 'SYRUP', syrupName: this.selectedSyrupName, pumps });
        this.render();
        this.attachEventListeners();
      });
    });

    // Hot Water Chip
    const hotWaterChip = this.container.querySelector('#hotWaterHalfChip');
    if (hotWaterChip) {
      hotWaterChip.addEventListener('click', () => {
        this.userSteps.push({ type: 'POUR_WATER', target: 'half_cup', label: 'Poured Hot Water to Half Cup' });
        this.render();
        this.attachEventListeners();
      });
    }

    // Shot Placement chips
    this.container.querySelectorAll('[data-placement]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.shotPlacement = e.currentTarget.dataset.placement;
        this.render();
        this.attachEventListeners();
      });
    });

    // 1-Tap Shot Chips
    this.container.querySelectorAll('.shot-chip').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const shots = parseInt(e.currentTarget.dataset.shots, 10);
        this.userSteps.push({ type: 'SHOTS', shots, placement: this.shotPlacement });
        this.render();
        this.attachEventListeners();
      });
    });

    // Stir Spoon & Swirl Cup chips
    const stirSpoonChip = this.container.querySelector('#stirSpoonChip');
    const swirlCupChip = this.container.querySelector('#swirlCupChip');
    if (stirSpoonChip) {
      stirSpoonChip.addEventListener('click', () => {
        this.userSteps.push({ type: 'ACTION', action: 'STIR_SPOON', label: 'Stirred with Spoon' });
        this.render();
        this.attachEventListeners();
      });
    }
    if (swirlCupChip) {
      swirlCupChip.addEventListener('click', () => {
        this.userSteps.push({ type: 'ACTION', action: 'SWIRL_CUP', label: 'Swirled Cup to Mix' });
        this.render();
        this.attachEventListeners();
      });
    }

    // Steam Milk chips
    this.container.querySelectorAll('.steam-chip').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const foam = e.currentTarget.dataset.foam;
        const time = e.currentTarget.dataset.time;
        this.userSteps.push({
          type: 'STEAM_MILK',
          milkCode: this.selectedMilk.code,
          milkName: this.selectedMilk.name,
          foam,
          steamTime: time,
          pitcherTarget: this.currentOrder.size
        });
        this.render();
        this.attachEventListeners();
      });
    });

    // Pour Milk chips
    this.container.querySelectorAll('.pour-milk-chip').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const target = e.currentTarget.dataset.target;
        this.userSteps.push({
          type: 'POUR_MILK',
          milkCode: this.selectedMilk.code,
          milkName: this.selectedMilk.name,
          target
        });
        this.render();
        this.attachEventListeners();
      });
    });

    // Add Ice chips
    this.container.querySelectorAll('.ice-chip').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const target = e.currentTarget.dataset.target;
        this.userSteps.push({ type: 'ADD_ICE', target });
        this.render();
        this.attachEventListeners();
      });
    });

    // Cold Foam chips
    this.container.querySelectorAll('.foam-chip').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const foamType = e.currentTarget.dataset.foam;
        this.userSteps.push({ type: 'POUR_FOAM', foamType, target: '6mm_rim' });
        this.render();
        this.attachEventListeners();
      });
    });

    // Topping chips
    this.container.querySelectorAll('.topping-chip').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const topping = e.currentTarget.dataset.topping;
        const pattern = e.currentTarget.dataset.pattern;
        this.userSteps.push({ type: 'TOPPING', topping, pattern });
        this.render();
        this.attachEventListeners();
      });
    });

    // Lid chips
    this.container.querySelectorAll('.lid-chip').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const lid = e.currentTarget.dataset.lid;
        this.userSteps.push({ type: 'LID', lid });
        this.render();
        this.attachEventListeners();
      });
    });

    // Step Sequence Controls: Move Up, Move Down, Delete
    this.container.querySelectorAll('.move-up-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.currentTarget.dataset.idx, 10);
        if (idx > 0) {
          const temp = this.userSteps[idx];
          this.userSteps[idx] = this.userSteps[idx - 1];
          this.userSteps[idx - 1] = temp;
          this.render();
          this.attachEventListeners();
        }
      });
    });

    this.container.querySelectorAll('.move-down-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.currentTarget.dataset.idx, 10);
        if (idx < this.userSteps.length - 1) {
          const temp = this.userSteps[idx];
          this.userSteps[idx] = this.userSteps[idx + 1];
          this.userSteps[idx + 1] = temp;
          this.render();
          this.attachEventListeners();
        }
      });
    });

    this.container.querySelectorAll('.delete-step-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.currentTarget.dataset.idx, 10);
        this.userSteps.splice(idx, 1);
        this.render();
        this.attachEventListeners();
      });
    });

    // Reset all steps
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

    const quality = result.isSuccess ? 5 : 0;
    updateSRSItem(this.currentOrder.recipe.id, this.currentOrder.size, quality);
    recordDrillResult(`${this.currentOrder.recipe.id}:${this.currentOrder.size}`, result.isSuccess, { mode: 'mode2', errors: result.errors });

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
  if (step.type === 'POUR_WATER') return `Pour Hot Water to Half Cup`;
  if (step.type === 'SHOTS') return `Pull ${step.shots} Q-shots (${step.placement || 'bottom'})`;
  if (step.type === 'ACTION') return step.label || `Perform action`;
  if (step.type === 'STEAM_MILK') return step.steamTime === 'no_steam' ? `No Steam (Cold)` : `Steam ${step.milkName} (${step.foam})`;
  if (step.type === 'POUR_MILK') return `Pour ${step.milkName} to ${formatLineName(step.target)}`;
  if (step.type === 'ADD_ICE') return `Add ice to ${formatLineName(step.target)}`;
  if (step.type === 'POUR_FOAM') return `Pour ${step.foamType === 'scde_foam' ? 'SCDE Foam' : 'Coconut Foam'} to 6mm`;
  if (step.type === 'TOPPING') return `Apply ${formatToppingName(step.topping)}`;
  if (step.type === 'LID') return `Put on ${step.lid === 'dome_cap' ? 'Dome Cap' : 'Flat Lid'}`;
  return step.type;
}

function formatLineName(key) {
  const names = {
    'top_line': 'Top Line',
    'middle_line': 'Middle Line',
    'bottom_line': 'Bottom Line',
    'logo_top': 'Top of Logo',
    'half_cup': 'Half Cup',
    '6mm_rim': '6mm Rim',
    '12mm_rim': '12mm Rim'
  };
  return names[key] || key;
}

function formatToppingName(key) {
  const names = {
    'whip_cream': 'Whip Cream',
    'caramel_drizzle': 'Caramel 7-7-2',
    'cinnamon_powder': 'Cinnamon (3-4 Shakes)',
    'coffee_powder': 'Coffee Powder (3-4 Shakes)'
  };
  return names[key] || key;
}
