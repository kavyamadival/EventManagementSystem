const API = "http://localhost:5000";

/* NAV */
function showPage(id) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function goHome() {
    showPage('home');
}

function showAbout() {
    alert("About Us Page");
}

/* DROPDOWN */
function toggleMenu(event) {
    event.stopPropagation();
    document.getElementById("dropdownMenu").classList.toggle("show");
}

document.addEventListener("click", function () {
    let menu = document.getElementById("dropdownMenu");
    if (menu) menu.classList.remove("show");
});

/* REGISTER */
function register() {
    fetch(API + "/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: document.getElementById("reg_username").value,
            password: document.getElementById("reg_password").value
        })
    })
    .then(r => r.json())
    .then(data => {
        if (data.success) {
            alert("Registered Successfully!");
            showPage('login');
        } else {
            alert("Registration failed");
        }
    });
}

/* LOGIN */
function login() {
    fetch(API + "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: document.getElementById("username").value,
            password: document.getElementById("password").value
        })
    })
    .then(r => r.json())
    .then(data => {
        if (data.success) {
            localStorage.setItem("user_id", data.user.id);
            alert("Login successful");
            showPage('eventPage');
        } else {
            alert("Invalid Login");
        }
    });
}

/* ADMIN LOGIN */
function adminLogin() {
    let user = document.getElementById("admin_user").value;
    let pass = document.getElementById("admin_pass").value;

    if (user === "admin" && pass === "1234") {
        showPage('adminDash');
    } else {
        alert("Invalid Admin");
    }
}

/* SAVE EVENT → NOW GO TO POST PAGE */
function saveEvent() {
    fetch(API + "/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            event_name: document.getElementById("event_name").value,
            event_date: document.getElementById("event_date").value,
            user_id: localStorage.getItem("user_id")
        })
    })
    .then(() => {
        alert("Event Saved Successfully!");
        showPage('postEventPage');   // ✅ UPDATED
    });
}

/* LOGOUT */
function logout() {
    localStorage.clear();
    alert("Logged out successfully");
    showPage('home');
}

/* LOAD EVENTS */
async function loadEvents() {
    try {
        const events = await fetch(API + "/allEvents").then(r => r.json());
        const users = await fetch(API + "/users").then(r => r.json()).catch(() => []);
        const food = await fetch(API + "/food").then(r => r.json()).catch(() => []);

        let html = "";

        events.forEach(e => {

            let user = users.find(u => String(u.id) === String(e.user_id)) || {};
            let f = food.find(f => f.event_id == e.id) || {};

            let eventMgr = localStorage.getItem("event_" + e.id) || "Not Assigned";
            let foodMgr = localStorage.getItem("food_" + e.id) || "Not Assigned";
            let status = localStorage.getItem("status_" + e.id) || "Not Assigned";
            let message = localStorage.getItem("message_" + e.id) || "-";

            let displayName =
                e.name ||
                user.username ||
                user.name ||
                (e.email ? e.email.split("@")[0] : null) ||
                "Guest User";

            html += `
                <div style="border:1px solid #ccc; padding:15px; margin:10px; border-radius:10px;">
                    <h2>🎉 ${e.event_name || "-"}</h2>

                    <p>Name: ${displayName}</p>
                    <p>Email: ${e.email || user.email || "-"}</p>
                    <p>Phone: ${e.phone || user.phone || "-"}</p>
                    <p>Date: ${e.event_date || "-"}</p>

                    <p><b>Event Manager:</b> ${eventMgr}</p>
                    <p><b>Food Manager:</b> ${foodMgr}</p>
                    <p><b>Status:</b> ${status}</p>
                    <p><b>Message:</b> ${message}</p>

                    <button onclick="openAssign(${e.id},'event')">Assign Event Manager</button>
                    <button onclick="openAssign(${e.id},'food')">Assign Food Manager</button>
                </div>
            `;
        });

        eventList.innerHTML = html;
        showPage('adminEvents');

    } catch (err) {
        console.log(err);
        eventList.innerHTML = "Failed to load data";
    }
}

/* ASSIGN SYSTEM */
let currentEventId = 0;
let assignType = "";

function openAssign(id, type) {
    currentEventId = id;
    assignType = type;
    showPage('assignPage');
}

function assignManager() {
    let manager = managerList.value;

    localStorage.setItem(assignType + "_" + currentEventId, manager);
    localStorage.setItem("status_" + currentEventId, "Assigned");
    localStorage.setItem("message_" + currentEventId, assignType + " Manager assigned to " + manager);

    alert("Assigned Successfully!");

    loadEvents();
    showPage('adminEvents');
}