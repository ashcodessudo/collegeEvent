
"use strict";

const logoutLink = document.getElementById("logout-link");

if (logoutLink) {
    logoutLink.addEventListener("click", function (event) {
        event.preventDefault();

        sessionStorage.removeItem("studentName");
        sessionStorage.removeItem("studentId");

        window.location.href = "login.html";
    });
}
