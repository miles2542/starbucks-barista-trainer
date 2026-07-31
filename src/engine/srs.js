// Hierarchical SM-2 Spaced Repetition Engine with Starvation Safeguard Counter
import { RECIPES, SIZES } from '../data/recipes.js';
import { loadSRSData, saveSRSData } from '../utils/storage.js';

export function getSRSItemKey(recipeId, size) {
  return `${recipeId}:${size}`;
}

export function updateSRSItem(recipeId, size, quality) {
  const srsData = loadSRSData();

  if (!srsData[recipeId]) {
    srsData[recipeId] = {
      easeFactor: 2.5,
      errorCount: 0,
      drillsSinceLastSeen: 0,
      starvationLimit: 8,
      sizes: {}
    };
  }

  const recipeEntry = srsData[recipeId];
  if (!recipeEntry.sizes) recipeEntry.sizes = {};

  const currentSizeData = recipeEntry.sizes[size] || {
    repetitions: 0,
    easeFactor: 2.5,
    interval: 1,
    errorCount: 0
  };

  let { repetitions, easeFactor, interval, errorCount } = currentSizeData;
  const oldEase = easeFactor;

  // Accelerated SM-2 calculation
  if (quality >= 3) {
    if (repetitions === 0) {
      interval = 2; // Accelerated initial interval
    } else if (repetitions === 1) {
      interval = 7;
    } else {
      interval = Math.round(interval * (easeFactor * 1.2)); // 20% speed boost
    }
    repetitions += 1;
  } else {
    repetitions = 0;
    interval = 1;
    errorCount += 1;
  }

  // Update Child Size Ease Factor
  easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;

  recipeEntry.sizes[size] = {
    repetitions,
    easeFactor,
    interval,
    errorCount
  };

  // 1. Parent Level Score Propagation (60% weight of delta)
  const delta = easeFactor - oldEase;
  recipeEntry.easeFactor = Math.max(1.3, recipeEntry.easeFactor + delta * 0.6);
  if (quality < 3) {
    recipeEntry.errorCount += 1;
  } else {
    recipeEntry.errorCount = Math.max(0, recipeEntry.errorCount - 0.5);
  }

  // 2. Sister Sizes Score Propagation (30% weight of delta)
  for (const sz of SIZES) {
    if (sz !== size) {
      if (!recipeEntry.sizes[sz]) {
        recipeEntry.sizes[sz] = { repetitions: 0, easeFactor: 2.5, interval: 1, errorCount: 0 };
      }
      recipeEntry.sizes[sz].easeFactor = Math.max(1.3, recipeEntry.sizes[sz].easeFactor + delta * 0.3);
    }
  }

  // 3. Starvation Counter Update (ONLY ON EVALUATION, NEVER ON REFRESH)
  // Reset target recipe counter, increment for all unpicked recipes
  for (const recipe of RECIPES) {
    if (!srsData[recipe.id]) {
      srsData[recipe.id] = { easeFactor: 2.5, errorCount: 0, drillsSinceLastSeen: 0, starvationLimit: 8, sizes: {} };
    }
    if (recipe.id === recipeId) {
      srsData[recipe.id].drillsSinceLastSeen = 0;
      if (quality >= 3) {
        srsData[recipe.id].starvationLimit = Math.min(25, srsData[recipe.id].starvationLimit + 2);
      } else {
        srsData[recipe.id].starvationLimit = Math.max(4, srsData[recipe.id].starvationLimit - 3);
      }
    } else {
      srsData[recipe.id].drillsSinceLastSeen += 1;
    }
  }

  saveSRSData(srsData);
  return recipeEntry;
}

export function getNextDrillItem() {
  const srsData = loadSRSData();

  // Ensure all recipes exist in SRS data structure
  for (const recipe of RECIPES) {
    if (!srsData[recipe.id]) {
      srsData[recipe.id] = {
        easeFactor: 2.5,
        errorCount: 0,
        drillsSinceLastSeen: 0,
        starvationLimit: 8,
        sizes: {}
      };
    }
    const entry = srsData[recipe.id];
    for (const size of SIZES) {
      if (!entry.sizes[size]) {
        entry.sizes[size] = { repetitions: 0, easeFactor: 2.5, interval: 1, errorCount: 0 };
      }
    }
  }

  // Check Starvation Safeguard Counter
  let starvedRecipe = null;
  let maxOverdue = 0;

  for (const recipe of RECIPES) {
    const entry = srsData[recipe.id];
    if (entry.drillsSinceLastSeen >= entry.starvationLimit) {
      const overdue = entry.drillsSinceLastSeen - entry.starvationLimit;
      if (overdue >= maxOverdue) {
        maxOverdue = overdue;
        starvedRecipe = recipe;
      }
    }
  }

  let chosenRecipe = starvedRecipe;

  // If no starved recipe, perform Parent Drink Weighted Random Picker
  if (!chosenRecipe) {
    const recipeCandidates = RECIPES.map(recipe => {
      const entry = srsData[recipe.id];
      // Weight increases if ease factor is low, error count is high, or hasn't been seen recently
      const weight = (1 / entry.easeFactor) * (1 + entry.errorCount * 2) * (1 + entry.drillsSinceLastSeen * 0.25);
      return { recipe, weight };
    });

    const totalWeight = recipeCandidates.reduce((sum, c) => sum + c.weight, 0);
    let rand = Math.random() * totalWeight;

    for (const candidate of recipeCandidates) {
      if (rand <= candidate.weight) {
        chosenRecipe = candidate.recipe;
        break;
      }
      rand -= candidate.weight;
    }
    if (!chosenRecipe) chosenRecipe = recipeCandidates[0].recipe;
  }

  // Pick Size for Chosen Parent Recipe
  const recipeEntry = srsData[chosenRecipe.id];
  const sizeCandidates = SIZES.map(size => {
    const sizeData = recipeEntry.sizes[size];
    let sizeWeight = (1 / sizeData.easeFactor) * (1 + sizeData.errorCount * 1.5);
    if (sizeData.repetitions === 0) sizeWeight *= 1.8;

    // Drastically reduce Short size probability (<5%)
    if (size === 'short') sizeWeight *= 0.1;

    return { size, weight: sizeWeight };
  });

  const totalSizeWeight = sizeCandidates.reduce((sum, c) => sum + c.weight, 0);
  let sizeRand = Math.random() * totalSizeWeight;
  let chosenSize = 'grande';

  for (const candidate of sizeCandidates) {
    if (sizeRand <= candidate.weight) {
      chosenSize = candidate.size;
      break;
    }
    sizeRand -= candidate.weight;
  }

  // Pure read-only selection: DO NOT increment drillsSinceLastSeen on getNextDrillItem()
  const itemKey = getSRSItemKey(chosenRecipe.id, chosenSize);
  return {
    recipe: chosenRecipe,
    size: chosenSize,
    itemKey
  };
}
