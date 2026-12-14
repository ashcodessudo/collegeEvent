
"use strict";

const events = [
    {
        id: 1,
        name: "Tech Fest",
        registrationDeadline: "2026-11-08T23:59:59"
    },
    {
        id: 2,
        name: "Cultural Fest",
        registrationDeadline: "2026-11-13T23:59:59"
    },
    {
        id: 3,
        name: "Web Development Workshop",
        registrationDeadline: "2026-11-18T23:59:59"
    },
    {
        id: 4,
        name: "Project Expo",
        registrationDeadline: "2026-11-23T23:59:59"
    }
];

const STORAGE_KEY = "collegeEventRegistrations";

const eventSelect = document.getElementById("event-select");
const form = document.getElementById("registration-form");
const message = document.getElementById("form-message");
const selectedEventMessage =
    document.getElementById("selected-event-message");

// Fill the event dropdown.
events.forEach(event => {
    const option = document.createElement("option");
    option.value = String(event.id);
    option.textContent = event.name;
    eventSelect.appendChild(option);
});

const params = new URLSearchParams(window.location.search);
const eventId = params.get("eventId");

function getSelectedEvent() {
    return events.find(
        event => String(event.id) === eventSelect.value
    );
}

function isRegistrationOpen(event) {
    return new Date() <= new Date(event.registrationDeadline);
}

function updateSelectedEventMessage() {
    const selectedEvent = getSelectedEvent();

    if (!selectedEvent) {
        selectedEventMessage.textContent = "";
        return;
    }

    const deadline = new Date(selectedEvent.registrationDeadline);

    const formattedDeadline = deadline.toLocaleString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit"
    });

    if (isRegistrationOpen(selectedEvent)) {
        selectedEventMessage.textContent =
            "You are registering for: " + selectedEvent.name +
            ". Registration closes on " + formattedDeadline + ".";
    } else {
        selectedEventMessage.textContent =
            "Registration is closed for " + selectedEvent.name +
            ". The deadline was " + formattedDeadline + ".";
    }
}

// Select the event chosen on the details page.
if (eventId && events.some(event => String(event.id) === eventId)) {
    eventSelect.value = eventId;
}

updateSelectedEventMessage();

eventSelect.addEventListener("change", function () {
    message.textContent = "";
    updateSelectedEventMessage();
});

// Handle form submission.
form.addEventListener("submit", function (event) {
    event.preventDefault();
    message.textContent = "";

    const name = document.getElementById("student-name").value.trim();
    const email = document.getElementById("student-email").value.trim();
    const studentId = document.getElementById("student-id").value.trim();

    const selectedEvent = getSelectedEvent();

    if (!name || !email || !studentId || !selectedEvent) {
        message.textContent =
            "Please complete all fields and select an event.";
        return;
    }

    // Check the registration deadline.
    if (!isRegistrationOpen(selectedEvent)) {
        message.textContent =
            "Sorry, registration is closed for " +
            selectedEvent.name + ".";
        updateSelectedEventMessage();
        return;
    }

    let registrations = [];

    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const parsed = saved ? JSON.parse(saved) : [];

        if (!Array.isArray(parsed)) {
            throw new Error("Invalid saved registration data");
        }

        registrations = parsed;
    } catch (error) {
        message.textContent =
            "Could not read saved registrations. Please check your browser data.";
        console.error(error);
        return;
    }

    // Prevent duplicate registration for the same event.
    const duplicate = registrations.some(registration =>
        String(registration.studentId ?? "").toLowerCase() ===
            studentId.toLowerCase() &&
        String(registration.eventId) === String(selectedEvent.id)
    );

    if (duplicate) {
        message.textContent =
            "This student is already registered for this event.";
        return;
    }

    const newRegistration = {
        name,
        email,
        studentId,
        eventId: selectedEvent.id,
        eventName: selectedEvent.name
    };

    // Save the registration.
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify([...registrations, newRegistration])
        );
    } catch (error) {
        message.textContent =
            "Registration could not be saved. Please try again.";
        console.error(error);
        return;
    }

    // Show success and redirect to Statistics.
    message.textContent =
        "Registration successful for " + selectedEvent.name +
        "! Redirecting to Statistics...";

    form.reset();

   setTimeout(function () {
    window.location.href = "confirmation.html";
}, 2000);

});
