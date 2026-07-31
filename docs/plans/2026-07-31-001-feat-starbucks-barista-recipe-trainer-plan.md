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

- **Objective:** Build a high-efficiency web-based Starbucks Barista Recipe Trainer with Spaced-Repetition System (SRS), featuring Spec & Formula Drill Mode (Mode 1) and a functional Bar Station Simulator Mode (Mode 2) using ticket stickers, exact cup/pitcher lines, and strict pour-order validation.
- **Product Authority:** Barista Trainee efficiency, rapid drink recognition, exact pour-line accuracy, and muscle memory mastery.
- **Open Blockers:** None.

---

## Product Contract

### Summary
The Starbucks Barista Recipe Trainer is an interactive web application that accelerates recipe memorization and bar-station muscle memory. It combines an SRS-based formula/spec quiz mode with a high-speed bar station simulator driven by authentic ticket stickers, exact cold cup & steaming pitcher lines, and strict step-order validation.

### Problem Frame
New Starbucks baristas must memorize dozens of drink recipes, pump counts, shot counts, milk steam times, and strict pour sequences under intense store rush conditions. Traditional paper flashcards fail to test the spatial precision (cup lines, rim gaps) and step-by-step pour ordering required at the espresso bar. This application provides high-frequency, low-friction repetition designed to build immediate visual ticket recognition and rapid muscle memory.

### Key Decisions
- **SRS Spaced Repetition Engine:** Implements a SuperMemo SM-2 / Leitner weighted algorithm to dynamically increase frequency for drinks, sizes, or pump/shot specs where the trainee makes errors.
- **Two Complementary Training Modes:**
  - *Mode 1 (Spec & Formula Quiz):* Rapid-fire numeric/rule flashcard testing steam milk duration, Q-shot counts, classic/flavor syrup pumps, and drink-specific rules.
  - *Mode 2 (Bar Station Simulator):* High-fidelity ticket-to-cup fulfillment testing exact pouring sequence, vessel selection, line marks, and toppings.
- **Authentic Ticket Sticker Display:** Renders cup stickers replicating real store layout (Decaf, Shots, Syrup, Milk, Custom, Drink Code, Size/Temp header, Order metadata). Displays only drink codes (e.g. `M`, `CM`) without full drink names to train real-world ticket reading.
- **Functional SVG/CSS Vessel Visualizers:** Replicates Cold Cup (bottom/middle/top lines, logo, 6mm/12mm rim marks) and Hot Steaming Pitcher (Short, Tall, Grande, Venti, Max lines) + Hot Cup (12mm rim mark) prioritizing zero-lag interaction over heavy 3D graphics.
- **Fast Button Taps & Hotkey Controls:** Uses clean action buttons paired with keyboard shortcuts for instant step building without drag-and-drop friction.
- **Extensible JSON Recipe Schema:** Cleanly decouples recipe data from app logic, enabling seamless addition of future drink categories (frappuccinos, refreshers, teas).

### Actors
- A1. **Barista Trainee:** Learner performing rapid formula drills and bar station simulations.
- A2. **Ticket & Spec Generator:** Engine creating randomized base (90%) and custom-modified (10%) drink orders.
- A3. **SRS Evaluator:** Algorithm updating mastery weights, intervals, and review schedules based on user accuracy and reaction speed.

### Key Flows

- F1. Spec & Formula SRS Drill (Mode 1)
  - **Trigger:** Trainee launches Spec & Formula Drill Mode.
  - **Actors:** A1, A2, A3
  - **Steps:**
    1. A2 selects a target recipe + size + spec domain (e.g. "Caramel Macchiato Grande - Shot Count & Syrup Specs").
    2. A1 inputs answers for Steam Time, Q-Shots, Classic Syrup Pumps, Flavor Syrup Pumps, and special constraints.
    3. System compares input against recipe JSON.
    4. A3 updates SRS mastery rating and schedules next review interval.
  - **Covers:** R4, R5

- F2. Bar Station Ticket Fulfillment (Mode 2)
  - **Trigger:** Trainee launches Bar Station Simulator Mode.
  - **Actors:** A1, A2, A3
  - **Steps:**
    1. A2 generates a random ticket sticker (90% standard base recipe, 10% custom modification).
    2. A1 reads ticket markup (`Iced / Venti`, `Drink: CM`, `Milk: Soy`).
    3. A1 selects vessel (Cold Cup vs Steaming Pitcher + Hot Cup).
    4. A1 builds drink sequence step-by-step in exact pouring order (Syrup -> Milk to Line -> Ice to Line -> Shots on top -> Caramel Sauce 7-7-2).
    5. System validates sequence order, ingredient choices, fill line precision, shot count, and toppings.
    6. System displays instant pass/fail feedback detailing any step or line mistake.
    7. A3 logs performance to SRS engine.
  - **Covers:** R6, R7, R8, R9, R10, R11, R12

### Requirements

#### Core Recipe Schema & Storage
- R1. The app shall define an extensible JSON schema for all Starbucks recipes, storing:
  - Drink name, drink code (`M`, `CM`, etc.), temperature (Hot/Iced).
  - Q-shot counts for Short, Tall, Grande, Venti (e.g. `1, 2, 2, 3` for Mocha).
  - Syrup pump counts for Short, Tall, Grande, Venti (e.g. `1, 2, 3, 4` or `2, 3, 4`).
  - Syrup type constraints (e.g. CM flavor syrup uses Vanilla only).
  - Steam milk time (e.g. `1-3s, no foam` vs standard).
  - Pouring order steps (ordered array of ingredients, fill line targets, stir actions, topping patterns, lid types).
- R2. The app shall persist SRS mastery data, attempt history, and user settings in browser `LocalStorage`.

#### Spaced-Repetition Engine (SRS)
- R3. The app shall implement an SM-2 / Leitner spaced-repetition algorithm that dynamically weights drink selection to present weak or frequently missed recipes and sizes more often.

#### Mode 1: Spec & Formula Drill
- R4. The app shall provide a rapid quiz interface testing:
  - Steam milk duration (seconds and foam profile).
  - Q-shot counts per size.
  - Classic syrup pump counts per size.
  - Flavor syrup pump counts per size.
  - Drink-specific rules (e.g., Caramel Macchiato vanilla syrup constraint, Mocha stir spoon requirement).
- R5. The app shall render instant feedback comparing submitted values against exact recipe specs and update the item's SRS interval.

#### Mode 2: Bar Station Simulator
- R6. The app shall render an authentic Starbucks sticker label containing:
  - Temp & Size header (e.g. `Iced / Venti`).
  - Label grid boxes: `Decaf`, `Shots`, `Syrup`, `Milk`, `Custom`, `Drink` (code only).
  - Customer name, time ordered, order number, order type (`To Go`), item count (`1 of 1`).
- R7. The app shall generate drink tickets with a 90% base recipe probability and 10% custom modification probability (e.g., non-dairy milk, modified pump count, extra shots, light/no whip).
- R8. The app shall render a functional Cold Cup SVG/CSS visualizer featuring:
  - 3 fill lines (Bottom Line, Middle Line, Top Line).
  - Starbucks logo position marker in middle.
  - Top rim pour markers at `6mm` and `12mm` from rim.
- R9. The app shall render a functional Hot Steaming Pitcher visualizer featuring `Short`, `Tall`, `Grande`, `Venti`, and `Max` fill lines, alongside a Hot Cup visualizer with a `12mm` top rim line.
- R10. The app shall enforce exact pouring step order validation for cup assembly (e.g. Mocha: Syrup -> Shot -> Stir -> Steam Milk -> Pour to 12mm -> Whip; Iced CM: Syrup -> Milk to Top Line -> Ice to 12mm -> Shots -> 7-7-2 Caramel Sauce).
- R11. The app shall provide action buttons and optional keyboard hotkey bindings for rapid step selection and line filling.
- R12. The app shall evaluate completed cups against exact order requirements, displaying detailed line-by-line feedback on mistakes (e.g. wrong pour line, misordered step, missing stir, wrong lid type).

### Visualizations

```mermaid
flowchart TB
    subgraph Mode1["Mode 1: Formula SRS Drill"]
        M1_Start[Select Formula Drill] --> M1_Gen[Generate SRS Card]
        M1_Gen --> M1_Input[Input Shots, Pumps, Steam Time]
        M1_Input --> M1_Check{Correct Specs?}
        M1_Check -->|Yes| M1_Pass[Increase SRS Rating]
        M1_Check -->|No| M1_Fail[Decrease SRS Rating & Show Correction]
    end

    subgraph Mode2["Mode 2: Bar Station Simulator"]
        M2_Start[Select Bar Station Sim] --> M2_Sticker[Generate Ticket Sticker: Code + Modifiers]
        M2_Sticker --> M2_Vessel[Select Vessel: Cold Cup or Pitcher + Hot Cup]
        M2_Vessel --> M2_Assembly[Build Drink Step-by-Step in Exact Pour Order]
        M2_Assembly --> M2_Validate{Validate Step Order, Lines, Specs, Topping}
        M2_Validate -->|Pass| M2_Success[Log Success to SRS & Show Green Ticket]
        M2_Validate -->|Fail| M2_Error[Highlight Exact Pour / Line Mistake & Retry]
    end
```

### Scope Boundaries

#### Deferred for Later
- POS order creation interface (app focuses exclusively on bar cup fulfillment).
- Audio sound effects for milk steaming and espresso grinding.
- Multi-user online leaderboards (app uses local single-player SRS mastery).

#### Outside This Product's Identity
- Full restaurant management or cashier operations.
- Coffee bean sourcing and roasting documentation.
- Non-Starbucks beverage recipes.

### Acceptance Examples

- AE1. Iced Caramel Macchiato Grande Fulfillment
  - **Covers:** R6, R7, R8, R10, R12
  - **Given:** Ticket sticker shows `Iced / Grande`, `Drink: CM`, no modifier boxes filled.
  - **When:** Trainee selects Cold Cup, adds 3 pumps Vanilla syrup, fills Whole Milk to Top Line, adds Ice to 12mm from rim, pours 2 Q-shots on top, drizzles Caramel Sauce in 7 vertical / 7 horizontal / 2 round pattern, and caps with Flat Lid.
  - **Then:** System reports 100% Correct Fulfillment and logs success.

- AE2. Hot Mocha Venti Fulfillment
  - **Covers:** R6, R9, R10, R12
  - **Given:** Ticket sticker shows `Hot / Venti`, `Drink: M`, no modifier boxes filled.
  - **When:** Trainee adds 5 pumps Mocha sauce to Hot Cup, pulls 3 Q-shots into cup, stirs with spoon, fills Steaming Pitcher with Whole Milk to Venti Line, steams 1-3s (no foam), pours milk to 12mm from cup rim, adds Whipping Cream (stir round then top middle).
  - **Then:** System validates correct stir step, steam duration, milk line, and topping pattern.

### Dependencies / Assumptions
- Requires modern web browser supporting ES6 JavaScript, HTML5 SVG, and CSS Grid/Flexbox.
- Assumes initial 4 recipes (`Mocha`, `Iced Mocha`, `Caramel Macchiato`, `Iced Caramel Macchiato`) serve as the seed dataset for JSON schema expansion.

---

## Planning Contract

### Product Contract Preservation
Product Contract unchanged.

### Key Technical Decisions (KTDs)

- **KTD-1: Modular Vite + Vanilla ES6 SPA Architecture**
  - High performance, zero runtime overhead SPA using Vite + Vanilla JS modules. Component-driven JS files (`src/components/`) paired with CSS modules (`src/styles/`).
- **KTD-2: SuperMemo SM-2 Spaced Repetition Engine**
  - Implementation in `src/engine/srs.js` tracking item rating history (`easeFactor`, `interval`, `repetitions`, `errorCount`). Dynamic item picker using weighted probability: $P(item) \propto \frac{1 + \text{errorCount}}{\text{easeFactor}}$.
- **KTD-3: SVG Vessel Visualizers with Dynamic CSS Height Lines**
  - Cold Cup SVG (`src/components/cold-cup.js`) with exact line heights: Bottom Line (33%), Middle Line (55%), Top Line (78%), 12mm rim (90%), 6mm rim (95%).
  - Steaming Pitcher SVG (`src/components/pitcher.js`) with Short (25%), Tall (45%), Grande (65%), Venti (85%), Max (95%) lines.
- **KTD-4: Declarative Step Sequence Validator**
  - Evaluator engine (`src/engine/validator.js`) comparing trainee action array `[{action: 'ADD_SYRUP', ingredient: 'Vanilla', pumps: 3}, {action: 'POUR_MILK', milk: 'Whole', target: 'TOP_LINE'}, ...]` against expected recipe sequence array. Instant evaluation on completion or invalid action step.
- **KTD-5: Responsive Bar Station UI with Keyboard Hotkeys**
  - Keyboard shortcuts mapped to bar actions (`1-4` for pumps/shots, `M` for milk, `I` for ice, `S` for stir, `C` for caramel drizzle, `W` for whip, `Enter` to submit cup).

---

## Implementation Units

### U1. Core Recipe Schema, Seed Data, and Storage (`R1`, `R2`)
- **Goal:** Define recipe JSON data structures and LocalStorage wrapper for persistence.
- **Files:**
  - `src/data/recipes.js`
  - `src/utils/storage.js`
- **Patterns:** Pure JS modules with freeze-enforced data objects.
- **Test Scenarios:**
  - Verify recipe schema holds all 4 initial recipes with exact specs (Mocha, Iced Mocha, CM, Iced CM).
  - Verify LocalStorage saves and restores SRS state across sessions.

### U2. Spaced Repetition System Engine (`R3`)
- **Goal:** Implement SuperMemo SM-2 algorithm for weighted recipe item selection.
- **Files:**
  - `src/engine/srs.js`
- **Patterns:** Functional stateless scoring helpers + stateful scheduler object.
- **Test Scenarios:**
  - Test SM-2 interval expansion on correct answer (`quality >= 3`).
  - Test SM-2 reset on incorrect answer (`quality < 3`).
  - Test weighted random selection prioritizing items with low ease factor / high error count.

### U3. Ticket Sticker Generator Component (`R6`, `R7`)
- **Goal:** Generate randomized 90% base / 10% modified drink tickets and render authentic sticker UI.
- **Files:**
  - `src/components/ticket.js`
  - `src/styles/ticket.css`
- **Patterns:** CSS Grid layout matching store label format, box rendering with abbreviation codes (`M`, `CM`, `NS`, `+AD`).
- **Test Scenarios:**
  - Verify 90% standard / 10% custom modifier distribution over 100 iterations.
  - Verify ticket sticker displays correct header, boxes, customer name, order timestamp.

### U4. Mode 1: Spec & Formula Drill Component (`R4`, `R5`)
- **Goal:** Interactive rapid numeric and rule quiz interface for formula specs.
- **Files:**
  - `src/components/mode1-quiz.js`
  - `src/styles/quiz.css`
- **Patterns:** Form-based fast-input UI with instant green/red diff feedback and SRS scoring integration.
- **Test Scenarios:**
  - Test quiz submission for Caramel Macchiato shot count (1, 2, 2, 3) and syrup constraint (Vanilla only).
  - Test feedback rendering and score logging on incorrect input.

### U5. Mode 2: Vessel SVG Visualizers (`R8`, `R9`)
- **Goal:** Render Cold Cup, Steaming Pitcher, and Hot Cup SVG graphics with accurate line positions.
- **Files:**
  - `src/components/cold-cup.js`
  - `src/components/pitcher.js`
  - `src/components/hot-cup.js`
  - `src/styles/vessels.css`
- **Patterns:** Scalable Vector Graphics (SVG) with parametric CSS fill levels and clickable fill region targets.
- **Test Scenarios:**
  - Verify Cold Cup renders 3 lines (bottom, middle, top), logo, 6mm, 12mm marks.
  - Verify Steaming Pitcher renders Short, Tall, Grande, Venti, Max lines.
  - Test liquid height visual response to fill selection.

### U6. Mode 2: Bar Station Assembly Simulator & Validator (`R10`, `R11`, `R12`)
- **Goal:** Action control bar, keyboard hotkey bindings, step sequence builder, and pour validator.
- **Files:**
  - `src/components/bar-station.js`
  - `src/engine/validator.js`
  - `src/styles/station.css`
- **Patterns:** State machine tracking current cup assembly steps, comparing against recipe expectation array.
- **Test Scenarios:**
  - Validate correct Iced Caramel Macchiato pour sequence (Syrup -> Milk to Top Line -> Ice to 12mm -> Shots -> Caramel 7-7-2).
  - Validate Hot Mocha pour sequence including mandatory stir spoon step and 1-3s steam milk duration.
  - Test keyboard hotkey triggers for rapid action inputs.

### U7. Main App Layout & Progress Dashboard (`R2`)
- **Goal:** Top navigation bar, mode switcher (Mode 1 Quiz vs Mode 2 Simulator), and SRS mastery statistics.
- **Files:**
  - `index.html`
  - `src/app.js`
  - `src/components/dashboard.js`
  - `src/styles/main.css`
- **Patterns:** Single Page App router/view container with clean dark barista aesthetics.
- **Test Scenarios:**
  - Test navigation between Mode 1, Mode 2, and Progress Dashboard.
  - Test progress dashboard summary stats (total drills, accuracy rate, weak items list).

---

## Verification Contract

### Automated Tests
- Run JS unit tests / linters (if available):
  `npm test` or native node assertion scripts.

### Manual Verification
1. Launch Vite dev server (`npm run dev` or local server).
2. Open Mode 1 Quiz: Complete 5 rapid formula drills for Mocha and Caramel Macchiato across Short, Tall, Grande, Venti sizes.
3. Open Mode 2 Simulator:
   - Fulfill an Iced Caramel Macchiato Grande ticket: verify Cold Cup lines (Whole milk to Top Line, Ice to 12mm, 2 shots on top, Caramel 7-7-2 drizzle).
   - Fulfill a Hot Mocha Venti ticket: verify Steaming Pitcher line (Venti), 1-3s steam duration, 5 Mocha pumps, 3 shots, spoon stir step, 12mm cup milk pour, whip cream topping.
4. Verify instant feedback highlights any deliberate step or line error.
5. Check Progress Dashboard to confirm SRS ratings update correctly.

---

## Definition of Done

- All 4 initial recipes (`Mocha`, `Iced Mocha`, `Caramel Macchiato`, `Iced Caramel Macchiato`) fully implemented in JSON schema.
- SRS SM-2 engine active and persistent in `LocalStorage`.
- Mode 1 Spec & Formula Quiz functional with instant feedback.
- Mode 2 Bar Station Simulator functional with authentic ticket sticker layout, Cold Cup & Steaming Pitcher SVG line visualizers, step sequence builder, and exact pour validator.
- Clean, responsive UI with keyboard hotkey support.
