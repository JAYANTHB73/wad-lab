# Week 02 practice

Do these in **your lab workspace**, in a folder `wad-labs-<rollno>/week-02/practice/`, never in the learning hub.
Use made-up details only.

| Task | Status | Time |
|---|---|---|
| Practice A: snack bill calculator | **Compulsory**, in the lab | 20–30 min |
| Practice B: meal preference form | Additional: fast finishers in the lab, others at home | 30 min |
| Challenge: add a dialog and an FAQ | Optional | 20 min |
| [JavaScript bank](../js-bank/README.md) exercises 07–12, then 13–20 | Additional practice | 10 min each |

Reference answers appear in `practice/answers/` here **after all four sections have finished the lab**. Try first.

---

## Practice A — Snack bill calculator

Make `practice-a-snack-bill.html` and `practice-a-snack-bill.js`.

1. A drop-down with two combos: Breakfast combo Rs. 100 and Lunch combo Rs. 150. Put the price in each option's `value`.
2. A quantity box (`type="number"`).
3. A paragraph that shows the total. It must update **while the user types or changes the combo**, with no button.
4. Accept only whole numbers from 1 to 3. For anything else show "Choose 1 to 3 combos."

**Check your work**

| Combo | Quantity | You should see |
|---|---|---|
| Breakfast | 2 | Total: Rs. 200 |
| Lunch | 3 | Total: Rs. 450 |
| Breakfast | (blank) | Choose 1 to 3 combos. |
| Breakfast | 0 | Choose 1 to 3 combos. |
| Breakfast | 4 | Choose 1 to 3 combos. |
| Breakfast | 1.5 | Choose 1 to 3 combos. |

Stuck? Example [03-order-total](../examples/03-order-total.html) does almost the same thing.

---

## Practice B — Meal preference form

Make `practice-b-meal-preference.html` and `.js`.

1. A form with a name box, a meal drop-down and a Save button.
2. On submit: if the trimmed name is shorter than 2 letters, show an error and do **not** save.
3. If the name is fine, save **only the meal** in `localStorage` (never save personal details).
4. When the page opens, restore the saved meal.
5. A "Clear" button removes the saved meal.

**Check your work**

- [ ] Name "A": error shown, nothing saved (DevTools → Application → Local Storage is empty).
- [ ] Name "Anu", meal "Masala Dosa": saved message.
- [ ] Refresh: Masala Dosa is selected again.
- [ ] Clear, then refresh: the first meal is selected.

Stuck? Look at examples [04-form-validation](../examples/04-form-validation.html) and [05-local-storage](../examples/05-local-storage.html).

---

## Challenge (optional)

Add to Practice B:

- a "Help" `<details>` section that explains the form, and
- a `<dialog>` that opens after a successful save.

No answer is given. See example [06-interactive-ui](../examples/06-interactive-ui.html).
