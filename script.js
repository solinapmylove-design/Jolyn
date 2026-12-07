
// DEFAULT ADMIN ACCOUNT
const ADMIN_USER = "admin";
const ADMIN_PASS = "12345";

// LOGIN
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === ADMIN_USER && pass === ADMIN_PASS) {

        sessionStorage.setItem("loggedIn", "true");

        document.getElementById("loginPage")
        .classList.add("hidden");

        document.getElementById("dashboard")
        .classList.remove("hidden");

        document.getElementById("loginMessage")
        .innerText = "";

        showDate();
        displayRecords();

    } else {
        document.getElementById("loginMessage")
        .innerText = "Incorrect username or password!";
    }
}

// LOGOUT
function logout() {
    sessionStorage.removeItem("loggedIn");

    document.getElementById("dashboard")
    .classList.add("hidden");

    document.getElementById("loginPage")
    .classList.remove("hidden");

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}

// CHECK LOGIN SESSION
function checkLogin() {
    if (sessionStorage.getItem("loggedIn") === "true") {

        document.getElementById("loginPage")
        .classList.add("hidden");

        document.getElementById("dashboard")
        .classList.remove("hidden");

        showDate();
        displayRecords();
    }
}

// CURRENT DATE
function showDate() {
    let today = new Date();

    document.getElementById("currentDate")
    .innerText = "Date: " + today.toLocaleDateString();
}

// GET ATTENDANCE DATA
function getRecords() {
    return JSON.parse(
        localStorage.getItem("attendanceRecords") || "[]"
    );
}

// SAVE ATTENDANCE DATA
function saveRecords(records) {
    localStorage.setItem(
        "attendanceRecords",
        JSON.stringify(records)
    );
}

// TIME IN
function timeIn() {
    let name = document.getElementById("residentName")
    .value.trim();

    if (name === "") {
        alert("Please enter resident or official name!");
        return;
    }

    let records = getRecords();
    let now = new Date();
    let date = now.toLocaleDateString();

    let existing = records.find(record =>
        record.name.toLowerCase() === name.toLowerCase() &&
        record.date === date &&
        record.timeOut === ""
    );

    if (existing) {
        alert("This person already has an active attendance!");
        return;
    }

    records.push({
        name: name,
        date: date,
        timeIn: now.toLocaleTimeString(),
        timeOut: ""
    });

    saveRecords(records);

    document.getElementById("residentName").value = "";

    displayRecords();

    alert("Time In Successfully Recorded!");
}

// TIME OUT
function timeOut() {
    let name = document.getElementById("residentName")
    .value.trim();

    if (name === "") {
        alert("Please enter resident or official name!");
        return;
    }

    let records = getRecords();
    let now = new Date();
    let date = now.toLocaleDateString();

    let record = [...records].reverse().find(record =>
        record.name.toLowerCase() === name.toLowerCase() &&
        record.date === date &&
        record.timeOut === ""
    );

    if (!record) {
        alert("No active Time In record found!");
        return;
    }

    record.timeOut = now.toLocaleTimeString();

    saveRecords(records);

    document.getElementById("residentName").value = "";

    displayRecords();

    alert("Time Out Successfully Recorded!");
}

// DISPLAY ATTENDANCE RECORDS
function displayRecords() {
    let records = getRecords();

    let search = document.getElementById("search")
    .value.toLowerCase();

    let table = document.getElementById("attendanceTable");

    table.innerHTML = "";

    records.forEach((record, index) => {

        if (!record.name.toLowerCase().includes(search)) {
            return;
        }

        let row = table.insertRow();

        row.insertCell(0).innerText = record.name;
        row.insertCell(1).innerText = record.date;
        row.insertCell(2).innerText = record.timeIn;
        row.insertCell(3).innerText = record.timeOut || "Not yet";

        let actionCell = row.insertCell(4);

        let deleteButton = document.createElement("button");

        deleteButton.innerText = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.onclick = function() {
            deleteRecord(index);
        };

        actionCell.appendChild(deleteButton);
    });
}

// DELETE RECORD
function deleteRecord(index) {
    if (confirm("Are you sure you want to delete this record?")) {

        let records = getRecords();

        records.splice(index, 1);

        saveRecords(records);

        displayRecords();
    }
}

// START SYSTEM
window.onload = function() {
    checkLogin();
};
