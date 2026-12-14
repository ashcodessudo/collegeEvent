
"use strict";

// 1. College event data
const events = [
    {
        id: 1,
        name: "Tech Fest",
        date: "10 November 2026",
        venue: "Main Auditorium",
        description: "Coding competitions and technical activities."
    },
    {
        id: 2,
        name: "Cultural Fest",
        date: "15 November 2026",
        venue: "College Ground",
        description: "Music, dance and cultural performances."
    },
    {
        id: 3,
        name: "Web Development Workshop",
        date: "20 November 2026",
        venue: "Computer Lab",
        description: "Learn HTML, CSS and JavaScript."
    },
    {
        id: 4,
        name: "Project Expo",
        date: "25 November 2026",
        venue: "Seminar Hall",
        description: "Showcase innovative student projects."
    }
];

// 2. Registration storage
const STORAGE_KEY = "collegeEventRegistrations";
let registrations = [];

// 3. Safely display text entered by students
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// 4. Load previously saved registrations
function loadRegistrations() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) {
            registrations = [];
            return;
        }

        const parsed = JSON.parse(saved);

        if (!Array.isArray(parsed)) {
            throw new Error("Saved registration data is not an array.");
        }

        registrations = parsed.filter(registration =>
            registration &&
            typeof registration.name === "string" &&
            typeof registration.email === "string" &&
            typeof registration.studentId === "string" &&
            (typeof registration.eventId === "number" ||
             typeof registration.eventId === "string")
        );

    } catch (error) {
        console.error("Could not load registrations:", error);
        alert(
            "Saved registrations could not be loaded. " +
            "Please check the browser console."
        );
        registrations = [];
    }
}

// 5. Save registrations to localStorage
function saveRegistrations() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(registrations)
        );
        return true;

    } catch (error) {
        console.error("Could not save registrations:", error);
        return false;
    }
}

// 6. Display the event cards
function displayEvents() {
    const eventList = document.getElementById("event-list");

    if (!eventList) {
        console.error('Element with id "event-list" was not found.');
        return;
    }

    eventList.innerHTML = events.map(event => `
        <div class="event-card">
            <h3>${escapeHTML(event.name)}</h3>
            <p>${escapeHTML(event.description)}</p>
            <p><strong>Date:</strong> ${escapeHTML(event.date)}</p>
            <p><strong>Venue:</strong> ${escapeHTML(event.venue)}</p>
        </div>
    `).join("");
}

// 7. Populate the event dropdown
function populateEventDropdown() {
    const dropdown =
        document.getElementById("event-select") ||
        document.getElementById("event");

    if (!dropdown) {
        console.error("Event dropdown was not found.");
        return;
    }

    dropdown.innerHTML =
        '<option value="">Select an event</option>';

    events.forEach(event => {
        const option = document.createElement("option");
        option.value = String(event.id);
        option.textContent = event.name;
        dropdown.appendChild(option);
    });
}

// 8. Find the dashboard display area
function getRegistrationContainer() {
    const table = document.getElementById("registration-table");

    if (table) {
        if (table.tagName === "TABLE") {
            let tbody = table.querySelector("tbody");

            if (!tbody) {
                tbody = document.createElement("tbody");
                table.appendChild(tbody);
            }

            return tbody;
        }

        return table;
    }

    return (
        document.getElementById("registration-list") ||
        document.getElementById("registration-entries")
    );
}

// 9. Update the registration dashboard
function updateDashboard() {
    const paragraphs = document.querySelectorAll("main p, body p");

    paragraphs.forEach(paragraph => {
        const text = paragraph.textContent.trim();

        if (text.startsWith("Total Events:")) {
            paragraph.textContent = `Total Events: ${events.length}`;
        }

        if (text.startsWith("Total Registrations:")) {
            paragraph.textContent =
                `Total Registrations: ${registrations.length}`;
        }
    });

    const container = getRegistrationContainer();
    
    const searchInput = document.getElementById("registration-search");

    const searchText = searchInput
    ? searchInput.value.trim().toLowerCase()
    : "";

    const filteredRegistrations = registrations.filter(registration =>
    registration.name.toLowerCase().includes(searchText) ||
    registration.eventName.toLowerCase().includes(searchText)
);

const eventStatistics = registrations.reduce((statistics, registration) => {
    statistics[registration.eventName] =
        (statistics[registration.eventName] || 0) + 1;

    return statistics;
}, {});

const statisticsContainer = document.getElementById("event-statistics");

if (statisticsContainer) {
    statisticsContainer.innerHTML = events.map(event => `
        <div class="registration-item">
            <strong>${escapeHTML(event.name)}:</strong>
            ${eventStatistics[event.name] || 0} registrations
        </div>
    `).join("");
}




    if (!container) {
        console.error(
            "Registration display was not found. " +
            "Check registration-table or registration-list in index.html."
        );
        return;
    }

    if (container.tagName === "TBODY") {
        container.innerHTML = filteredRegistrations.map(registration => `
            <tr>
                <td>${escapeHTML(registration.name)}</td>
                <td>${escapeHTML(registration.email)}</td>
                <td>${escapeHTML(registration.studentId)}</td>
                <td>${escapeHTML(registration.eventName)}</td>
            </tr>
        `).join("");

        // Create table headings if the table has none.
        const table = container.closest("table");

        if (table && !table.querySelector("thead")) {
            const thead = document.createElement("thead");
            thead.innerHTML = `
                <tr>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Student ID</th>
                    <th>Event</th>
                </tr>
            `;
            table.insertBefore(thead, container);
        }

    } else {
        container.innerHTML = filteredRegistrations.length
            ? filteredRegistrations.map(registration => `
                <div class="registration-item">
                    <p><strong>Full Name:</strong>
                        ${escapeHTML(registration.name)}</p>
                    <p><strong>Email:</strong>
                        ${escapeHTML(registration.email)}</p>
                    <p><strong>Student ID:</strong>
                        ${escapeHTML(registration.studentId)}</p>
                    <p><strong>Event:</strong>
                        ${escapeHTML(registration.eventName)}</p>
                </div>
            `).join("")
            : "<p>No registrations yet.</p>";
    }
}

// 10. Set up the registration form
function setupRegistrationForm() {
    const form =
        document.getElementById("registration-form") ||
        document.querySelector("form");

    if (!form) {
        console.error("Registration form was not found.");
        return;
    }

    // Prevent attaching the submit handler more than once.
    if (form.dataset.registrationHandlerAttached === "true") {
        return;
    }

    form.dataset.registrationHandlerAttached = "true";

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const nameInput =
            document.getElementById("student-name") ||
            document.getElementById("studentname") ||
            form.querySelector('[name="name"]') ||
            form.querySelector('input[type="text"]');

        const emailInput =
            document.getElementById("student-email") ||
            document.getElementById("studentemail") ||
            form.querySelector('input[type="email"]');

        const studentIdInput =
            document.getElementById("student-id") ||
            document.getElementById("studentId") ||
            form.querySelector('[name="studentId"]');

        const dropdown =
            document.getElementById("event-select") ||
            document.getElementById("event") ||
            form.querySelector("select");

        if (!nameInput || !emailInput ||
            !studentIdInput || !dropdown) {
            alert(
                "A registration form field could not be found. " +
                "Please check the IDs in index.html."
            );
            return;
        }

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const studentId = studentIdInput.value.trim();
        const selectedEvent = events.find(
            item => String(item.id) === dropdown.value
        );

        // Validate required details.
        if (!name || !email || !studentId || !selectedEvent) {
            alert("Please fill in all fields and choose an event.");
            return;
        }

        // Validate email format.
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        // Prevent duplicate registration for the same event.
        const duplicate = registrations.some(registration =>
            registration.studentId.toLowerCase() ===
                studentId.toLowerCase() &&
            String(registration.eventId) ===
                String(selectedEvent.id)
        );

        if (duplicate) {
            alert("This student is already registered for this event.");
            return;
        }

        const newRegistration = {
            name: name,
            email: email,
            studentId: studentId,
            eventId: selectedEvent.id,
            eventName: selectedEvent.name
        };

        // Add the registration.
        registrations = [...registrations, newRegistration];

        // Save BEFORE updating the dashboard or resetting the form.
        if (!saveRegistrations()) {
            // Undo the addition if saving failed.
            registrations.pop();

            alert(
                "Unable to save registration in this browser. " +
                "Your registration was not added."
            );
            return;
        }

        // Update the page only after saving succeeds.
        updateDashboard();

        alert(`Registration successful for ${selectedEvent.name}!`);

        form.reset();
    });
}

// 11. Initialize the website after the HTML has loaded
document.addEventListener("DOMContentLoaded", function () {
    loadRegistrations();
    displayEvents();
    populateEventDropdown();
    updateDashboard();
    setupRegistrationForm();

    console.log("College Event Registration initialized.");
    console.log("Total events:", events.length);
    console.log("Saved registrations:", registrations.length);
const searchInput = document.getElementById("registration-search");

if (searchInput) {
    searchInput.addEventListener("input", updateDashboard);
}
});
