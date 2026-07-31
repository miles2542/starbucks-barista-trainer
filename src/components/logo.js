// Official Starbucks Siren Logo SVG Component
export function getStarbucksLogoSVG(size = 36) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="starbucks-logo-svg">
      <circle cx="50" cy="50" r="48" fill="#006241" />
      <circle cx="50" cy="50" r="44" fill="none" stroke="#ffffff" stroke-width="2.5" />
      <!-- Siren Crown & Face Vectors -->
      <g fill="#ffffff">
        <!-- Crown Star -->
        <polygon points="50,14 53,22 61,22 55,27 57,35 50,30 43,35 45,27 39,22 47,22" />
        <circle cx="50" cy="18" r="2" fill="#006241" />
        <!-- Crown Base -->
        <path d="M 38,34 Q 50,38 62,34 Q 60,30 50,30 Q 40,30 38,34 Z" />
        <!-- Face & Hair Structure -->
        <path d="M 50,38 C 43,38 41,45 41,52 C 41,60 45,66 50,68 C 55,66 59,60 59,52 C 59,45 57,38 50,38 Z" fill="#ffffff" />
        <ellipse cx="46" cy="50" rx="1.5" ry="2" fill="#006241" />
        <ellipse cx="54" cy="50" rx="1.5" ry="2" fill="#006241" />
        <path d="M 47,56 Q 50,58 53,56" stroke="#006241" stroke-width="1.5" fill="none" stroke-linecap="round" />
        <!-- Wavy Siren Hair Tails Left & Right -->
        <path d="M 38,40 C 30,42 22,50 20,62 C 18,74 25,82 30,85 C 26,80 24,70 28,62 C 32,54 38,48 40,44 Z" />
        <path d="M 62,40 C 70,42 78,50 80,62 C 82,74 75,82 70,85 C 74,80 76,70 72,62 C 68,54 62,48 60,44 Z" />
      </g>
    </svg>
  `;
}
