```javascript
"use strict";

const STORAGE_KEY = "collegeEventRegistrations";
const confirmationMessage = document.getElementById("confirmation-message");
const confirmationDetails = document.getElementById("confirmation-details");

try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const registrations = saved ? JSON.parse(saved) : [];

    const latestRegistration = registrations[registrations.length - 1];

    if (!latestRegistration) {
        confirmationMessage.textContent =
            "No registration details were found. Please register for an event first.";
    } else {
        const events = [
            {
                id: 1,
                name: "Tech Fest",
                date: "10 November 2026",
                venue: "Main Auditorium"
            },
            {
                id: 2,
                name: "Cultural Fest",
                date: "15 November 2026",
                venue: "College Ground"
            },
            {
                id: 3,
                name: "Web Development Workshop",
                date: "20 November 2026",
                venue: "Computer Lab"
            },
            {
                id: 4,
                name: "Project Expo",
                date: "25 November 2026",
                venue: "Seminar Hall"
            }
        ];

        const selectedEvent = events.find(
            event => String(event.id) === String(latestRegistration.eventId)
        );

        confirmationMessage.textContent =
            "Congratulations! Your registration was successful.";

        const details = [
            ["Student Name", latestRegistration.name],
            ["Student ID", latestRegistration.studentId],
            ["Email Address", latestRegistration.email],
            ["Event Name", latestRegistration.eventName],
            ["Event Date", selectedEvent ? selectedEvent.date : "Not available"],
            ["Venue", selectedEvent ? selectedEvent.venue : "Not available"]
        ];

        details.forEach(([label, value]) => {
            const paragraph = document.createElement("p");
            const strong = document.createElement("strong");

            strong.textContent = label + ": ";
            paragraph.appendChild(strong);
            paragraph.appendChild(document.createTextNode(value || ""));

            confirmationDetails.appendChild(paragraph);
        });
    }
} catch (error) {
    confirmationMessage.textContent =
        "We could not load your registration details. Please contact a volunteer.";
    console.error("Could not load registration details:", error);
}
```