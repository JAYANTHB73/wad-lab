// Example 07: create elements, add them to the page, remove them

const form = document.getElementById("add-form");
const foodInput = document.getElementById("food");
const list = document.getElementById("food-list");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = foodInput.value.trim();
    if (name === "") {
        return;   // ignore empty input
    }

    // 1. Create a new <li> and set its text.
    //    textContent shows text exactly as typed: "<b>hi</b>" is NOT turned into bold HTML. That keeps the page safe.
    const item = document.createElement("li");
    item.textContent = name + " ";

    // 2. Create a Remove button for this item
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "secondary";
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", function () {
        item.remove();   // take this <li> off the page
    });

    // 3. Put the button inside the <li>, and the <li> inside the list
    item.appendChild(removeButton);
    list.appendChild(item);

    form.reset();
    foodInput.focus();
});
