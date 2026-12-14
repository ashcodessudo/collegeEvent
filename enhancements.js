"use strict";

/* Adds banners and visual touches. Does not modify any existing code. */
(function () {
    const BANNERS = {
        1: { name: "Tech Fest", img: "images/tech-fest-banner.jpg", tag: "Coding competitions and technical activities." },
        2: { name: "Cultural Fest", img: "images/cultural-fest-banner.jpg", tag: "Music, dance and cultural performances." },
        3: { name: "Web Development Workshop", img: "images/web-development-workshop-banner.jpg", tag: "Learn HTML, CSS and JavaScript." },
        4: { name: "Project Expo", img: "images/project-expo-banner.jpg", tag: "Showcase innovative student projects." }
    };

    const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const header = document.querySelector("header");
    if (!header) return;

    function insertAfterHeader(el) {
        header.insertAdjacentElement("afterend", el);
    }

    /* ---------- Rotating hero slideshow ---------- */
    function buildSlideshow(title, subtitle, small) {
        const hero = document.createElement("div");
        hero.className = "hero-banner" + (small ? " hero-small" : "");
        hero.setAttribute("aria-label", "Featured college events");

        const ids = Object.keys(BANNERS);
        hero.innerHTML = ids.map((id, i) =>
            `<img class="hero-slide${i === 0 ? " active" : ""}" src="${BANNERS[id].img}" alt="${BANNERS[id].name} banner">`
        ).join("") +
        `<div class="hero-overlay">
            <h2>${title}</h2>
            <p>${subtitle}</p>
         </div>
         <div class="hero-dots">${ids.map((id, i) =>
            `<button type="button" class="hero-dot${i === 0 ? " active" : ""}" aria-label="Show ${BANNERS[id].name}"></button>`
         ).join("")}</div>`;

        const slides = hero.querySelectorAll(".hero-slide");
        const dots = hero.querySelectorAll(".hero-dot");
        let current = 0, timer;

        function show(n) {
            slides[current].classList.remove("active");
            dots[current].classList.remove("active");
            current = n % slides.length;
            slides[current].classList.add("active");
            dots[current].classList.add("active");
        }
        function start() { timer = setInterval(() => show(current + 1), 4000); }

        dots.forEach((dot, i) => dot.addEventListener("click", () => {
            clearInterval(timer);
            show(i);
            start();
        }));
        start();
        return hero;
    }

    function singleBanner(id) {
        const info = BANNERS[id];
        if (!info) return null;
        const box = document.createElement("div");
        box.className = "event-banner";
        box.innerHTML = `<img src="${info.img}" alt="${info.name} banner"><span>${info.name}</span>`;
        return box;
    }

    /* ---------- Page-specific enhancements ---------- */
    if (page === "login.html" || page === "index.html") {
        insertAfterHeader(buildSlideshow("Your Campus. Your Events.", "Log in to explore Tech Fest, Cultural Fest, workshops and more."));
    }

    else if (page === "volunteer-login.html") {
        insertAfterHeader(buildSlideshow("Volunteer Dashboard", "Help make every college event a success.", true));
    }

    else if (page === "events.html") {
        insertAfterHeader(buildSlideshow("Upcoming Events This November", "Pick an event below and register today.", true));
    }

    else if (page === "event-details.html") {
        const container = document.getElementById("event-details");
        const id = new URLSearchParams(location.search).get("id");
        const banner = singleBanner(id);
        if (container && banner) container.insertAdjacentElement("afterbegin", banner);
        // Re-add the banner if the page script re-renders the section afterwards.
        if (container && banner) {
            new MutationObserver(() => {
                if (!container.querySelector(".event-banner")) {
                    container.insertAdjacentElement("afterbegin", singleBanner(id));
                }
            }).observe(container, { childList: true });
        }
    }

    else if (page === "registration.html") {
        const select = document.getElementById("event-select");
        const section = document.querySelector("main section");
        if (select && section) {
            const holder = document.createElement("div");
            section.insertAdjacentElement("afterbegin", holder);

            function refresh() {
                const banner = select.value ? singleBanner(select.value) : null;
                holder.innerHTML = "";
                if (banner) holder.appendChild(banner);
            }
            select.addEventListener("change", refresh);
            window.addEventListener("load", refresh);
            refresh();
        }
    }

    else if (page === "confirmation.html") {
        try {
            const saved = JSON.parse(localStorage.getItem("collegeEventRegistrations") || "[]");
            const latest = saved[saved.length - 1];
            const banner = latest ? singleBanner(latest.eventId) : null;
            const section = document.querySelector("main section");
            if (banner && section) section.insertAdjacentElement("afterbegin", banner);

            if (latest && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                const colours = ["#5b42c7", "#d94c71", "#087f8c", "#287a50", "#f5b301"];
                for (let i = 0; i < 70; i++) {
                    const piece = document.createElement("span");
                    piece.className = "confetti-piece";
                    piece.style.left = Math.random() * 100 + "vw";
                    piece.style.background = colours[i % colours.length];
                    piece.style.animationDuration = 2.5 + Math.random() * 2.5 + "s";
                    piece.style.animationDelay = Math.random() * 1.2 + "s";
                    document.body.appendChild(piece);
                    setTimeout(() => piece.remove(), 7000);
                }
            }
        } catch (e) {
            console.error("Banner enhancement skipped:", e);
        }
    }

    else if (page === "statistics.html") {
        const strip = document.createElement("div");
        strip.className = "banner-strip";
        strip.innerHTML = Object.keys(BANNERS).map(id =>
            `<figure><img src="${BANNERS[id].img}" alt="${BANNERS[id].name}"><figcaption>${BANNERS[id].name}</figcaption></figure>`
        ).join("");
        insertAfterHeader(strip);
    }
})();
