
"use strict";

const events = [
    {
        id: 1,
        name: "Tech Fest",
        date: "10 November 2026",
        venue: "Main Auditorium",
        description: "Coding competitions and technical activities.",
        certificate: "Participation certificate for attendees.",
        theme: "tech",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Electronic circuits and technology"
    },
    {
        id: 2,
        name: "Cultural Fest",
        date: "15 November 2026",
        venue: "College Ground",
        description: "Music, dance and cultural performances.",
        certificate: "Participation certificate for attendees.",
        theme: "cultural",
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Colourful live event and stage lights"
    },
    {
        id: 3,
        name: "Web Development Workshop",
        date: "20 November 2026",
        venue: "Computer Lab",
        description: "Learn HTML, CSS and JavaScript.",
        certificate: "Workshop completion certificate for participants.",
        theme: "workshop",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Laptop and digital learning workspace"
    },
    {
        id: 4,
        name: "Project Expo",
        date: "25 November 2026",
        venue: "Seminar Hall",
        description: "Showcase innovative student projects.",
        certificate: "Participation certificate for exhibitors.",
        theme: "expo",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Student working on an innovative project"
    }
    {
     id: 2,
        name: "sports fest",
        date: "3 November 2026",
        venue: "College Ground",
        description: "Music, dance and cultur.",
        certificate: "Participation certificate for attendees.",
        theme: "cultural",
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Colourful live event and stage lights"
    },
];

const eventList = document.getElementById("event-list");

if (eventList) {
    eventList.innerHTML = events.map(event => `
        <article class="event-card event-${event.theme}">
            <img
                class="event-image"
                src="${event.image}"
                alt="${event.imageAlt}"
                loading="lazy"
            >

            <div class="event-card-content">
                <span class="event-label">${event.name}</span>
                <h3>${event.name}</h3>
                <p>${event.description}</p>

                <a class="event-details-link"
                   href="event-details.html?id=${event.id}">
                    View Details →
                </a>
            </div>
        </article>
    `).join("");
} else {
    console.error(
        "Event list not found. Check that events.html contains an element with id='event-list'."
    );
}
