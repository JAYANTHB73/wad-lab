# Week 02 — Make your website interactive

**Goal:** by the end of this lab your web page reacts to the user. It calculates, checks input, remembers choices and opens dialogs.

**Tools:** VS Code + Live Server + Chrome DevTools (F12). No installation beyond Week 1.

[Student Guide (PDF)](Student-Guide.pdf) · [JavaScript bank](js-bank/README.md) · [Practice tasks](practice/README.md) · [CampusBite demo](campusbite-demo/index.html) · [Course home](../README.md)

---

## Before the lab (about 60 minutes)

JavaScript is new for most of you. Do this at home so the lab can focus on making pages interactive.

- [ ] In your lab workspace, make a `week-02` folder. **Copy** this week's `examples` and `js-bank` folders into it.
- [ ] Read **Language essentials** below (10 min).
- [ ] In your copy of the bank, open `run.html`. **Read and run examples 01–12** (about 30 min). Change a value and run again.
- [ ] **Attempt exercises 01–06** (about 20 min). Check with the solutions only after trying.

**New to programming, or ran out of time?** Come anyway. The first 25 minutes of the lab revise exactly what you need. Finish the pre-lab as homework.

## The lab (120 minutes)

| Time | Step | What happens |
|---|---|---|
| 0–10 | Warm-up | Week 1 CampusBite order page: *why doesn't the total change?* Then three "predict the output" questions, answered together. |
| 10–25 | **1. Learn: JavaScript in one file** | Example 01 (variables, if, function, array, object, changing the page), then bank example 15 (arrays of objects). |
| 25–50 | **1. Learn: events and forms** | Examples 02 (click), 03 (live total) and 04 (validation). |
| 50–60 | **1. Learn: remembering** | Example 05: save a choice, refresh, see it in DevTools. |
| 60–70 | **1. Learn: quick tour** | Examples 06 (collapsible, dialog, transition) and 07 (adding elements): run and see them work. |
| 70–78 | **2. Connect** | Faculty shows the Week 2 CampusBite demo and which example each feature comes from. |
| 78–105 | **3. Practise** | Everyone: **Practice A**. Fast finishers: Practice B. |
| 105–115 | **4. Apply** | Your team picks its Lab Exercise 2 features and starts. |
| 115–120 | Recap | Explain one event handler you wrote. Commit and push. |

---

## 1. Learn — the examples

Run each file **here** with Live Server, and keep DevTools (F12) open on the **Console** tab.
**Do every "Try this" change in your own copy** (`wad-labs-<rollno>/week-02/examples/`), never in the learning hub.

| # | Files | You learn | In the lab | Try this (in your copy) |
|---|---|---|---|---|
| 01 | [01-js-basics](examples/01-js-basics.html) | Variables, if, function, loop, array, object, writing to the page | **Taught** | Change `quantity` to 4 and reload. Which message changes? |
| 02 | [02-dom-events](examples/02-dom-events.html) | Finding elements, `addEventListener`, `textContent` | **Taught** | Add a third button for Upma |
| 03 | [03-order-total](examples/03-order-total.html) | Reading `.value`, `Number()`, `input` and `change` events | **Taught** | Allow quantities up to 5 |
| 04 | [04-form-validation](examples/04-form-validation.html) | `submit`, `preventDefault()`, `trim()`, showing errors | **Taught** | Add a check: roll number must be 10 characters |
| 05 | [05-local-storage](examples/05-local-storage.html) | `setItem`, `getItem`, `removeItem` | **Taught** | Find the saved value in DevTools → Application → Local Storage |
| 06 | [06-interactive-ui](examples/06-interactive-ui.html) | `details`/`summary`, `<dialog>` + `showModal()`, CSS `transition` | Shown briefly; read the comments at home | Change the transition time from 0.5s to 2s |
| 07 | [07-dynamic-list](examples/07-dynamic-list.html) | `createElement`, `appendChild`, `remove()` | Shown briefly; read the comments at home | Type `<b>hi</b>`. Why is it not bold? |
| 08 | [08-save-cart](examples/08-save-cart.html) | Saving an array of objects with `JSON.stringify` / `JSON.parse` | **Explore on your own** after the lab | Add a "remove last item" button |

### Language essentials

- **Where JavaScript goes:** in a separate `.js` file, loaded with `<script src="app.js"></script>` at the end of `<body>`. By then the HTML above it exists.
- **Variables:** `const` for values you will not reassign, `let` for values that change. Avoid `var`.
- **Types:** string `"Idli"`, number `35`, boolean `true`, plus `null` and `undefined`. `typeof` tells you the type.
- **Form values are strings.** `"5" + 2` is `"52"`. Convert first: `Number("5") + 2` is `7`. Careful: `Number("")` is `0`, so check for blank input.
- **Compare with `===`.** `5 === "5"` is `false`, because the types differ.
- **Falsy values:** `""`, `0`, `null`, `undefined` and `NaN` count as false in an `if`.
- **Functions** take parameters and `return` a result: `function bill(price, count) { return price * count; }`.
- **Arrays** are ordered lists: `push`, `pop`, `length`, `includes`, `join`. **Objects** group named values: `item.price`.

### The page (DOM) and events

- The **DOM** is the page as JavaScript sees it. `document.getElementById("total")` finds one element.
- `element.textContent = "..."` changes text safely. User input is shown as plain text and never run as HTML.
- `element.addEventListener("click", function () { ... })`: the function runs **later**, each time the event happens.
- Useful events: `click` (buttons), `input` (every key press), `change` (drop-downs), `submit` (forms).
- `event.preventDefault()` stops the browser's normal action, such as reloading the page on submit.

### Validation

Check for empty, too short, out of range and wrong format. Show the message next to the problem and move the cursor there with `focus()`.
**Browser checks only help the user**; anyone can bypass them. In Week 5 the server checks again.

### localStorage

Saves small pieces of **text** in this browser: `setItem(key, text)`, `getItem(key)` (gives `null` if missing) and `removeItem(key)`.
For arrays and objects use `JSON.stringify` to save and `JSON.parse` to load.
It is **not** a database and **not** secure: never store passwords.

### Debugging in 3 steps

1. **Console** (F12): read the red error. It tells you the file and the line number.
2. `console.log(value)` before the line that misbehaves, to see what the value really is.
3. **Sources** tab: click a line number to set a breakpoint, repeat the action, and inspect the variables.

Most bugs this week are a misspelt id, a missing `Number()`, or a script path that does not match the file name.

---

## 2. Connect — CampusBite Week 2

Open [campusbite-demo/index.html](campusbite-demo/index.html). It is the Week 1 website, now interactive:

| Page | What is new | Built with example |
|---|---|---|
| Menu | Cards are **built from data** (`menu-data.js`), plus a live search box | 07 + bank 15 (arrays of objects) |
| Order | Live total that flashes, full validation, a confirmation **dialog**, last order **saved as JSON** | 03, 04, 06, 08 |
| Contact | **Collapsible FAQ**, live character counter, feedback validation | 06, 03, 04 |

Notice that every price now lives in **one file**, `menu-data.js`. In Week 4 that data moves to a server, and in Week 6 into a database. That is the road to full stack.

## 3. Practise

Read the tasks in [practice/README.md](practice/README.md) and do them in your lab workspace, in `week-02/practice/`.

| What | Status |
|---|---|
| Practice A: snack bill | **Compulsory**, in the lab |
| Practice B: meal preference | Additional: fast finishers in the lab, others at home |
| JavaScript bank exercises 07–12 | Additional: during or after this week |
| JavaScript bank 13–20 | Additional practice |
| Practice challenge and bank 21–24 | Optional |

## 4. Apply — Lab Exercise 2 (your team project)

The syllabus Lab Exercise 2 is: *add JavaScript interactivity to Exercise 1: client-side form validation, DOM manipulation, events, local storage, and interactive UI elements (modal dialogs, collapsible sections, animated transitions).*

- [ ] One form validated with JavaScript, with a clear message for each mistake.
- [ ] Something built from a data array (product, post or article cards).
- [ ] One thing remembered with `localStorage` (cart, draft or preference; never passwords).
- [ ] One `<dialog>`, one `<details>` section and one CSS transition.
- [ ] No errors in the Console.

| CampusBite does… | CampusKart could… | CampusBuzz could… | CampusVibe could… |
|---|---|---|---|
| Builds menu cards from an array | Build product cards | Build post cards | Build article cards |
| Saves the last order | Save the cart | Save a post draft | Save an article draft |
| Shows an order dialog | Show an "added to cart" dialog | Confirm before deleting a post | Preview before publishing |

---

## Lab record — what to submit for Week 2

Keep everything in your lab workspace (`wad-labs-<rollno>/week-02/`) and push it. Faculty will tell you how to submit.

1. Practice A (and B if done): your HTML/JS files and screenshots of one valid and one invalid input.
2. JavaScript bank exercises 01–06 (and any of 07–12 you have done), with output matching.
3. Lab Exercise 2: your team repository link, plus a short screen recording or screenshots of each interactive feature.

## Viva practice

<details><summary>1. Why do we need JavaScript if we have HTML and CSS?</summary>HTML and CSS describe a page. JavaScript adds behaviour: calculating, checking input and reacting to the user.</details>
<details><summary>2. let vs const?</summary>let can be reassigned; const cannot.</details>
<details><summary>3. Why do we convert input values with Number()?</summary>Values from form fields are always strings.</details>
<details><summary>4. What is NaN?</summary>"Not a Number": the result of a failed numeric conversion, such as Number("abc").</details>
<details><summary>5. What is the DOM?</summary>The browser's object model of the page, which JavaScript can read and change.</details>
<details><summary>6. What is an event listener?</summary>A function registered to run when a particular event happens on an element.</details>
<details><summary>7. Why use event.preventDefault() on submit?</summary>To stop the page from reloading, so our JavaScript can handle the form.</details>
<details><summary>8. Why textContent and not innerHTML for user text?</summary>textContent shows text as text. innerHTML would run any HTML the user typed, which is unsafe (XSS).</details>
<details><summary>9. Is client-side validation enough?</summary>No. It helps the user but can be bypassed. The server must validate again.</details>
<details><summary>10. What does getItem return for a missing key?</summary>null.</details>
<details><summary>11. Why JSON.stringify before localStorage.setItem?</summary>localStorage stores only strings. stringify turns an array or object into a string.</details>
<details><summary>12. What is a modal dialog?</summary>A window on top of the page that must be closed before you continue. Opened with showModal().</details>
<details><summary>13. How does a CSS transition work?</summary>When a property changes, for example via a class, the browser animates it over the given time.</details>
<details><summary>14. How do you debug a button that does nothing?</summary>Check the Console for errors, check the id spelling and the script path, and add console.log inside the handler.</details>

### Predict the output

<details><summary><code>"5" + 2</code></summary><code>"52"</code>: string joining</details>
<details><summary><code>Number("5") + 2</code></summary><code>7</code></details>
<details><summary><code>5 === "5"</code></summary><code>false</code></details>
<details><summary><code>Number("")</code></summary><code>0</code>: that is why we check for blank input first</details>
<details><summary><code>const a = [10, 20]; a.push(30); a.length</code></summary><code>3</code></details>

## Stuck?

| Problem | Fix |
|---|---|
| Nothing happens, no error | Is the `<script>` tag at the end of `<body>`? Is the file name spelt exactly right? |
| `Cannot read properties of null` | `getElementById` found nothing: the id in JS does not match the id in HTML. |
| Total shows `NaN` | You forgot `Number()`, or the value is blank. |
| Saved value not restored | Are you opening the page with Live Server every time? `localStorage` is separate for each address. |

**Free reading:** [javascript.info: the basics](https://javascript.info/first-steps) · [MDN: JavaScript first steps](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting) · [MDN: the DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction) · [MDN: form validation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation)
