// Step Sequence & Recipe Validator Engine
import { SIZE_NAMES } from '../data/recipes.js';

export function validateDrinkAssembly(order, userSteps) {
  const { recipe, size, milk, shotsModifier, syrupModifier, requestedSyrupName } = order;
  const isHot = recipe.temp === 'hot';

  const expectedShots = recipe.shots[size] + (shotsModifier || 0);
  const expectedPumps = recipe.pumps[size] + (syrupModifier || 0);
  const expectedSyrupName = requestedSyrupName || recipe.syrupName;
  const expectedMilkCode = (recipe.code === 'ADL' ? 'NF' : (recipe.code === 'CDE' ? 'CO' : milk.code));

  const errors = [];
  const stepLog = [];
  const expectedSteps = recipe.pourSteps;

  let userStepIdx = 0;

  for (let i = 0; i < expectedSteps.length; i++) {
    const exp = expectedSteps[i];
    const userStep = userSteps[userStepIdx];

    if (!userStep) {
      errors.push(`Missing step ${i + 1}: Expected ${getStepDescription(exp, order)}`);
      continue;
    }

    if (userStep.type !== exp.type) {
      errors.push(`Wrong order at step ${userStepIdx + 1}: Expected '${getStepTypeTitle(exp.type)}', but you performed '${getStepTypeTitle(userStep.type)}'`);
      userStepIdx++;
      continue;
    }

    switch (exp.type) {
      case 'SYRUP': {
        if (userStep.pumps !== expectedPumps) {
          errors.push(`Syrup Pumps: Expected ${expectedPumps} pumps, got ${userStep.pumps}`);
        }
        if (recipe.code === 'CM' && userStep.syrupName !== expectedSyrupName) {
          errors.push(`Syrup Type: Ticket requested '${expectedSyrupName}', got '${userStep.syrupName}'`);
        }
        if ((recipe.code === 'SCDE' || recipe.code === 'CDE' || recipe.code === 'ADL') && userStep.syrupName !== 'Asian Dolce Sauce') {
          errors.push(`Syrup Type: ${recipe.name} requires Asian Dolce Sauce!`);
        }
        stepLog.push(`✓ Added ${userStep.pumps} pumps of ${userStep.syrupName}`);
        break;
      }

      case 'POUR_WATER': {
        if (userStep.target !== exp.target) {
          errors.push(`Hot Water Line: Expected hot water to '${formatLineName(exp.target)}', got '${formatLineName(userStep.target)}'`);
        }
        stepLog.push(`✓ Poured Hot Water to ${formatLineName(exp.target)}`);
        break;
      }

      case 'SHOTS': {
        if (userStep.shots !== expectedShots) {
          errors.push(`Shots Count: Expected ${expectedShots} Q-shots, got ${userStep.shots}`);
        }
        if (exp.placement === 'top' && userStep.placement !== 'top') {
          errors.push(`Shot Placement: For Macchiatos, Q-shots MUST be poured ON TOP of milk/ice!`);
        }
        stepLog.push(`✓ Added ${userStep.shots} Q-shots (${exp.placement || 'bottom'})`);
        break;
      }

      case 'ACTION': {
        if (exp.action === 'STIR_SPOON' && userStep.action !== 'STIR_SPOON' && userStep.action !== 'SWIRL_CUP') {
          errors.push(`Action Step: ${recipe.name} requires stirring/mixing with spoon!`);
        }
        if (exp.action === 'SWIRL_CUP' && userStep.action !== 'SWIRL_CUP') {
          errors.push(`Action Step: SCDE requires swirling the cup continuously to mix!`);
        }
        stepLog.push(`✓ ${userStep.label || 'Performed Action'}`);
        break;
      }

      case 'STEAM_MILK': {
        if (userStep.steamTime === 'no_steam') {
          errors.push(`Steam Milk: Drink requires steamed milk, got 'No Steam'!`);
        }
        if (exp.milkCode && userStep.milkCode !== exp.milkCode) {
          errors.push(`Milk Choice: ${recipe.name} requires Non-Fat Milk (NF)!`);
        }
        if (userStep.pitcherTarget !== exp.pitcherTarget && userStep.pitcherTarget !== size) {
          errors.push(`Pitcher Fill: Steaming Pitcher should be filled to ${SIZE_NAMES[size]} Line!`);
        }
        if (recipe.id === 'mocha_hot' && userStep.foam === 'foam') {
          errors.push(`Steam Milk: Hot Mocha requires steam 1-3s (no foam)!`);
        }
        stepLog.push(`✓ Steamed ${userStep.milkName || userStep.milkCode} in Pitcher to ${SIZE_NAMES[size]} Line`);
        break;
      }

      case 'POUR_MILK': {
        if (exp.milkCode && userStep.milkCode !== exp.milkCode) {
          errors.push(`Milk Type: ${recipe.name} requires ${exp.milkCode === 'NF' ? 'Non-Fat Milk (NF)' : 'Coconut Milk (CO)'}!`);
        } else if (!isHot && userStep.milkCode !== expectedMilkCode) {
          errors.push(`Milk Choice: Expected ${milk.name}, got ${userStep.milkName}`);
        }
        if (userStep.target !== exp.target) {
          errors.push(`Milk Pour Line: Expected pour to '${formatLineName(exp.target)}', got '${formatLineName(userStep.target)}'`);
        }
        stepLog.push(`✓ Poured milk to ${formatLineName(exp.target)}`);
        break;
      }

      case 'ADD_ICE': {
        if (userStep.target !== exp.target) {
          errors.push(`Ice Fill Line: Expected ice to '${formatLineName(exp.target)}', got '${formatLineName(userStep.target)}'`);
        }
        stepLog.push(`✓ Added ice to ${formatLineName(exp.target)}`);
        break;
      }

      case 'POUR_FOAM': {
        if (userStep.foamType !== exp.foamType) {
          errors.push(`Foam Type: Expected ${formatFoamName(exp.foamType)}, got ${formatFoamName(userStep.foamType)}`);
        }
        if (userStep.target !== exp.target) {
          errors.push(`Foam Fill Line: Expected foam to '${formatLineName(exp.target)}', got '${formatLineName(userStep.target)}'`);
        }
        stepLog.push(`✓ Poured ${formatFoamName(exp.foamType)} to ${formatLineName(exp.target)}`);
        break;
      }

      case 'TOPPING': {
        if (userStep.topping !== exp.topping) {
          errors.push(`Topping: Expected ${formatToppingName(exp.topping)}, got ${formatToppingName(userStep.topping)}`);
        }
        if (exp.pattern === '7-7-2' && userStep.pattern !== '7-7-2') {
          errors.push(`Caramel Drizzle Pattern: Must be 7 vertical, 7 horizontal, 2 rounds (7-7-2)!`);
        }
        if (exp.pattern === '3-4_shakes' && userStep.pattern !== '3-4_shakes') {
          errors.push(`Topping Powder: Must be 3-4 shakes!`);
        }
        stepLog.push(`✓ Applied topping: ${formatToppingName(exp.topping)}`);
        break;
      }

      case 'LID': {
        if (userStep.lid !== exp.lid) {
          errors.push(`Lid Selection: Expected ${exp.lid === 'dome_cap' ? 'Dome Cap' : 'Flat Lid'}, got ${userStep.lid}`);
        }
        stepLog.push(`✓ Capped with ${exp.lid}`);
        break;
      }
    }

    userStepIdx++;
  }

  if (userSteps.length > expectedSteps.length) {
    errors.push(`Extra Steps: You performed ${userSteps.length} steps, but recipe only needs ${expectedSteps.length} steps.`);
  }

  return {
    isSuccess: errors.length === 0,
    errors,
    stepLog
  };
}

function getStepTypeTitle(type) {
  const titles = {
    SYRUP: 'Add Syrup/Sauce',
    POUR_WATER: 'Pour Hot Water',
    SHOTS: 'Queue Q-Shots',
    ACTION: 'Mix / Stir / Swirl',
    STEAM_MILK: 'Steam Milk in Pitcher',
    POUR_MILK: 'Pour Milk to Line',
    ADD_ICE: 'Add Ice to Line',
    POUR_FOAM: 'Pour Cold Foam',
    TOPPING: 'Add Topping',
    LID: 'Put Lid on Cup'
  };
  return titles[type] || type;
}

function getStepDescription(exp, order) {
  if (exp.type === 'SYRUP') return `Add ${order.recipe.syrupName} (${order.recipe.pumps[order.size]} pumps)`;
  if (exp.type === 'POUR_WATER') return `Pour Hot Water to ${formatLineName(exp.target)}`;
  if (exp.type === 'SHOTS') return `Queue ${order.recipe.shots[order.size]} Q-Shots`;
  if (exp.type === 'POUR_MILK') return `Pour Milk to ${formatLineName(exp.target)}`;
  if (exp.type === 'ADD_ICE') return `Add Ice to ${formatLineName(exp.target)}`;
  if (exp.type === 'POUR_FOAM') return `Pour Foam to ${formatLineName(exp.target)}`;
  return getStepTypeTitle(exp.type);
}

function formatLineName(lineKey) {
  const names = {
    'top_line': 'Top Line',
    'middle_line': 'Middle Line',
    'bottom_line': 'Bottom Line',
    'logo_top': 'Top of Logo',
    'half_cup': 'Half Cup',
    '6mm_rim': '6mm from Rim',
    '12mm_rim': '12mm from Rim',
    'size_line': 'Pitcher Size Line'
  };
  return names[lineKey] || lineKey;
}

function formatFoamName(key) {
  const names = {
    'scde_foam': 'SCDE Foam',
    'coconut_foam': 'Coconut Foam'
  };
  return names[key] || key;
}

function formatToppingName(key) {
  const names = {
    'whip_cream': 'Whipping Cream',
    'caramel_drizzle': 'Caramel Sauce (7-7-2)',
    'cinnamon_powder': 'Cinnamon Powder (3-4 shakes)',
    'coffee_powder': 'Coffee Powder (3-4 shakes)'
  };
  return names[key] || key;
}
