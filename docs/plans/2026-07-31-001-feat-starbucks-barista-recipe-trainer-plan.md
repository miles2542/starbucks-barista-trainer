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

- **Objective:** Build a high-efficiency web-based Starbucks Barista Recipe Trainer with Spaced-Repetition System (SRS), featuring Spec & Formula Drill Mode (Mode 1) and a functional Bar Station Simulator Mode (Mode 2) using ticket stickers, exact cup/pitcher lines, unbiased options, instant chip controls, step sequence editing (reorder/delete), and 6 complete recipes (`Mocha`, `Iced Mocha`, `CM`, `Iced CM`, `SCDE`, `CDE`).
- **Product Authority:** Barista Trainee efficiency, rapid drink recognition, exact pour-line accuracy, and muscle memory mastery.
- **Open Blockers:** None.

---

## Product Contract

### Summary
The Starbucks Barista Recipe Trainer is an interactive web application that accelerates recipe memorization and bar-station muscle memory. It combines an SRS-based formula/spec quiz mode with a high-speed bar station simulator driven by authentic ticket stickers, exact cold cup & steaming pitcher lines, unbiased option chips, step sequence reordering, and strict step-order validation.

### Problem Frame
New Starbucks baristas must memorize dozens of drink recipes, pump counts, shot counts, milk steam times, and strict pour sequences under intense store rush conditions. Traditional paper flashcards fail to test spatial precision (cup lines, rim gaps) and step-by-step pour ordering required at the espresso bar. This application provides high-frequency, low-friction repetition designed to build immediate visual ticket recognition and rapid muscle memory.

### Key Decisions
- **SRS Spaced Repetition Engine:** Implements SuperMemo SM-2 / Leitner weighted algorithm to dynamically increase frequency for drinks, sizes, or pump/shot specs where the trainee makes errors. Drastically reduces Short size probability (<5%).
- **Two Complementary Training Modes:**
  - *Mode 1 (Spec & Formula Quiz):* Rapid-fire numeric/rule flashcard testing steam milk duration, Q-shot counts, classic/flavor syrup pumps, and drink-specific rules, with a 1-click Refresh button.
  - *Mode 2 (Bar Station Simulator):* High-fidelity ticket-to-cup fulfillment testing exact pouring sequence, vessel selection, line marks, and toppings. Includes 1-click step sequence editing (reorder up/down, delete individual step).
- **Authentic Ticket Sticker Display:** Renders cup stickers replicating real store layout with centered box values (`Decaf`, `Shots`, `Syrup`, `Milk`, `Custom`, `Drink`). Displays drink codes (e.g. `M`, `CM`, `SCDE`, `CDE`) without full drink names. CM tickets specify Vanilla (`VN`) or Classic (`CL`) per customer order.
- **Always-Visible Unbiased Action Options:** All bar action choices (Steam Milk, Milk Pour Line, Ice Line, Toppings) remain visible at all times regardless of drink temp, testing whether the barista remembers if steaming or specific lines are required without giving hint labels.
- **1-Click Chip Selectors:** Replaces dropdown menus with instant action chip buttons for 1-tap step creation.
- **Expanded 6-Recipe Dataset:** Includes `Mocha` (Hot), `Iced Mocha`, `Caramel Macchiato` (Hot), `Iced Caramel Macchiato`, `Salted Caramel Cold Foam Dolce Espresso` (`SCDE`), and `Coconut Dolce Espresso` (`CDE`).

### Actors
- A1. **Barista Trainee:** Learner performing rapid formula drills and bar station simulations.
- A2. **Ticket & Spec Generator:** Engine creating randomized base (90%) and custom-modified (10%) drink orders.
- A3. **SRS Evaluator:** Algorithm updating mastery weights, intervals, and review schedules based on user accuracy and reaction speed.

### Key Flows

- F1. Spec & Formula SRS Drill (Mode 1)
  - **Trigger:** Trainee launches Spec & Formula Drill Mode.
  - **Actors:** A1, A2, A3
  - **Steps:**
    1. A2 selects a target recipe + size + spec domain.
    2. A1 inputs answers for Steam Time, Q-Shots, Classic Syrup Pumps, Flavor Syrup Pumps, and special constraints.
    3. System compares input against recipe JSON.
    4. A3 updates SRS mastery rating and schedules next review interval.
  - **Covers:** R4, R5

- F2. Bar Station Ticket Fulfillment (Mode 2)
  - **Trigger:** Trainee launches Bar Station Simulator Mode.
  - **Actors:** A1, A2, A3
  - **Steps:**
    1. A2 generates a random ticket sticker (90% standard base recipe, 10% custom modification).
    2. A1 reads ticket markup (`Iced / Grande`, `Drink: SCDE`).
    3. A1 builds drink sequence step-by-step using 1-click chip buttons.
    4. If misclick occurs, A1 reorders or deletes individual steps without clearing the full sequence.
    5. System validates sequence order, ingredient choices, fill line precision, shot count, and toppings.
    6. System displays instant pass/fail feedback detailing any step or line mistake.
    7. A3 logs performance to SRS engine.
  - **Covers:** R6, R7, R8, R9, R10, R11, R12, R13, R14

### Requirements

#### Core Recipe Schema & Storage
- R1. The app shall define an extensible JSON schema for all Starbucks recipes (`M`, `CM`, `SCDE`, `CDE`), storing shot counts, syrup pump counts, steam time, pour order steps, and topping patterns.
- R2. The app shall persist SRS mastery data, attempt history, theme preference, and user settings in `LocalStorage`.

#### Spaced-Repetition Engine (SRS)
- R3. The app shall implement an SM-2 / Leitner spaced-repetition algorithm weighting drink selection to present weak items more often while capping Short size frequency at <5%.

#### Mode 1: Spec & Formula Drill
- R4. The app shall provide a rapid quiz interface testing steam milk duration, Q-shot counts, syrup pumps, and drink rules, with a 1-click Refresh button to skip to another drink.
- R5. The app shall render instant feedback comparing submitted values against recipe specs and update the item's SRS interval.

#### Mode 2: Bar Station Simulator
- R6. The app shall render authentic Starbucks sticker labels with centered box values, ticket metadata, and randomized CM syrup specs (Vanilla vs Classic).
- R7. The app shall generate drink tickets with 90% base recipe / 10% custom modification probability.
- R8. The app shall render a Cold Cup SVG visualizer featuring 3 fill lines (Bottom, Middle, Top), Siren logo, Top of Logo mark, and top rim marks (6mm, 12mm).
- R9. The app shall render a Hot Steaming Pitcher SVG visualizer (Short, Tall, Grande, Venti, Max lines) and Hot Cup (12mm rim line).
- R10. The app shall enforce exact pouring step order validation for cup assembly across all 6 recipes (`M`, `CM`, `SCDE`, `CDE`).
- R11. The app shall provide 1-click chip selectors for all bar actions, replacing dropdown menus.
- R12. The app shall keep all action options (including steam milk and line targets) visible at all times without hint text.
- R13. The app shall allow users to reorder (move up/down) or delete individual steps in the sequence builder.
- R14. The app shall evaluate completed cups against exact order requirements, displaying detailed line-by-line feedback.

---

## Implementation Units

### U1. Extended Recipe Schema & Seed Data (`R1`, `R2`)
- **Files:** `src/data/recipes.js`, `src/utils/storage.js`
- **Updates:** Add `SCDE` (Salted Caramel Cold Foam Dolce Espresso) and `CDE` (Coconut Dolce Espresso) recipes. Update CM syrup ticket metadata.

### U2. Cold Cup SVG & Line Markers (`R8`)
- **Files:** `src/components/cold-cup.js`, `src/styles/vessels.css`
- **Updates:** Add `logo_top` line marker to SVG visualizer.

### U3. Ticket Generator & Centered Sticker (`R6`, `R7`)
- **Files:** `src/components/ticket.js`, `src/styles/ticket.css`
- **Updates:** Add CM Vanilla vs Classic syrup ticket generation, centered box values.

### U4. Bar Station 1-Click Chip Controls & Always-Visible Options (`R11`, `R12`)
- **Files:** `src/components/bar-station.js`, `src/styles/station.css`
- **Updates:** Replace dropdowns with chip buttons. Keep Steam Milk, Pour Line, Ice Line options visible at all times without hint labels.

### U5. Interactive Step Sequence Editor (Reorder / Delete) (`R13`)
- **Files:** `src/components/bar-station.js`, `src/styles/station.css`
- **Updates:** Add `[↑]`, `[↓]`, `[✕]` controls to each step item in the sequence list.

### U6. Pour Validator Engine Update (`R10`, `R14`)
- **Files:** `src/engine/validator.js`
- **Updates:** Implement validation rules for `SCDE` (swirl cup, ice to logo top, SCDE foam to 6mm, cinnamon powder 3-4 shakes) and `CDE` (stir/mix, coconut milk to middle line, ice to logo top, coconut foam to 6mm).

---

## Verification Contract

### Automated Tests
- Run build check: `pnpm build`

### Manual Verification
1. Open Bar Station Sim Mode:
   - Verify all action choices (Steam Milk, Milk Line, Ice Line) are visible.
   - Verify unbiased line labels ("6mm from Rim", "Top Line", "Top of Logo").
   - Test 1-click chip buttons.
   - Build a 4-step sequence, click `[↑]` to move step up, click `[✕]` to delete step 2.
2. Test `SCDE` Order:
   - Asian Dolce Sauce -> Q-shots -> Swirl Cup -> Ice to Top of Logo -> SCDE Foam to 6mm -> Cinnamon Powder 3-4 shakes -> Flat Lid.
   - Verify 100% correct validation.
3. Test `CDE` Order:
   - Asian Dolce Sauce -> Q-shots -> Stir -> Coconut Milk to Middle Line -> Ice to Top of Logo -> Coconut Foam to 6mm -> Flat Lid.
   - Verify 100% correct validation.

---

## Definition of Done
- All 6 recipes fully specified and validated.
- Step list supports 1-click move up/down and delete individual step.
- Instant chip selectors replace all dropdowns.
- Always-visible, unbiased action options.
- Cold Cup visualizer includes `logo_top` line mark.
- Clean build with zero errors.
