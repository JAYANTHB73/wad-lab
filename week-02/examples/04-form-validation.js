// Example 04: client-side validation
// Remember: this only helps the user. A real server must check again (Week 5).

const form = document.getElementById("order-form");
const studentInput = document.getElementById("student");
const emailInput = document.getElementById("email");
const message = document.getElementById("message");

function showError(text, field) {
    message.textContent = text;
    message.className = "message error";
    field.focus();   // put the cursor in the field that needs fixing
}

form.addEventListener("submit", function (event) {
    // Without this line the browser would reload the page and we would lose the message
    event.preventDefault();

    // trim() removes spaces, so "   " counts as empty
    if (studentInput.value.trim().length < 2) {
        showError("Enter your name (at least 2 letters).", studentInput);
        return;
    }

    // The browser already knows if an email-type input looks valid
    if (!emailInput.validity.valid) {
        showError("Enter a valid email address, for example ravi@college.edu", emailInput);
        return;
    }

    message.textContent = "All details are correct. (Nothing was sent.)";
    message.className = "message success";
});
