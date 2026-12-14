
"use strict";

const events = [
    {
        id: 1,
        name: "Tech Fest",
        date: "10 November 2026",
        registrationDeadline: "8 November 2026",
        venue: "Main Auditorium",
        description: "Coding competitions and technical activities.",
        certificate: "Participation certificate for attendees."
    },
    {
        id: 2,
        name: "Cultural Fest",
        date: "15 November 2026",
        registrationDeadline: "13 November 2026",
        venue: "College Ground",
        description: "Music, dance and cultural performances.",
        certificate: "Participation certificate for attendees."
    },
    {
        id: 3,
        name: "Web Development Workshop",
        date: "20 November 2026",
        registrationDeadline: "18 November 2026",
        venue: "Computer Lab",
        description: "Learn HTML, CSS and JavaScript.",
        certificate: "Workshop completion certificate for participants."
    },
    {
        id: 4,
        name: "Project Expo",
        date: "25 November 2026",
        registrationDeadline: "23 November 2026",
        venue: "Seminar Hall",
        description: "Showcase innovative student projects.",
        certificate: "Participation certificate for exhibitors."
    }
];

const params = new URLSearchParams(window.location.search);
const eventId = Number(params.get("id"));

const selectedEvent = events.find(event => event.id === eventId);
const detailsContainer = document.getElementById("event-details");

if (selectedEvent && detailsContainer) {
    detailsContainer.innerHTML = `
        <h2>${selectedEvent.name}</h2>

        <p>
            <strong>Event Date:</strong>
            ${selectedEvent.date}
        </p>

        <p>
            <strong>Venue:</strong>
            ${selectedEvent.venue}
        </p>

        <p>
            <strong>Description:</strong>
            ${selectedEvent.description}
        </p>

        <p>
            <strong>Certificate:</strong>
            ${selectedEvent.certificate}
        </p>

        <p>
            <strong>Last Date for Registration:</strong>
            ${selectedEvent.registrationDeadline}
        </p>

        <button id="register-button">
            Register for This Event
        </button>

        <p>
            <a href="events.html">Back to Events</a>
        </p>
    `;

    document.getElementById("register-button").addEventListener(
        "click",
        function () {
            window.location.href =
                "registration.html?eventId=" + selectedEvent.id;
        }
    );

} else if (detailsContainer) {
    detailsContainer.innerHTML = `
        <h2>Event Not Found</h2>
        <p>Please return to the events page and select an event.</p>
        <a href="events.html">Back to Events</a>
    `;
}
