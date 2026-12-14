
"use strict";

const form = document.getElementById("volunteer-login-form");
const nameInput = document.getElementById("volunteer-name");
const codeInput = document.getElementById("volunteer-code");
const message = document.getElementById("volunteer-login-message");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const code = codeInput.value.trim();

    if (code !== "VOL2026") {
        message.textContent = "Incorrect access code. Use VOL2026.";
        return;
    }

    sessionStorage.setItem("volunteerName", name);
    sessionStorage.setItem("volunteerLoggedIn", "true");

    window.location.href = "statistics.html";
});
