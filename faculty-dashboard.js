// =============================
// GLOBAL AUTHORIZATION SECURITY
// =============================
const facultyUser = localStorage.getItem("loggedInFaculty");
const facultyDept = localStorage.getItem("loggedInFacultyDept") || "";

if (!facultyUser) {
    alert("Unauthorized access. Please log in first.");
    window.location.href = "index.html";
}

window.onload = function() {
    document.getElementById("welcomeMsg").innerText = `Dr. ${facultyUser}`;
    document.getElementById("deptMsg").innerText = `Department: ${facultyDept}`;
    
    // Set default dates to today
    let today = new Date().toISOString().split("T")[0];
    document.getElementById("theoryDate").value = today;
    document.getElementById("clinicalDate").value = today;
    document.getElementById("pgDate").value = today;

    // Load user data in background
    loadTheoryTable();
    loadClinicalTable();
    loadPGTable();
};

// =============================
// NAVIGATION & DISPLAY SWITCHING
// =============================
function openWorkspace(type) {
    document.getElementById("mainMenuSection").style.display = "none";
    document.querySelectorAll(".workspace").forEach(ws => ws.classList.remove("active"));
    document.getElementById(type + "Workspace").classList.add("active");
}

function showMenu() {
    document.querySelectorAll(".workspace").forEach(ws => ws.classList.remove("active"));
    document.getElementById("mainMenuSection").style.display = "block";
}

// =============================
// LOG OUT
// =============================
function logout() {
    localStorage.removeItem("loggedInFaculty");
    localStorage.removeItem("loggedInFacultyDept");
    window.location.href = "index.html";
}

// =============================
// SAVE ATTENDANCE PROCESSOR
// =============================
function saveAttendance(type) {
    if (type === "theory") {
        let date = document.getElementById("theoryDate").value;
        let time = document.getElementById("theoryTime").value;
        let topic = document.getElementById("theoryTopic").value.trim();
        let status = document.getElementById("theoryStatus").value;

        if (!date || !time || !topic) return alert("Please fill in all Theory fields.");

        let records = JSON.parse(localStorage.getItem("theoryAttendanceRecords")) || [];
        records.push({ facultyName: facultyUser, date, time, topic, status, department: facultyDept });
        localStorage.setItem("theoryAttendanceRecords", JSON.stringify(records));
        
        document.getElementById("theoryTopic").value = "";
        loadTheoryTable();

    } else if (type === "clinical") {
        let date = document.getElementById("clinicalDate").value;
        let start = document.getElementById("clinicalStart").value;
        let end = document.getElementById("clinicalEnd").value;
        let topic = document.getElementById("clinicalTopic").value.trim();
        let status = document.getElementById("clinicalStatus").value;

        if (!date || !start || !end || !topic) return alert("Please fill in all Clinical fields.");

        let records = JSON.parse(localStorage.getItem("practicalclinicalAttendanceRecords")) || [];
        records.push({ facultyName: facultyUser, date, startTime: start, endTime: end, department: facultyDept, topic, status });
        localStorage.setItem("practicalclinicalAttendanceRecords", JSON.stringify(records));
        
        document.getElementById("clinicalTopic").value = "";
        loadClinicalTable();

    } else if (type === "pg") {
        let date = document.getElementById("pgDate").value;
        let start = document.getElementById("pgStart").value;
        let end = document.getElementById("pgEnd").value;
        let topic = document.getElementById("pgTopic").value.trim();
        let status = document.getElementById("pgStatus").value;

        if (!date || !start || !end || !topic) return alert("Please fill in all PG fields.");

        let records = JSON.parse(localStorage.getItem("pgAttendanceRecords")) || [];
        records.push({ facultyName: facultyUser, date, startTime: start, endTime: end, department: facultyDept, topic, status });
        localStorage.setItem("pgAttendanceRecords", JSON.stringify(records));
        
        document.getElementById("pgTopic").value = "";
        loadPGTable();
    }

    alert("Attendance logged successfully!");
}

// =============================
// PERSONALIZED DATA VIEW
// =============================
function loadTheoryTable() {
    let records = JSON.parse(localStorage.getItem("theoryAttendanceRecords")) || [];
    let tbody = document.querySelector("#theoryTable tbody");
    tbody.innerHTML = "";
    let myRecords = records.filter(r => r.facultyName === facultyUser);
    myRecords.forEach(r => {
        tbody.innerHTML += `<tr><td>${r.date}</td><td>${r.time}</td><td>${r.topic}</td><td>${r.status}</td></tr>`;
    });
}

function loadClinicalTable() {
    let records = JSON.parse(localStorage.getItem("practicalclinicalAttendanceRecords")) || [];
    let tbody = document.querySelector("#clinicalTable tbody");
    tbody.innerHTML = "";
    let myRecords = records.filter(r => r.facultyName === facultyUser);
    myRecords.forEach(r => {
        tbody.innerHTML += `<tr><td>${r.date}</td><td>${r.startTime} - ${r.endTime}</td><td>${r.department}</td><td>${r.topic}</td><td>${r.status}</td></tr>`;
    });
}

function loadPGTable() {
    let records = JSON.parse(localStorage.getItem("pgAttendanceRecords")) || [];
    let tbody = document.querySelector("#pgTable tbody");
    tbody.innerHTML = "";
    let myRecords = records.filter(r => r.facultyName === facultyUser);
    myRecords.forEach(r => {
        tbody.innerHTML += `<tr><td>${r.date}</td><td>${r.startTime} - ${r.endTime}</td><td>${r.department}</td><td>${r.topic}</td><td>${r.status}</td></tr>`;
    });
}

// =============================
// CONSOLIDATED GLOBAL VISUAL REPORT DOWNLOADER
// =============================
function downloadAllMyReports() {
    let theoryRecords = JSON.parse(localStorage.getItem("theoryAttendanceRecords")) || [];
    let clinicalRecords = JSON.parse(localStorage.getItem("practicalclinicalAttendanceRecords")) || [];
    let pgRecords = JSON.parse(localStorage.getItem("pgAttendanceRecords")) || [];

    let myTheory = theoryRecords.filter(r => r.facultyName === facultyUser);
    let myClinical = clinicalRecords.filter(r => r.facultyName === facultyUser);
    let myPG = pgRecords.filter(r => r.facultyName === facultyUser);

    if (myTheory.length === 0 && myClinical.length === 0 && myPG.length === 0) {
        alert("You do not have any saved attendance data to download.");
        return;
    }

    // Generate HTML Tables dynamically
    let theoryRows = myTheory.map(r => `<tr><td>${r.date}</td><td>${r.time}</td><td>${r.topic}</td><td class="${r.status === 'Present' ? 'status-present' : 'status-absent'}">${r.status}</td></tr>`).join("");
    let clinicalRows = myClinical.map(r => `<tr><td>${r.date}</td><td>${r.startTime} - ${r.endTime}</td><td>${r.topic}</td><td class="${r.status === 'Present' ? 'status-present' : 'status-absent'}">${r.status}</td></tr>`).join("");
    let pgRows = myPG.map(r => `<tr><td>${r.date}</td><td>${r.startTime} - ${r.endTime}</td><td>${r.topic}</td><td class="${r.status === 'Present' ? 'status-present' : 'status-absent'}">${r.status}</td></tr>`).join("");

    let htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>Comprehensive Attendance Report</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 30px; color: #333; }
            .header { border-bottom: 3px solid #0056b3; padding-bottom: 10px; margin-bottom: 30px; }
            h1 { color: #0056b3; margin: 0; }
            h2 { color: #333; margin-top: 30px; border-bottom: 1px solid #ccc; padding-bottom: 5px; }
            table { width: 100%; border-collapse: collapse; margin-top: 10px; margin-bottom: 20px; }
            th, td { border: 1px solid #dddddd; padding: 10px 12px; text-align: left; font-size: 14px; }
            th { background-color: #f4f6f9; color: #333; font-weight: bold; }
            tr:nth-child(even) { background-color: #f9f9f9; }
            .status-present { color: green; font-weight: bold; }
            .status-absent { color: red; font-weight: bold; }
            .no-data { font-style: italic; color: #888; padding: 10px; }
            .print-btn { background: #28a745; color: white; border: none; padding: 12px 20px; cursor: pointer; border-radius: 4px; font-size: 14px; margin-bottom: 20px; font-weight: bold; }
            @media print { .print-btn { display: none; } }
        </style>
    </head>
    <body>
        <div class="header">
            <h1>Comprehensive Attendance Report</h1>
            <p><strong>Faculty Member:</strong> Dr. ${facultyUser} &nbsp;&nbsp;&nbsp;&nbsp; <strong>Department:</strong> ${facultyDept}</p>
            <p><strong>Generated On:</strong> ${new Date().toLocaleDateString()}</p>
            <button class="print-btn" onclick="window.print()">🖨 Print / Save as PDF</button>
        </div>

        <h2>1. Theory Class Log</h2>
        ${myTheory.length > 0 ? `<table><thead><tr><th>Date</th><th>Time Slot</th><th>Topic</th><th>Status</th></tr></thead><tbody>${theoryRows}</tbody></table>` : `<p class="no-data">No recorded theory classes found.</p>`}

        <h2>2. Clinical / Practical Class Log</h2>
        ${myClinical.length > 0 ? `<table><thead><tr><th>Date</th><th>Time Slot</th><th>Topic</th><th>Status</th></tr></thead><tbody>${clinicalRows}</tbody></table>` : `<p class="no-data">No recorded clinical classes found.</p>`}

        <h2>3. PG Class Log</h2>
        ${myPG.length > 0 ? `<table><thead><tr><th>Date</th><th>Time Slot</th><th>Activity / Topic</th><th>Status</th></tr></thead><tbody>${pgRows}</tbody></table>` : `<p class="no-data">No recorded PG classes found.</p>`}
    </body>
    </html>`;

    // Package as single standalone viewable document
    let blob = new Blob([htmlContent], { type: "text/html;charset=utf-8;" });
    let link = document.createElement("a");
    let url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `Full_Attendance_Report_Dr_${facultyUser.replace(/\s+/g, '_')}.html`);
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}