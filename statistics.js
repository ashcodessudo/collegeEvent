
"use strict";

const events = [
    { id: 1, name: "Tech Fest" },
    { id: 2, name: "Cultural Fest" },
    { id: 3, name: "Web Development Workshop" },
    { id: 4, name: "Project Expo" }
];

const STORAGE_KEY = "collegeEventRegistrations";

let registrations = [];

function loadRegistrations() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const parsed = saved ? JSON.parse(saved) : [];

        registrations = Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error("Unable to load registrations:", error);
        registrations = [];
    }
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function updateStatistics() {
    document.getElementById("total-events").textContent =
        events.length;

    document.getElementById("total-registrations").textContent =
        registrations.length;

    // reduce(): count registrations for each event.
    const eventStatistics = registrations.reduce(
        (statistics, registration) => {
            statistics[registration.eventName] =
                (statistics[registration.eventName] || 0) + 1;

            return statistics;
        },
        {}
    );

    // map(): display the count for every event.
    document.getElementById("event-statistics").innerHTML =
        events.map(event => `
            <div class="event-card">
                <h3>${escapeHTML(event.name)}</h3>
                <p>Registrations:
                    ${eventStatistics[event.name] || 0}
                </p>
            </div>
        `).join("");

    displayRegistrations();
}

function displayRegistrations() {
    const searchText = document.getElementById(
        "registration-search"
    ).value.trim().toLowerCase();

    // filter(): show matching students or events.
    const filteredRegistrations = registrations.filter(registration =>
        String(registration.name ?? "").toLowerCase().includes(searchText) ||
        String(registration.eventName ?? "").toLowerCase().includes(searchText)
    );

    const container = document.getElementById("registration-list");

    container.innerHTML = filteredRegistrations.length
        ? filteredRegistrations.map(registration => `
            <div class="registration-item">
                <p><strong>Student:</strong>
                    ${escapeHTML(registration.name)}</p>
                <p><strong>Email:</strong>
                    ${escapeHTML(registration.email)}</p>
                <p><strong>Student ID:</strong>
                    ${escapeHTML(registration.studentId)}</p>
                <p><strong>Event:</strong>
                    ${escapeHTML(registration.eventName)}</p>
            </div>
        `).join("")
        : "<p>No matching registrations found.</p>";
}

loadRegistrations();
updateStatistics();

document.getElementById("registration-search").addEventListener(
    "input",
    displayRegistrations
);
