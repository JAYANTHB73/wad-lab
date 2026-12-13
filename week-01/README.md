# Week 01 — Build your first responsive website

**Goal:** by the end of this lab you can build a multi-page website that looks good on a phone and on a laptop.

**Tools:** VS Code + Live Server. No internet needed for any file this week.

[Student Guide (PDF)](Student-Guide.pdf) · [Practice tasks](practice/README.md) · [CampusBite demo](campusbite-demo/index.html) · [Course home](../README.md)

---

## Before the lab (about 30 minutes)

- [ ] Finish the [setup guide](../start-here/README.md): VS Code, Live Server, Git, the learning hub and your lab workspace.
- [ ] In your lab workspace, make a `week-01` folder and **copy** this week's `examples` folder into it.
- [ ] Open examples 01, 02 and 03 below with Live Server. You learnt basic HTML in earlier courses; this is a quick refresh.

## The lab (120 minutes)

| Time | Step | What happens |
|---|---|---|
| 0–10 | Setup check | Open `examples/01-html-structure.html` with Live Server. Check your copy is in your lab workspace. Help your neighbour. |
| 10–45 | **1. Learn** | Faculty explains examples 04 to 08. You run each one and change one thing. |
| 45–55 | **2. Connect** | Faculty opens the CampusBite demo and shows where each example is used. |
| 55–90 | **3. Practise** | Everyone: Practice A. Fast finishers: Practice B. |
| 90–115 | **4. Apply** | Your team starts its own website (Lab Exercise 1). |
| 115–120 | Recap | Two viva questions. Commit and push your work. |

---

## 1. Learn — the examples

Open each file with Live Server (right-click → **Open with Live Server**) and read the comments in the code.

**Do every "Try this" change in your own copy** (`wad-labs-<rollno>/week-01/examples/`), never in the learning hub. Break things freely there: if you get lost, copy a fresh file from the hub.

| # | File | You learn | You should see | Try this |
|---|---|---|---|---|
| 01 | [01-html-structure](examples/01-html-structure.html) | Page skeleton, `header`, `main`, `section`, `footer`, headings, lists | Breakfast list and numbered order steps | Add a "Today's lunch" section with three items |
| 02 | [02-links-images](examples/02-links-images.html) | Relative, external and `#` links, images, `alt`, `figure` | A food picture and a menu bar | Rename the image file to break it. What do you see instead? |
| 03 | [03-tables](examples/03-tables.html) | `table`, `caption`, `thead`, `tbody`, `th`, `td` | A price list with six items | Add a "Tea, Snack, 15" row |
| 04 | [04-forms](examples/04-forms.html) | Labels, text, email, number, date, select, radio, checkbox, textarea, `required` | An order form that refuses empty fields | Submit it, then read the address bar. Where did your data go? |
| 05 | [05-css-basics](examples/05-css-basics.html) + [05-styles.css](examples/05-styles.css) | External CSS, element / class / id selectors, `:hover`, the box model | Two notices and a box with padding, border and margin | Change the box's padding to 40px, then its margin to 0 |
| 06 | [06-flexbox](examples/06-flexbox.html) | `display: flex`, `justify-content`, `align-items`, `gap`, `flex-wrap` | A header with links on the right; meal cards in a row | Change `space-between` to `center` |
| 07 | [07-grid-responsive](examples/07-grid-responsive.html) | `display: grid`, `fr`, media queries | Six cards: 3 columns → 2 → 1 as the window narrows | Make the desktop layout 4 columns |
| 08 | [08-bootstrap](examples/08-bootstrap.html) | Navbar, container, row, `col-md-4`, card, button, `form-label`, `form-select` | A green navbar, three cards and a small form | Add a fourth card. Where does it go? |

### Key ideas in plain words

- **HTML gives meaning, CSS gives looks.** A tag such as `<h1>` says "this is the main heading"; CSS decides its colour and size.
- **Element, attribute, value:** in `<img src="canteen.svg" alt="...">`, `img` is the element, `src` and `alt` are attributes, and the text in quotes is the value.
- **Selectors:** `p` styles every paragraph, `.notice` styles every element with that class, `#deadline` styles the one element with that id.
- **Box model:** every element is a box. From inside out: content → padding → border → margin. Padding is inside the border; margin is outside.
- **Flexbox vs Grid:** Flexbox arranges items in **one** line (a row *or* a column). Grid arranges items in rows **and** columns.
- **Media query:** `@media (max-width: 600px) { ... }` means "use these rules only when the screen is 600 px wide or less".
- **Bootstrap:** a ready-made stylesheet. `container` centres the page, `row` holds columns, `col-md-4` takes 4 of 12 columns on medium and larger screens and stacks on phones.
- **Labels matter:** `<label for="email">` must match `<input id="email">`. Screen readers use it, and clicking the label focuses the input.

---

## 2. Connect — CampusBite demo

Open [campusbite-demo/index.html](campusbite-demo/index.html). It is a four-page canteen website built only from this week's examples.

| You see in CampusBite | Built with example |
|---|---|
| Header with links on the right | 06 Flexbox |
| Menu cards: 3 → 2 → 1 columns | 07 Grid and media queries |
| Three "Plan your visit" boxes | 08 Bootstrap row and columns |
| Order and feedback forms | 04 Forms + 08 Bootstrap form classes |
| Colours, spacing, hover underline | 05 CSS |

Make the browser narrow (or press F12 → device toolbar) and watch each part change.
CampusBite is the class demo. **You do not submit CampusBite.**

## 3. Practise

Read the tasks in [practice/README.md](practice/README.md) and do them in your lab workspace, in `week-01/practice/`.

## 4. Apply — Lab Exercise 1 (your team project)

The syllabus Lab Exercise 1 is: *build a responsive website (3–4 pages) for your project domain.*

Work in your team's repository ([CampusKart](https://github.com/bhapra/wad-capstone-campuskart), [CampusBuzz](https://github.com/bhapra/wad-capstone-campusbuzz) or [CampusVibe](https://github.com/bhapra/wad-capstone-campusvibe)).

- [ ] A landing page, one or two content pages, and a page with a form.
- [ ] The same header and navigation on every page; every link works.
- [ ] At least one Flexbox layout, one Grid layout and one media query.
- [ ] Bootstrap used for at least the form or the cards.
- [ ] Every input has a label; every image has `alt` text.
- [ ] No sideways scrolling at 390 px.

| CampusBite has… | CampusKart could have… | CampusBuzz could have… | CampusVibe could have… |
|---|---|---|---|
| Menu cards | Product cards | Post cards | Article cards |
| Order form | Checkout form | Sign-up form | Write-an-article form |
| Contact page | Help page | About page | About page |

Start in the lab and finish at home before the next lab.

---

## Lab record — what to submit for Week 1

Keep everything in your lab workspace (`wad-labs-<rollno>/week-01/`) and push it. Faculty will tell you how to submit.

1. Practice A (and B if done): your HTML/CSS files and one phone-width and one laptop-width screenshot.
2. Lab Exercise 1: your team repository link and screenshots of every page.
3. Two lines: one thing you learnt, one thing that confused you.

## Viva practice

Try to answer before opening each answer.

<details><summary>1. What is the difference between HTML and CSS?</summary>HTML gives the content and its meaning. CSS controls how it looks.</details>
<details><summary>2. Why do we use semantic tags like header, main and footer?</summary>They describe the role of each part. Screen readers, search engines and other developers understand the page better.</details>
<details><summary>3. What is the use of the alt attribute?</summary>It describes an image for screen readers and is shown if the image does not load.</details>
<details><summary>4. Why must a label's for match an input's id?</summary>It connects them: screen readers read the label, and clicking the label focuses the input.</details>
<details><summary>5. What is the difference between a class and an id?</summary>A class can be used on many elements. An id must be unique on the page.</details>
<details><summary>6. Explain the box model.</summary>Content, then padding, then border, then margin, from inside to outside.</details>
<details><summary>7. Flexbox or Grid for a navigation bar? For a photo gallery?</summary>Flexbox for the navigation bar (one row). Grid for the gallery (rows and columns).</details>
<details><summary>8. What does a media query do?</summary>It applies CSS only when a condition is true, for example when the screen is 600 px wide or less.</details>
<details><summary>9. What does col-md-4 mean in Bootstrap?</summary>The element takes 4 of the 12 grid columns on medium screens and wider. On smaller screens it takes the full width.</details>
<details><summary>10. Why is the viewport meta tag needed?</summary>Without it, phones show a zoomed-out desktop page and media queries do not work as expected.</details>

## Stuck?

| Problem | Fix |
|---|---|
| The page shows no styles | Check the `href` of your `<link>` and the file name spelling. Paths are case-sensitive on GitHub. |
| Image not showing | Is the image in the same folder as the HTML file? Check the spelling and extension. |
| Layout does not change on a phone | Did you add the viewport meta tag? Is your media query at the end of the CSS? |
| Live Server option missing | Install the Live Server extension, then open the **folder** (File → Open Folder), not a single file. |

**Free reading:** [MDN HTML basics](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Creating_the_content) · [Flexbox Froggy (a game)](https://flexboxfroggy.com/) · [Grid Garden (a game)](https://cssgridgarden.com/) · [Bootstrap docs](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
