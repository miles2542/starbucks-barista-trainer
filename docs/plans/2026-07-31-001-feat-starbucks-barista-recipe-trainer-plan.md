---
title: Starbucks Barista Recipe Trainer - Plan
type: feat
date: 2026-07-31
topic: starbucks-barista-recipe-trainer
artifact_contract: ce-unified-plan/v1
artifact_readiness: implementation-ready
product_contract_source: ce-brainstorm
execution: code
---

## Goal Capsule

- **Objective:** Build a high-efficiency web-based Starbucks Barista Recipe Trainer with a Hierarchical Spaced-Repetition System (SRS) and Starvation Counter, featuring Spec & Formula Drill Mode (Mode 1) and a functional Bar Station Simulator Mode (Mode 2) with 8 complete recipes (`M`, `Iced M`, `CM`, `Iced CM`, `SCDE`, `CDE`, `ADL`, `Iced ADL`).
- **Product Authority:** Barista Trainee efficiency, rapid drink recognition, exact pour-line accuracy, and muscle memory mastery under short learning deadlines.
- **Open Blockers:** None.

---

## Product Contract

### Summary
The Starbucks Barista Recipe Trainer is an interactive web application that accelerates recipe memorization and bar-station muscle memory. It features a high-speed Hierarchical SRS algorithm where mastering one size of a drink boosts the confidence score across the entire drink family, paired with a Starvation Safeguard Counter ensuring no recipe is skipped due to random chance.

### Problem Frame
New Starbucks baristas must memorize dozens of drink recipes, pump counts, shot counts, milk steam times, and strict pour sequences under intense store rush conditions. Traditional paper flashcards fail to test spatial precision and step-by-step pour ordering required at the espresso bar. This application provides high-frequency, accelerated repetition designed to build immediate visual ticket recognition and rapid muscle memory.

### Key Decisions
- **Hierarchical Parent-Child SRS Engine:** Evaluates SRS weights at the **Drink Recipe (Parent)** level, with sizes as children. Getting one size correct propagates an ease/confidence boost to the parent recipe and all sister sizes, accelerating overall learning speed.
- **Starvation Safeguard Counter:** Tracks `drillsSinceLastSeen` per drink. If a recipe isn't picked for `starvationLimit` consecutive drills (default 8), it is force-triggered. Correct answers increase the starvation threshold limit; incorrect answers tighten the limit to force immediate re-practice.
- **Two Complementary Training Modes:**
  - *Mode 1 (Spec & Formula Quiz):* Rapid-fire numeric/rule flashcard testing steam milk duration, Q-shot counts, classic/flavor syrup pumps, and drink-specific rules.
  - *Mode 2 (Bar Station Simulator):* High-fidelity ticket-to-cup fulfillment testing exact pouring sequence, vessel selection, line marks, and toppings. Includes 1-click step sequence editing (reorder up/down, delete individual step).
- **Authentic Ticket Sticker Display:** Renders cup stickers replicating real store layout with centered box values (`Decaf`, `Shots`, `Syrup`, `Milk`, `Custom`, `Drink`). Displays drink codes (`M`, `CM`, `SCDE`, `CDE`, `ADL`) without full drink names.
- **Always-Visible Unbiased Action Options:** All bar action choices (Steam Milk, Milk Pour Line, Ice Line, Toppings) remain visible at all times regardless of drink temp without hint labels.
- **Expanded 8-Recipe Dataset:** Includes `Mocha` (Hot/Iced), `Caramel Macchiato` (Hot/Iced), `SCDE`, `CDE`, `Asian Dolce Latte` (`ADL` Hot), and `Iced Asian Dolce Latte` (`ADL` Iced).

### Actors
- A1. **Barista Trainee:** Learner performing rapid formula drills and bar station simulations.
- A2. **Ticket & Spec Generator:** Engine creating randomized base (90%) and custom-modified (10%) drink orders.
- A3. **Hierarchical SRS Evaluator:** Algorithm updating parent/child mastery weights, intervals, and starvation limits.

### Key Flows

- F1. Spec & Formula SRS Drill (Mode 1)
  - **Trigger:** Trainee launches Spec & Formula Drill Mode.
  - **Actors:** A1, A2, A3
  - **Steps:**
    1. A2 selects a target recipe + size via Hierarchical SRS / Starvation check.
    2. A1 inputs answers for Steam Time, Q-Shots, Classic Syrup Pumps, Flavor Syrup Pumps, and special constraints.
    3. System compares input against recipe JSON.
    4. A3 updates parent & child SRS mastery ratings and resets/adjusts starvation counter.
  - **Covers:** R4, R5

- F2. Bar Station Ticket Fulfillment (Mode 2)
  - **Trigger:** Trainee launches Bar Station Simulator Mode.
  - **Actors:** A1, A2, A3
  - **Steps:**
    1. A2 generates a random ticket sticker (90% standard base recipe, 10% custom modification).
    2. A1 reads ticket markup (`Hot / Venti`, `Drink: ADL`).
    3. A1 builds drink sequence step-by-step using 1-click chip buttons (AD Sauce -> Hot water to half cup -> Stir -> Steam NF milk -> Pour to logo -> 4 Q-shots -> Whip cream -> Coffee powder 3-4 shakes -> Flat Lid).
    4. System validates sequence order, ingredient choices, fill line precision, shot count, and toppings.
    5. System displays instant pass/fail feedback detailing any step or line mistake.
    6. A3 logs performance to SRS engine.
  - **Covers:** R6, R7, R8, R9, R10, R11, R12, R13, R14

### Requirements

#### Core Recipe Schema & Storage
- R1. The app shall define an extensible JSON schema for all 8 Starbucks recipes (`M`, `CM`, `SCDE`, `CDE`, `ADL`), storing shot counts, syrup pump counts, steam time, pour order steps, and topping patterns.
- R2. The app shall persist hierarchical SRS mastery data, attempt history, starvation counters, theme preference, and user settings in `LocalStorage`.

#### Spaced-Repetition Engine (SRS)
- R3. The app shall implement a Hierarchical Parent-Child SM-2 algorithm:
  - Score updates on one size propagate confidence boosts to parent drink and sister sizes.
  - Starvation Counter (`drillsSinceLastSeen`) force-triggers any recipe exceeding its starvation limit.
  - Correct answers expand the starvation limit; incorrect answers shrink it.
  - Short size frequency is capped at <5%.

#### Mode 1: Spec & Formula Drill
- R4. The app shall provide a rapid quiz interface testing steam milk duration, Q-shot counts, syrup pumps, and drink rules, with a 1-click Refresh button to skip to another drink.
- R5. The app shall render instant feedback comparing submitted values against recipe specs and update the item's SRS interval.

#### Mode 2: Bar Station Simulator
- R6. The app shall render authentic Starbucks sticker labels with centered box values, ticket metadata, and randomized CM syrup specs.
- R7. The app shall generate drink tickets with 90% base recipe / 10% custom modification probability.
- R8. The app shall render a Cold Cup SVG visualizer featuring 3 fill lines (Bottom, Middle, Top), Siren logo, Top of Logo mark, 6mm/12mm rim marks, and Half Cup mark.
- R9. The app shall render a Hot Steaming Pitcher SVG visualizer (Short, Tall, Grande, Venti, Max lines) and Hot Cup (12mm rim line, Half Cup mark).
- R10. The app shall enforce exact pouring step order validation for cup assembly across all 8 recipes (`M`, `CM`, `SCDE`, `CDE`, `ADL`).
- R11. The app shall provide 1-click chip selectors for all bar actions.
- R12. The app shall keep all action options visible at all times without hint text.
- R13. The app shall allow users to reorder (move up/down) or delete individual steps in the sequence builder.
- R14. The app shall evaluate completed cups against exact order requirements, displaying detailed line-by-line feedback.

---

## Implementation Units

### U1. Extended Recipe Schema for ADL & Iced ADL (`R1`, `R2`)
- **Files:** `src/data/recipes.js`, `src/utils/storage.js`
- **Updates:** Add `ADL` (Hot Asian Dolce Latte) and `Iced ADL` recipes. Update syrup and topping options (Coffee Powder 3-4 shakes, Hot Water to Half Cup).

### U2. Hierarchical SRS Engine with Starvation Counter (`R3`)
- **Files:** `src/engine/srs.js`
- **Updates:** Implement parent recipe metrics, child size metrics, cross-size score propagation, and `drillsSinceLastSeen` starvation limit trigger.

### U3. Hot Cup & Cold Cup Half Cup Markings (`R8`, `R9`)
- **Files:** `src/components/hot-cup.js`, `src/components/cold-cup.js`, `src/styles/vessels.css`
- **Updates:** Add `half_cup` line indicator for hot water pour in ADL.

### U4. Bar Station 1-Click Action Chips & Topping Chips (`R11`, `R12`)
- **Files:** `src/components/bar-station.js`, `src/styles/station.css`
- **Updates:** Add Hot Water chip (`[Hot Water to Half Cup]`), Non-Fat Milk chip (`[Non-Fat (NF)]`), Coffee Powder chip (`[Coffee Powder (3-4 Shakes)]`).

### U5. Pour Validator Update for ADL & Iced ADL (`R10`, `R14`)
- **Files:** `src/engine/validator.js`
- **Updates:** Implement validation rules for Hot ADL (AD Sauce -> Hot water to half cup -> Stir -> Steam NF milk to top logo -> 4 Q-shots -> Whip cream -> Coffee powder 3-4 shakes -> Flat Lid) and Iced ADL (AD Sauce -> NF milk to 6mm top line -> Stir -> Ice to 12mm -> Q-shots -> Whip cream -> Coffee powder 3-4 shakes -> Dome Cap).

---

## Verification Contract

### Automated Tests
- Run build check: `pnpm build`

### Manual Verification
1. Test Hierarchical SRS Selection:
   - Perform 10 drills. Verify every recipe is reviewed within 8-10 drills without any recipe being starved.
   - Verify getting a Grande ADL correct increases confidence rating for Tall and Venti ADL.
2. Test Hot ADL Fulfillment:
   - AD Sauce -> Hot Water to Half Cup -> Stir -> Steam NF Milk (no foam) -> Pour Milk to Top Logo -> Q-shots -> Whip Cream -> Coffee Powder 3-4 shakes -> Flat Lid.
3. Test Iced ADL Fulfillment:
   - AD Sauce -> Pour NF Milk to 6mm below Top Line -> Stir -> Ice to 12mm -> Q-shots -> Whip Cream -> Coffee Powder 3-4 shakes -> Dome Cap.

---

## Definition of Done
- All 8 recipes (`M`, `Iced M`, `CM`, `Iced CM`, `SCDE`, `CDE`, `ADL`, `Iced ADL`) fully specified and validated.
- Hierarchical SRS engine with score propagation and Starvation Counter active.
- All vessel visualizers, action chips, and validator rules updated.
- Clean build with zero errors.
