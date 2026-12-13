// Contact page: a live character counter and simple form validation.

const feedbackForm = document.getElementById("feedback-form");
const emailInput = document.getElementById("email");
const topicSelect = document.getElementById("topic");
const feedbackBox = document.getElementById("feedback");
const charCount = document.getElementById("char-count");
const feedbackMessage = document.getElementById("feedback-message");

// "input" runs on every key press
feedbackBox.addEventListener("input", function () {
    charCount.textContent = feedbackBox.value.length + " / 200 characters";
});

feedbackForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let error = "";
    if (!emailInput.validity.valid) error = "Enter a valid email address.";
    else if (topicSelect.value === "") error = "Choose a topic.";
    else if (feedbackBox.value.trim().length < 10) error = "Write at least 10 characters of feedback.";

    if (error !== "") {
        feedbackMessage.textContent = error;
        feedbackMessage.classList.add("error");
    } else {
        feedbackMessage.textContent = "Thank you! (Demo only: nothing was sent.)";
        feedbackMessage.classList.remove("error");
        feedbackForm.reset();
        charCount.textContent = "0 / 200 characters";
    }
});
