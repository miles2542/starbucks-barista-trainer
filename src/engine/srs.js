// SuperMemo SM-2 Spaced Repetition Engine for Barista Drills
import { RECIPES, SIZES } from '../data/recipes.js';
import { loadSRSData, saveSRSData } from '../utils/storage.js';

export function getSRSItemKey(recipeId, size) {
  return `${recipeId}:${size}`;
}

export function updateSRSItem(itemKey, quality) {
  // quality: 0 (total fail), 3 (pass with effort), 5 (perfect recall)
  const srsData = loadSRSData();
  const current = srsData[itemKey] || {
    repetitions: 0,
    easeFactor: 2.5,
    interval: 1,
    errorCount: 0,
    lastReviewed: Date.now()
  };

  let { repetitions, easeFactor, interval, errorCount } = current;

  if (quality >= 3) {
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetitions += 1;
  } else {
    repetitions = 0;
    interval = 1;
    errorCount += 1;
  }

  // Update Ease Factor (SM-2 formula)
  easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;

  srsData[itemKey] = {
    repetitions,
    easeFactor,
    interval,
    errorCount,
    lastReviewed: Date.now()
  };

  saveSRSData(srsData);
  return srsData[itemKey];
}

export function getNextDrillItem() {
  const srsData = loadSRSData();
  const candidates = [];

  for (const recipe of RECIPES) {
    for (const size of SIZES) {
      // Short size is rare, slightly reduced weight unless requested
      const itemKey = getSRSItemKey(recipe.id, size);
      const data = srsData[itemKey] || {
        repetitions: 0,
        easeFactor: 2.5,
        interval: 1,
        errorCount: 0,
        lastReviewed: 0
      };

      // Weight formula: items with high error count or low ease factor get higher weight
      let weight = (1 / data.easeFactor) * (1 + data.errorCount * 1.5);
      if (data.repetitions === 0) weight *= 2.0; // unpracticed items get priority boost
      if (size === 'short') weight *= 0.5; // short size less frequent

      candidates.push({
        recipe,
        size,
        itemKey,
        weight
      });
    }
  }

  // Weighted random picker
  const totalWeight = candidates.reduce((sum, c) => sum + c.weight, 0);
  let randomVal = Math.random() * totalWeight;

  for (const candidate of candidates) {
    if (randomVal <= candidate.weight) {
      return candidate;
    }
    randomVal -= candidate.weight;
  }

  return candidates[0];
}
