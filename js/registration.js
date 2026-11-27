

function getRegistrations() {

    return JSON.parse(
        localStorage.getItem("eventHubRegistrations") || "[]"
    );

}


function saveRegistrations(records) {

    localStorage.setItem(
        "eventHubRegistrations",
        JSON.stringify(records)
    );

}


function clearErrors() {

    document.querySelectorAll(".error")
        .forEach(item => item.textContent = "");

}

function showError(id, message) {

    document.getElementById(id).textContent = message;

}


function submitRegistration(event) {

    event.preventDefault();

    clearErrors();

   
    const name =
        document.getElementById("fullName").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const mobile =
        document.getElementById("mobile").value.trim();

    const gender =
        document.querySelector('input[name="gender"]:checked');

    const department =
        document.getElementById("department").value;

    const year =
        document.getElementById("year").value;

    const selectedEvent =
        document.getElementById("selectedEvent").value;

    const interests =
        Array.from(
            document.querySelectorAll(
                'input[name="interest"]:checked'
            )
        ).map(input => input.value);

    const comments =
        document.getElementById("comments").value.trim();

    let valid = true;

    // Validate name
    if (name.length < 3) {

        showError(
            "nameError",
            "Name must contain at least 3 characters."
        );

        valid = false;
    }

   
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        showError(
            "emailError",
            "Enter a valid email address."
        );

        valid = false;
    }

  
    if (!/^\d{10}$/.test(mobile)) {

        showError(
            "mobileError",
            "Mobile number must contain exactly 10 digits."
        );

        valid = false;
    }

    
    if (!gender) {

        showError(
            "genderError",
            "Please select your gender."
        );

        valid = false;
    }

    if (!department) {

        showError(
            "departmentError",
            "Please select your department."
        );

        valid = false;
    }

  
    if (!year) {

        showError(
            "yearError",
            "Please select your year of study."
        );

        valid = false;
    }

    if (!selectedEvent) {

        showError(
            "eventError",
            "Please select an event."
        );

        valid = false;
    }

    if (interests.length === 0) {

        showError(
            "interestError",
            "Select at least one area of interest."
        );

        valid = false;
    }

    
    if (!valid) {

        document.getElementById("formMessage")
            .textContent =
            "Please correct the highlighted fields.";

        return;
    }

    const chosenEvent = events.find(
        item => item.id === Number(selectedEvent)
    );

    const records = getRegistrations();

    const registration = {

        id: "EH" + Date.now().toString().slice(-8),

        name: name,
        email: email,
        mobile: mobile,
        gender: gender.value,
        department: department,
        year: year,

        eventId: chosenEvent.id,
        eventName: chosenEvent.name,

        registrationDate:
            new Date().toLocaleDateString("en-IN"),

        status: "Active",

        interests: interests,
        comments: comments

    };

    records.push(registration);

    saveRegistrations(records);

    const successCard =
        document.getElementById("successCard");

    successCard.innerHTML = `
        <h3>Registration Successful!</h3>

        <p>
            Registration ID:
            <strong>${registration.id}</strong>
        </p>

        <p>Name: ${escapeHTML(name)}</p>

        <p>Email: ${escapeHTML(email)}</p>

        <p>Event: ${escapeHTML(chosenEvent.name)}</p>

        <p>Date: ${registration.registrationDate}</p>

        <p>
            Visit My Registrations to view your details.
        </p>

        <a href="registrations.html">
            My Registrations
        </a>
    `;

    successCard.classList.remove("hidden");

    document.getElementById("registrationForm").reset();

    document.getElementById("formMessage")
        .textContent = "";

    successCard.scrollIntoView({ behavior: "smooth" });

    if (typeof updateDashboard === "function") {
        updateDashboard();
    }

}
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    }[char]));

}

function renderRegistrations() {

    const table =
        document.getElementById("registrationTable");

    if (!table) return;

    const records = getRegistrations();

    table.innerHTML = "";

    document.getElementById("emptyRegistrations")
        .classList.toggle("hidden", records.length !== 0);

    records.forEach(record => {

        const row = document.createElement("tr");

        const statusClass =
            record.status === "Cancelled"
                ? "status cancelled"
                : "status";

        row.innerHTML = `
            <td>${escapeHTML(record.id)}</td>

            <td>${escapeHTML(record.name)}</td>

            <td>${escapeHTML(record.email)}</td>

            <td>${escapeHTML(record.eventName)}</td>

            <td>${escapeHTML(record.registrationDate)}</td>

            <td>
                <span class="${statusClass}">
                    ${escapeHTML(record.status)}
                </span>
            </td>

            <td>
                ${record.status === "Active"
                    ? `<button class="small-action"
                        onclick="cancelRegistration('${record.id}')">
                        Cancel
                       </button>`
                    : "—"
                }
            </td>
        `;

        table.appendChild(row);

    });

}

function cancelRegistration(id) {

    const confirmed = confirm(
        "Are you sure you want to cancel this registration?"
    );

    if (!confirmed) return;

    const records = getRegistrations();

    const record = records.find(item => item.id === id);

    if (record && record.status === "Active") {

        record.status = "Cancelled";

        saveRegistrations(records);

        renderRegistrations();

        if (typeof updateDashboard === "function") {
            updateDashboard();
        }

        document.getElementById("tableMessage")
            .textContent =
            "Registration " + id + " has been cancelled.";

    }

}

document.addEventListener(
    "DOMContentLoaded",
    renderRegistrations
);
