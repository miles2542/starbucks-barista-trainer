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
  { id: 'nonfat', name: 'Non-Fat Milk', code: 'NF' },
  { id: 'coconut', name: 'Coconut Milk', code: 'CO' },
  { id: 'oat', name: 'Oat Milk', code: 'OM' },
  { id: 'soy', name: 'Soy Milk', code: 'SM' },
  { id: 'almond', name: 'Almond Milk', code: 'AM' }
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
    vessel: 'hot_cup',
    pitcherTarget: 'size_line',
    cupMilkLine: '12mm_rim',
    iceTarget: null,
    topping: 'whip_cream',
    toppingDetail: 'Stir round, then top middle',
    lid: 'flat_lid',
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
    syrupType: 'vanilla_syrup',
    syrupName: 'Vanilla Syrup',
    stirSpoon: false,
    steamTime: '1-3s (standard)',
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
  },
  {
    id: 'scde_iced',
    code: 'SCDE',
    name: 'Salted Caramel Cold Foam Dolce Espresso',
    temp: 'iced',
    shots: { short: 1, tall: 2, grande: 3, venti: 4 },
    pumps: { short: 1, tall: 2, grande: 3, venti: 4 },
    syrupType: 'dolce_sauce',
    syrupName: 'Asian Dolce Sauce',
    stirSpoon: false,
    steamTime: null,
    vessel: 'cold_cup',
    cupMilkLine: null,
    iceTarget: 'logo_top',
    topping: 'cinnamon_powder',
    toppingDetail: '3-4 shakes of cinnamon powder on top',
    lid: 'flat_lid',
    pourSteps: [
      { type: 'SYRUP', name: 'Asian Dolce Sauce', amountKey: 'pumps' },
      { type: 'SHOTS', amountKey: 'shots', placement: 'bottom' },
      { type: 'ACTION', action: 'SWIRL_CUP', label: 'Swirl Cup to Mix' },
      { type: 'ADD_ICE', target: 'logo_top' },
      { type: 'POUR_FOAM', foamType: 'scde_foam', target: '6mm_rim' },
      { type: 'TOPPING', topping: 'cinnamon_powder', pattern: '3-4_shakes' },
      { type: 'LID', lid: 'flat_lid' }
    ]
  },
  {
    id: 'cde_iced',
    code: 'CDE',
    name: 'Coconut Dolce Espresso',
    temp: 'iced',
    shots: { short: 1, tall: 2, grande: 3, venti: 4 },
    pumps: { short: 1, tall: 2, grande: 3, venti: 4 },
    syrupType: 'dolce_sauce',
    syrupName: 'Asian Dolce Sauce',
    stirSpoon: true,
    steamTime: null,
    vessel: 'cold_cup',
    cupMilkLine: 'middle_line',
    iceTarget: 'logo_top',
    topping: null,
    lid: 'flat_lid',
    pourSteps: [
      { type: 'SYRUP', name: 'Asian Dolce Sauce', amountKey: 'pumps' },
      { type: 'SHOTS', amountKey: 'shots', placement: 'bottom' },
      { type: 'ACTION', action: 'STIR_SPOON', label: 'Mix/Stir' },
      { type: 'POUR_MILK', milkCode: 'CO', target: 'middle_line' },
      { type: 'ADD_ICE', target: 'logo_top' },
      { type: 'POUR_FOAM', foamType: 'coconut_foam', target: '6mm_rim' },
      { type: 'LID', lid: 'flat_lid' }
    ]
  },
  {
    id: 'adl_hot',
    code: 'ADL',
    name: 'Asian Dolce Latte',
    temp: 'hot',
    shots: { short: 1, tall: 2, grande: 3, venti: 4 },
    pumps: { short: 2, tall: 3, grande: 4, venti: 5 },
    syrupType: 'dolce_sauce',
    syrupName: 'Asian Dolce Sauce',
    stirSpoon: true,
    steamTime: '1-3s (no foam)',
    vessel: 'hot_cup',
    pitcherTarget: 'size_line',
    cupMilkLine: 'logo_top',
    iceTarget: null,
    topping: 'whip_cream',
    toppingDetail: 'Whip Cream + 3-4 shakes coffee powder',
    lid: 'flat_lid',
    pourSteps: [
      { type: 'SYRUP', name: 'Asian Dolce Sauce', amountKey: 'pumps' },
      { type: 'POUR_WATER', target: 'half_cup', label: 'Hot Water to Half Cup' },
      { type: 'ACTION', action: 'STIR_SPOON', label: 'Stir AD Sauce with Hot Water' },
      { type: 'STEAM_MILK', milkCode: 'NF', duration: '1-3s', foam: 'no_foam', pitcherTarget: 'size_line' },
      { type: 'POUR_MILK', milkCode: 'NF', target: 'logo_top' },
      { type: 'SHOTS', amountKey: 'shots', placement: 'bottom' },
      { type: 'TOPPING', topping: 'whip_cream', pattern: 'round_and_middle' },
      { type: 'TOPPING', topping: 'coffee_powder', pattern: '3-4_shakes' },
      { type: 'LID', lid: 'flat_lid' }
    ]
  },
  {
    id: 'adl_iced',
    code: 'ADL',
    name: 'Iced Asian Dolce Latte',
    temp: 'iced',
    shots: { short: 1, tall: 2, grande: 3, venti: 4 },
    pumps: { short: 2, tall: 3, grande: 4, venti: 5 },
    syrupType: 'dolce_sauce',
    syrupName: 'Asian Dolce Sauce',
    stirSpoon: true,
    steamTime: null,
    vessel: 'cold_cup',
    cupMilkLine: 'top_line',
    iceTarget: '12mm_rim',
    topping: 'whip_cream',
    toppingDetail: 'Whip Cream + 3-4 shakes coffee powder',
    lid: 'dome_cap',
    pourSteps: [
      { type: 'SYRUP', name: 'Asian Dolce Sauce', amountKey: 'pumps' },
      { type: 'POUR_MILK', milkCode: 'NF', target: 'top_line' },
      { type: 'ACTION', action: 'STIR_SPOON', label: 'Stir with Spoon' },
      { type: 'ADD_ICE', target: '12mm_rim' },
      { type: 'SHOTS', amountKey: 'shots', placement: 'bottom' },
      { type: 'TOPPING', topping: 'whip_cream', pattern: 'round_and_middle' },
      { type: 'TOPPING', topping: 'coffee_powder', pattern: '3-4_shakes' },
      { type: 'LID', lid: 'dome_cap' }
    ]
  }
];

export function getRecipeById(id) {
  return RECIPES.find(r => r.id === id);
}

export function getRecipeByCodeAndTemp(code, temp) {
  return RECIPES.find(r => r.code === code && r.temp === temp);
}
