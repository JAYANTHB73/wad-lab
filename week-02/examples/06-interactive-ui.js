// Example 06: dialog and transition. (The collapsible section needs no JavaScript.)

// Modal dialog: showModal() opens it and blocks the rest of the page until it is closed
const rulesDialog = document.getElementById("rules");
document.getElementById("open-rules").addEventListener("click", function () {
    rulesDialog.showModal();
});

// Transition: toggling the class "show" changes opacity; the CSS "transition" animates it
const tip = document.getElementById("tip");
const tipButton = document.getElementById("show-tip");
tipButton.addEventListener("click", function () {
    const isShown = tip.classList.toggle("show");   // toggle adds or removes, and tells us which
    tipButton.textContent = isShown ? "Hide today's tip" : "Show today's tip";
});
