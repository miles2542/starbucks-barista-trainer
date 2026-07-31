// Cold Cup SVG Visualizer Component
// Features fill lines (bottom, middle, logo top, 6mm below top, top line, 12mm rim, 6mm rim) and official Siren logo.

import { getStarbucksLogoSVG } from './logo.js';

export function createColdCupSVG(milkFillPct = 0, iceFillPct = 0, activeTarget = null) {
  return `
    <div class="vessel-container cold-cup-container">
      <div class="vessel-label">COLD CUP</div>
      <svg class="vessel-svg cold-cup-svg" viewBox="0 0 200 320" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="milkGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#f8fafc" stop-opacity="0.95" />
            <stop offset="100%" stop-color="#f1f5f9" stop-opacity="0.95" />
          </linearGradient>
          <linearGradient id="iceGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.75" />
            <stop offset="100%" stop-color="#bae6fd" stop-opacity="0.75" />
          </linearGradient>
          <clipPath id="coldCupClip">
            <polygon points="35,280 165,280 180,40 20,40" />
          </clipPath>
        </defs>

        <!-- Outer Cup Shell -->
        <polygon points="35,280 165,280 180,40 20,40" fill="rgba(255,255,255,0.06)" stroke="var(--vessel-stroke)" stroke-width="2.5" />
        <!-- Cup Mouth Rim -->
        <ellipse cx="100" cy="40" rx="80" ry="8" fill="rgba(255,255,255,0.15)" stroke="var(--vessel-stroke)" stroke-width="2" />

        <!-- Liquid Fill Layer -->
        <g clip-path="url(#coldCupClip)">
          ${milkFillPct > 0 ? `
            <rect x="0" y="${280 - (240 * (milkFillPct / 100))}" width="200" height="${240 * (milkFillPct / 100)}" fill="url(#milkGrad)" />
          ` : ''}
          ${iceFillPct > 0 ? `
            <rect x="0" y="${280 - (240 * (iceFillPct / 100))}" width="200" height="${240 * (iceFillPct / 100)}" fill="url(#iceGrad)" />
          ` : ''}
        </g>

        <!-- Official Starbucks Siren Logo in Middle -->
        <g transform="translate(64, 124)">
          ${getStarbucksLogoSVG(72)}
        </g>

        <!-- Cup Fill Lines -->
        <!-- 6mm Rim Line (Y = 55) -->
        <line x1="22" y1="55" x2="178" y2="55" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 2" class="line-marker ${activeTarget === '6mm_rim' ? 'active-target' : ''}" data-line="6mm_rim" />
        <text x="183" y="58" class="line-text red-text">6mm Rim</text>

        <!-- 12mm Rim Line (Y = 70) -->
        <line x1="24" y1="70" x2="176" y2="70" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 2" class="line-marker ${activeTarget === '12mm_rim' ? 'active-target' : ''}" data-line="12mm_rim" />
        <text x="183" y="73" class="line-text amber-text">12mm Rim</text>

        <!-- Top Line (Y = 100) -->
        <line x1="26" y1="100" x2="174" y2="100" stroke="#1e293b" stroke-width="3" class="line-marker ${activeTarget === 'top_line' ? 'active-target' : ''}" data-line="top_line" />
        <text x="183" y="104" class="line-text">Top Line</text>

        <!-- 6mm Below Top Line (Y = 114) -->
        <line x1="27" y1="114" x2="173" y2="114" stroke="#ec4899" stroke-width="2.5" stroke-dasharray="3 2" class="line-marker ${activeTarget === '6mm_below_top_line' ? 'active-target' : ''}" data-line="6mm_below_top_line" />
        <text x="183" y="118" class="line-text pink-text">6mm Below Top</text>

        <!-- Logo Top Line (Y = 128) -->
        <line x1="28" y1="128" x2="172" y2="128" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="3 2" class="line-marker ${activeTarget === 'logo_top' ? 'active-target' : ''}" data-line="logo_top" />
        <text x="183" y="132" class="line-text blue-text">Logo Top</text>

        <!-- Middle Line (Y = 160) -->
        <line x1="30" y1="160" x2="170" y2="160" stroke="#1e293b" stroke-width="3" class="line-marker ${activeTarget === 'middle_line' ? 'active-target' : ''}" data-line="middle_line" />
        <text x="183" y="164" class="line-text">Mid Line</text>

        <!-- Bottom Line (Y = 220) -->
        <line x1="33" y1="220" x2="167" y2="220" stroke="#1e293b" stroke-width="3" class="line-marker ${activeTarget === 'bottom_line' ? 'active-target' : ''}" data-line="bottom_line" />
        <text x="183" y="224" class="line-text">Bot Line</text>
      </svg>
    </div>
  `;
}
