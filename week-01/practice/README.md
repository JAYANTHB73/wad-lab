# Week 01 practice

Do these in **your lab workspace**, in a folder `wad-labs-<rollno>/week-01/practice/`, never in the learning hub.
Use made-up details only.

| Task | Who | Time |
|---|---|---|
| Practice A: meal pass form | Everyone, in the lab | 25–35 min |
| Practice B: lunch menu page | Fast finishers in the lab, everyone else at home | 25 min |
| Challenge: price list page | Optional | 20 min |

Reference answers appear in `practice/answers/` here **after all four sections have finished the lab**. Try first: a wrong attempt teaches more than a copied answer.

---

## Practice A — Meal pass form

Build `practice-a-meal-pass.html` using Bootstrap.

1. Copy the `vendor` folder from the hub's `week-01/examples/` into your `practice` folder. Link `vendor/bootstrap.min.css`.
2. Make a form with:
   - full name and roll number, **side by side on a laptop, stacked on a phone** (hint: `row` and `col-md-6`)
   - college email (`type="email"`)
   - department drop-down (`form-select`) with a "Choose a department" first option
   - breakfast or lunch pass (two radio buttons with the same `name`)
   - an "I agree to collect my meals on time" checkbox
   - Submit and Clear buttons
3. Every input needs a `<label>`. Every field is `required`.

**Check your work**

- [ ] Submit with everything empty: the browser stops you.
- [ ] Type `abc` as the email: the browser stops you.
- [ ] Fill everything correctly and submit: the page reloads and your values appear in the address bar.
- [ ] Clear empties the form.
- [ ] At phone width (F12 → device toolbar → 390 px), name and roll number are stacked.

Stuck? Look again at `examples/04-forms.html` and `examples/08-bootstrap.html`.

---

## Practice B — Lunch menu page

Build `practice-b-lunch-menu.html` with plain CSS (no Bootstrap).

1. A header made with **Flexbox**: "CampusBite" on the left, two links on the right ("Lunch" and "Pickup rules").
2. Three lunch cards (name, description, price) in a **Grid**: three columns on a laptop, **one column at 650 px or less**.
3. A "Pickup rules" section with a list of two rules. The header links jump to the sections (`href="#rules"`).

**Check your work**

- [ ] At 1200 px: three cards in one row.
- [ ] At 390 px: one card per row and no sideways scrolling.
- [ ] Both header links jump to the right section.

Stuck? Look again at `examples/06-flexbox.html` and `examples/07-grid-responsive.html`.

---

## Challenge (optional) — Price list

Make a page with the full CampusBite price list as a table (see `campusbite-facts` in `start-here/`).
Add a caption and column headings, and highlight the most expensive item with a class. No answer is given: compare with a friend.
