// Hot Cup SVG Visualizer Component
// Features 12mm top rim line mark and Half Cup line mark for hot drink water pour targets
import { getStarbucksLogoSVG } from './logo.js';

export function createHotCupSVG(fillPct = 0, activeTarget = null) {
  return `
    <div class="vessel-container hot-cup-container">
      <div class="vessel-label">HOT CUP</div>
      <svg class="vessel-svg hot-cup-svg" viewBox="0 0 200 320" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="hotMilkGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#f8fafc" />
            <stop offset="100%" stop-color="#e2e8f0" />
          </linearGradient>
          <clipPath id="hotCupClip">
            <polygon points="40,280 160,280 175,40 25,40" />
          </clipPath>
        </defs>

        <!-- Paper Cup Body -->
        <polygon points="40,280 160,280 175,40 25,40" fill="#ffffff" stroke="var(--vessel-stroke)" stroke-width="2" />
        <ellipse cx="100" cy="40" rx="75" ry="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2" />

        <!-- Liquid Fill Layer -->
        <g clip-path="url(#hotCupClip)">
          ${fillPct > 0 ? `
            <rect x="0" y="${280 - (240 * (fillPct / 100))}" width="200" height="${240 * (fillPct / 100)}" fill="url(#hotMilkGrad)" opacity="0.95" />
          ` : ''}
        </g>

        <!-- Starbucks Siren Logo -->
        <g transform="translate(73, 132)">
          ${getStarbucksLogoSVG(54)}
        </g>

        <!-- 12mm Rim Line Mark (Y = 70) -->
        <line x1="28" y1="70" x2="172" y2="70" stroke="#f59e0b" stroke-width="3" stroke-dasharray="4 2" class="line-marker ${activeTarget === '12mm_rim' ? 'active-target' : ''}" data-line="12mm_rim" />
        <text x="178" y="74" class="line-text amber-text">12mm Rim</text>

        <!-- Half Cup Line Mark (Y = 160) -->
        <line x1="33" y1="160" x2="167" y2="160" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="3 2" class="line-marker ${activeTarget === 'half_cup' ? 'active-target' : ''}" data-line="half_cup" />
        <text x="178" y="164" class="line-text blue-text">Half Cup</text>
      </svg>
    </div>
  `;
}
