// Steaming Milk Pitcher SVG Visualizer Component
// Features 4 size fill lines (Short, Tall, Grande, Venti) + Max line

export function createPitcherSVG(milkFillPct = 0, activeTarget = null) {
  return `
    <div class="vessel-container pitcher-container">
      <div class="vessel-label">STEAMING PITCHER</div>
      <svg class="vessel-svg pitcher-svg" viewBox="0 0 220 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#64748b" />
            <stop offset="30%" stop-color="#cbd5e1" />
            <stop offset="70%" stop-color="#94a3b8" />
            <stop offset="100%" stop-color="#475569" />
          </linearGradient>
          <linearGradient id="steamedMilkGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#f8fafc" />
            <stop offset="90%" stop-color="#ffffff" />
            <stop offset="100%" stop-color="#f1f5f9" />
          </linearGradient>
          <clipPath id="pitcherClip">
            <!-- Metallic Pitcher Body Outline -->
            <path d="M 40,260 L 160,260 L 175,80 L 195,50 L 170,50 L 30,50 L 40,260 Z" />
          </clipPath>
        </defs>

        <!-- Pitcher Handle -->
        <path d="M 170,70 C 230,90 230,220 155,240" fill="none" stroke="#64748b" stroke-width="14" stroke-linecap="round" />
        <path d="M 170,70 C 230,90 230,220 155,240" fill="none" stroke="#e2e8f0" stroke-width="6" stroke-linecap="round" />

        <!-- Outer Metallic Pitcher Shell -->
        <path d="M 40,260 L 160,260 L 175,80 L 195,50 L 170,50 L 30,50 L 40,260 Z" fill="url(#metalGrad)" stroke="#334155" stroke-width="2" />

        <!-- Steamed Milk Fill Layer -->
        <g clip-path="url(#pitcherClip)">
          ${milkFillPct > 0 ? `
            <rect x="0" y="${260 - (210 * (milkFillPct / 100))}" width="220" height="${210 * (milkFillPct / 100)}" fill="url(#steamedMilkGrad)" opacity="0.9" />
          ` : ''}
        </g>

        <!-- Pitcher Etched Lines -->
        <!-- MAX Line (Y = 65) -->
        <line x1="33" y1="65" x2="173" y2="65" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 2" class="line-marker ${activeTarget === 'max_line' ? 'active-target' : ''}" data-line="max_line" />
        <text x="5" y="68" class="line-text red-text">MAX</text>

        <!-- Venti Line (Y = 100) -->
        <line x1="34" y1="100" x2="173" y2="100" stroke="#f8fafc" stroke-width="2.5" class="line-marker ${activeTarget === 'venti' ? 'active-target' : ''}" data-line="venti" />
        <text x="5" y="104" class="line-text">VENTI</text>

        <!-- Grande Line (Y = 140) -->
        <line x1="35" y1="140" x2="170" y2="140" stroke="#f8fafc" stroke-width="2.5" class="line-marker ${activeTarget === 'grande' ? 'active-target' : ''}" data-line="grande" />
        <text x="5" y="144" class="line-text">GRANDE</text>

        <!-- Tall Line (Y = 180) -->
        <line x1="37" y1="180" x2="167" y2="180" stroke="#f8fafc" stroke-width="2.5" class="line-marker ${activeTarget === 'tall' ? 'active-target' : ''}" data-line="tall" />
        <text x="5" y="184" class="line-text">TALL</text>

        <!-- Short Line (Y = 220) -->
        <line x1="39" y1="220" x2="164" y2="220" stroke="#f8fafc" stroke-width="2.5" class="line-marker ${activeTarget === 'short' ? 'active-target' : ''}" data-line="short" />
        <text x="5" y="224" class="line-text">SHORT</text>
      </svg>
    </div>
  `;
}
