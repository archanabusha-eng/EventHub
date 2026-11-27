
// 1. Create an array of event objects
const events = [
    {
        id: 1,
        name: "Web Development Bootcamp",
        category: "Technical Workshop",
        date: "2026-12-05",
        venue: "Computer Lab 1",
        fee: 150,
        description: "Learn HTML, CSS and JavaScript.",
        image: "images/workshop.jpg",
        symbol: "</>",
        tone: ""
    },
    {
        id: 2,
        name: "Future of Artificial Intelligence",
        category: "Seminar",
        date: "2026-12-08",
        venue: "Main Auditorium",
        fee: 0,
        description: "Explore Artificial Intelligence.",
        image: "images/seminar.webp",
        symbol: "AI",
        tone: "blue"
    },
    {
        id: 3,
        name: "CodeSprint Challenge",
        category: "Coding Competition",
        date: "2026-12-12",
        venue: "Innovation Centre",
        fee: 100,
        description: "Solve programming challenges.",
        image: "images/competition.jpg.jpg",
        symbol: "{ }",
        tone: "orange"
    },
    {
        id: 4,
        name: "Campus Cultural Fest",
        category: "Cultural Event",
        date: "2026-12-18",
        venue: "Open Air Stage",
        fee: 50,
        description: "Celebrate music, dance and art.",
        image: "images/seminar.webp",
        symbol: "♪",
        tone: ""
    },
    {
        id: 5,
        name: "Career Launch Workshop",
        category: "Career Development",
        date: "2026-12-21",
        venue: "Seminar Hall",
        fee: 0,
        description: "Prepare for interviews and placements.",
        image: "images/workshop.jpg",
        symbol: "GO",
        tone: "blue"
    },
    {
        id: 6,
        name: "Cyber Security Essentials",
        category: "Technical Workshop",
        date: "2027-01-06",
        venue: "Computer Lab 2",
        fee: 200,
        description: "Learn about cyber security.",
        image: "images/competition.jpg.jpg",
        symbol: "🔒",
        tone: "orange"
    }
];

// 2. Format event date
function formatDate(date) {
    return new Date(date + "T00:00:00")
        .toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
}

// 3. Create event cards
function createEventCard(event) {

    return `
        <article class="event-card">

            <div class="event-visual ${event.tone}">
                <img src="${event.image}" alt="${event.name}" loading="lazy">
                <span class="tag">${event.category}</span>
            </div>

            <div class="event-card-body">

                <h3>${event.name}</h3>

                <p>${event.description}</p>

                <div class="event-meta">
                    <span>📅 ${formatDate(event.date)}</span>
                    <span>📍 ${event.venue}</span>
                    <span>Fee: ${event.fee === 0 ? "Free" : "₹" + event.fee}</span>
                </div>

                <div class="card-actions">

                    <button class="outline-btn"
                        onclick="viewDetails(${event.id})">
                        View Details
                    </button>

                    <button class="btn"
                        onclick="goToRegister(${event.id})">
                        Register Now
                    </button>

                </div>

            </div>
        </article>
    `;
}

// 4. Display events on home page
function renderHomeEvents() {

    const container =
        document.getElementById("homeEventList");

    if (container) {
        container.innerHTML =
            events.slice(0, 3).map(createEventCard).join("");
    }
}

function renderEvents(list = events) {

    const container =
        document.getElementById("eventList");

    if (!container) return;

    container.innerHTML =
        list.map(createEventCard).join("");

    const message =
        document.getElementById("resultMessage");

    message.textContent = list.length
        ? `${list.length} event(s) found.`
        : "No matching events are available.";
}

function filterEvents() {

    const keyword =
        document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const category =
        document.getElementById("categoryFilter").value;

    const filteredEvents = events.filter(event => {

        return event.name.toLowerCase().includes(keyword) &&
            (category === "All" ||
             event.category === category);

    });

    renderEvents(filteredEvents);
}


function viewDetails(id) {

    const event = events.find(item => item.id === id);

    if (!event) return;

    document.getElementById("detailTitle").textContent =
        event.name;

    document.getElementById("detailCategory").textContent =
        event.category;

    document.getElementById("detailDescription").textContent =
        event.description;

    document.getElementById("detailDate").textContent =
        "Date: " + formatDate(event.date);

    document.getElementById("detailVenue").textContent =
        "Venue: " + event.venue;

    document.getElementById("detailFee").textContent =
        "Fee: " + (event.fee === 0 ? "Free" : "₹" + event.fee);

    document.getElementById("detailRegisterButton").onclick =
        () => goToRegister(id);

    const panel =
        document.getElementById("eventDetails");

    panel.classList.remove("hidden");

    panel.scrollIntoView({ behavior: "smooth" });
}

function closeDetails() {

    document.getElementById("eventDetails")
        .classList.add("hidden");
}


function goToRegister(id) {

    const select =
        document.getElementById("selectedEvent");

    if (select) {

        select.value = String(id);

        document.getElementById("register")
            .scrollIntoView({ behavior: "smooth" });

    } else {

        window.location.href = "events.html#register";

    }
}


function populateEventSelect() {

    const select =
        document.getElementById("selectedEvent");

    if (!select) return;

    select.innerHTML =
        '<option value="">Select an event</option>' +

        events.map(event => `
            <option value="${event.id}">
                ${event.name}
            </option>
        `).join("");
}


document.addEventListener("DOMContentLoaded", () => {

    renderHomeEvents();

    renderEvents();

    populateEventSelect();

});
