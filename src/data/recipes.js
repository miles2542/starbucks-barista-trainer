// Starbucks Barista Recipe Database & Schema Definition

export const SIZES = ['short', 'tall', 'grande', 'venti'];
export const SIZE_NAMES = {
  short: 'Short',
  tall: 'Tall',
  grande: 'Grande',
  venti: 'Venti'
};

export const MILKS = [
  { id: 'whole', name: 'Whole Milk (Default)', code: 'WM' },
  { id: 'oat', name: 'Oat Milk', code: 'OM' },
  { id: 'soy', name: 'Soy Milk', code: 'SM' },
  { id: 'almond', name: 'Almond Milk', code: 'AM' },
  { id: 'nonfat', name: 'Non-Fat Milk', code: 'NF' }
];

export const RECIPES = [
  {
    id: 'mocha_hot',
    code: 'M',
    name: 'Mocha',
    temp: 'hot',
    shots: { short: 1, tall: 2, grande: 2, venti: 3 },
    pumps: { short: 2, tall: 3, grande: 4, venti: 5 },
    syrupType: 'mocha_sauce',
    syrupName: 'Mocha Sauce',
    stirSpoon: true,
    steamTime: '1-3s (no foam)',
    steamTimeSec: { min: 1, max: 3 },
    vessel: 'hot_cup',
    pitcherTarget: 'size_line', // Short, Tall, Grande, Venti line
    cupMilkLine: '12mm_rim',
    iceTarget: null,
    topping: 'whip_cream',
    toppingDetail: 'Stir round, then top middle',
    lid: 'flat_lid',
    // Exact Pour Order Steps
    pourSteps: [
      { type: 'SYRUP', name: 'Mocha Sauce', amountKey: 'pumps' },
      { type: 'SHOTS', amountKey: 'shots', placement: 'bottom' },
      { type: 'ACTION', action: 'STIR_SPOON', label: 'Stir with Spoon' },
      { type: 'STEAM_MILK', duration: '1-3s', foam: 'no_foam', pitcherTarget: 'size_line' },
      { type: 'POUR_MILK', target: '12mm_rim' },
      { type: 'TOPPING', topping: 'whip_cream', pattern: 'round_and_middle' },
      { type: 'LID', lid: 'flat_lid' }
    ]
  },
  {
    id: 'mocha_iced',
    code: 'M',
    name: 'Iced Mocha',
    temp: 'iced',
    shots: { short: 1, tall: 2, grande: 2, venti: 3 },
    pumps: { short: 2, tall: 3, grande: 4, venti: 5 },
    syrupType: 'mocha_sauce',
    syrupName: 'Mocha Sauce',
    stirSpoon: true,
    steamTime: null,
    vessel: 'cold_cup',
    cupMilkLine: 'top_line',
    iceTarget: '6mm_rim',
    topping: 'whip_cream',
    toppingDetail: 'Stir round, then top middle',
    lid: 'dome_cap',
    pourSteps: [
      { type: 'SYRUP', name: 'Mocha Sauce', amountKey: 'pumps' },
      { type: 'SHOTS', amountKey: 'shots', placement: 'bottom' },
      { type: 'ACTION', action: 'STIR_SPOON', label: 'Stir with Spoon' },
      { type: 'POUR_MILK', target: 'top_line' },
      { type: 'ADD_ICE', target: '6mm_rim' },
      { type: 'TOPPING', topping: 'whip_cream', pattern: 'round_and_middle' },
      { type: 'LID', lid: 'dome_cap' }
    ]
  },
  {
    id: 'caramel_macchiato_hot',
    code: 'CM',
    name: 'Caramel Macchiato',
    temp: 'hot',
    shots: { short: 1, tall: 2, grande: 2, venti: 3 },
    pumps: { short: 1, tall: 2, grande: 3, venti: 4 },
    syrupType: 'vanilla_syrup', // CM uses Vanilla only for flavor syrup
    syrupName: 'Vanilla Syrup',
    stirSpoon: false,
    steamTime: '1-3s (standard)',
    steamTimeSec: { min: 1, max: 3 },
    vessel: 'hot_cup',
    pitcherTarget: 'size_line',
    cupMilkLine: '12mm_rim',
    iceTarget: null,
    topping: 'caramel_drizzle',
    toppingDetail: '7-7-2 (7 vertical, 7 horizontal, 2 rounds)',
    lid: 'flat_lid',
    pourSteps: [
      { type: 'SYRUP', name: 'Vanilla Syrup', amountKey: 'pumps' },
      { type: 'STEAM_MILK', duration: '1-3s', foam: 'standard', pitcherTarget: 'size_line' },
      { type: 'POUR_MILK', target: '12mm_rim' },
      { type: 'SHOTS', amountKey: 'shots', placement: 'top' },
      { type: 'TOPPING', topping: 'caramel_drizzle', pattern: '7-7-2' },
      { type: 'LID', lid: 'flat_lid' }
    ]
  },
  {
    id: 'caramel_macchiato_iced',
    code: 'CM',
    name: 'Iced Caramel Macchiato',
    temp: 'iced',
    shots: { short: 1, tall: 2, grande: 2, venti: 3 },
    pumps: { short: 1, tall: 2, grande: 3, venti: 4 },
    syrupType: 'vanilla_syrup',
    syrupName: 'Vanilla Syrup',
    stirSpoon: false,
    steamTime: null,
    vessel: 'cold_cup',
    cupMilkLine: 'top_line',
    iceTarget: '12mm_rim',
    topping: 'caramel_drizzle',
    toppingDetail: '7-7-2 (7 vertical, 7 horizontal, 2 rounds)',
    lid: 'flat_lid',
    pourSteps: [
      { type: 'SYRUP', name: 'Vanilla Syrup', amountKey: 'pumps' },
      { type: 'POUR_MILK', target: 'top_line' },
      { type: 'ADD_ICE', target: '12mm_rim' },
      { type: 'SHOTS', amountKey: 'shots', placement: 'top' },
      { type: 'TOPPING', topping: 'caramel_drizzle', pattern: '7-7-2' },
      { type: 'LID', lid: 'flat_lid' }
    ]
  }
];

export function getRecipeById(id) {
  return RECIPES.find(r => r.id === id);
}

export function getRecipeByCodeAndTemp(code, temp) {
  return RECIPES.find(r => r.code === code && r.temp === temp);
}
