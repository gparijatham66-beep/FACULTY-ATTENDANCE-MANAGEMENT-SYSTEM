// =============================
// PAGE LOAD
// =============================
window.onload = function(){

    loadFacultyDropdown();

    let today = new Date().toISOString().split("T")[0];

    document.getElementById("dailyDate").value = today;
    document.getElementById("startDate").value = today;
    document.getElementById("endDate").value = today;

    toggleFilterInputs();

}

// =============================
// LOAD FACULTY DROPDOWN
// =============================
function loadFacultyDropdown() {
    let facultyList = JSON.parse(localStorage.getItem("facultyList")) || [];
    let facultyDropdown = document.getElementById("facultyName");

    if (!facultyDropdown) return;

    facultyDropdown.innerHTML = '<option value="">Select Faculty</option>';

    facultyList.forEach(function(faculty) {
        facultyDropdown.innerHTML += `
            <option value="${faculty.facultyName}">
                ${faculty.facultyName}
            </option>
        `;
    });
}


// 2. Save New Attendance Record
// =============================

function savepracticalclinicalAttendance() {
    let facultyName = document.getElementById("facultyName").value;
    let attendanceDate = document.getElementById("attendanceDate").value;
    let startTime = document.getElementById("startTime").value;
    let endTime = document.getElementById("endTime").value;
    let department = document.getElementById("department").value;
    let topic = document.getElementById("topic").value.trim();
    let status = document.getElementById("status").value;

    if (facultyName === "" || attendanceDate === "" || startTime === "" || endTime === "" || department === "" || topic === "" || status === "") {
        alert("Please fill all fields.");
        return;
    }

    let newRecord = {
        facultyName: facultyName,
        date: attendanceDate,
        startTime: startTime,
        endTime: endTime,
        department: department,
        topic: topic,
        status: status
    };

    let attendanceRecords = JSON.parse(localStorage.getItem("practicalclinicalAttendanceRecords")) || [];
    attendanceRecords.push(newRecord);
    localStorage.setItem("practicalclinicalAttendanceRecords", JSON.stringify(attendanceRecords));
    alert("practical clinical Attendance Saved!");

    // Reset Form Fields
    document.getElementById("facultyName").value = "";
    document.getElementById("attendanceDate").value = "";
    document.getElementById("startTime").value = "";
    document.getElementById("endTime").value = "";
    document.getElementById("department").value = "";
    document.getElementById("topic").value = "";
    document.getElementById("status").value = "";

    loadAttendanceTable();
}

// 3. Load & Filter Attendance Tables
function loadAttendanceTable() {
    let attendanceRecords = JSON.parse(localStorage.getItem("practicalclinicalAttendanceRecords")) || [];
    let tableBody = document.querySelector("#attendanceTable tbody");
    if (!tableBody) return;

    let filterType = document.getElementById("filterType").value;
    let filteredRecords = [];
     
    if (filterType === "all") {
        filteredRecords = attendanceRecords;
    } else if (filterType === "daily") {
        let dailyDate = document.getElementById("dailyDate").value;
        filteredRecords = attendanceRecords.filter(r => r.date === dailyDate);
    } else if (filterType === "monthly") {
        let monthlyDate = document.getElementById("monthlyDate").value;
        filteredRecords = attendanceRecords.filter(r => r.date.startsWith(monthlyDate));
    } else if (filterType === "range") {
        let startDate = document.getElementById("startDate").value;
        let endDate = document.getElementById("endDate").value;
        filteredRecords = attendanceRecords.filter(r => r.date >= startDate && r.date <= endDate);
    }

    // Clear previous items
    tableBody.innerHTML = "";

    filteredRecords.forEach(function(record, index){
        tableBody.innerHTML += `
        <tr>
            <td>${record.facultyName}</td>
            <td>${record.date}</td>
            <td>${record.startTime} - ${record.endTime}</td>
            <td>${record.department}</td>
            <td>${record.topic}</td>
            <td>${record.status}</td>
            <td>
                <button class="btn" onclick="editAttendance(${index})">Edit</button>
                <button class="btn btn-danger" onclick="deleteAttendance(${index})">Delete</button>
            </td>
        </tr>
        `;
    });

    calculatePointsSummary(filteredRecords);
}

/// =============================
// CALCULATE SUMMARY POINTS (1 Class = 0.75 Points)
// =============================
function calculatePointsSummary(records) {
    let summaryBody = document.querySelector("#summaryTable tbody");
    if (!summaryBody) return;

    let facultyData = {};

    records.forEach(function (record) {
        if (!facultyData[record.facultyName]) {
            facultyData[record.facultyName] = { classes: 0, points: 0 };
        }
        if (record.status === "Present") {
            facultyData[record.facultyName].classes += 1; 
            facultyData[record.facultyName].points += 0.75; 
        }
    });

    summaryBody.innerHTML = "";
    for (let faculty in facultyData) {
        // Displays points fixed to 2 decimal places if needed (e.g., 0.75, 1.5)
        let formattedPoints = facultyData[faculty].points.toString();
        
        summaryBody.innerHTML += `
        <tr>
            <td><strong>${faculty}</strong></td>
            <td>${facultyData[faculty].classes}</td>
            <td><strong>${formattedPoints} Points</strong></td>
        </tr>
        `;
    }
}

// =============================
// TOGGLE VISIBLE FILTER INPUTS
// =============================
function toggleFilterInputs() {
    let type = document.getElementById("filterType").value;
    document.getElementById("dailyInputGroup").style.display = (type === "daily") ? "block" : "none";
    document.getElementById("monthlyInputGroup").style.display = (type === "monthly") ? "block" : "none";
    document.getElementById("rangeInputGroup").style.display = (type === "range") ? "block" : "none";
    
    loadAttendanceTable();
}

//=============================
// EDIT ATTENDANCE RECORD
// =============================
function editAttendance(index) {
    let attendanceRecords = JSON.parse(localStorage.getItem("practicalclinicalAttendanceRecords")) || [];
    let record = attendanceRecords[index];

    let newFaculty = prompt("Edit Faculty Name:", record.facultyName);
    if (newFaculty === null) return;
    let newDate = prompt("Edit Date (YYYY-MM-DD):", record.date);
    if (newDate === null) return;
    let newStart = prompt("Edit Start Time:", record.startTime);
    if (newStart === null) return;
    let newEnd = prompt("Edit End Time:", record.endTime);
    if (newEnd === null) return;
    let newDept = prompt("Edit Department:", record.department);
    if (newDept === null) return;
    let newTopic = prompt("Edit Topic:", record.topic);
    if (newTopic === null) return;
    let newStatus = prompt("Edit Status (Present/Absent):", record.status);
    if (newStatus === null) return;

    attendanceRecords[index] = {
        facultyName: newFaculty,
        date: newDate,
        startTime: newStart,
        endTime: newEnd,
        department: newDept,
        topic: newTopic,
        status: newStatus
    };

    localStorage.setItem("practicalclinicalAttendanceRecords", JSON.stringify(attendanceRecords));
    loadAttendanceTable();
}

// =============================
// DELETE ATTENDANCE RECORD
// =============================
function deleteAttendance(index) {
    if (confirm("Are you sure you want to delete this attendance record?")) {
        let attendanceRecords = JSON.parse(localStorage.getItem("practicalclinicalAttendanceRecords")) || [];
        attendanceRecords.splice(index, 1);
        localStorage.setItem("practicalclinicalAttendanceRecords", JSON.stringify(attendanceRecords));
        loadAttendanceTable();
    }
}

// =============================
// DOWNLOAD REPORT IN VISUAL TABLE FORMAT
// =============================
function downloadTable() {
    let attendanceRecords = JSON.parse(localStorage.getItem("practicalclinicalAttendanceRecords")) || [];
    if (attendanceRecords.length === 0) {
        alert("No attendance data available to download.");
        return;
    }

    let filterType = document.getElementById("filterType").value;
    let filteredRecords = [];

    // Filter data based on current choice
    if (filterType === "all") {
        filteredRecords = attendanceRecords;
    } else if (filterType === "daily") {
        let dailyDate = document.getElementById("dailyDate").value;
        filteredRecords = attendanceRecords.filter(r => r.date === dailyDate);
    } else if (filterType === "monthly") {
        let monthlyDate = document.getElementById("monthlyDate").value;
        filteredRecords = attendanceRecords.filter(r => r.date.startsWith(monthlyDate));
    } else if (filterType === "range") {
        let startDate = document.getElementById("startDate").value;
        let endDate = document.getElementById("endDate").value;
        filteredRecords = attendanceRecords.filter(r => r.date >= startDate && r.date <= endDate);
    }

    if (filteredRecords.length === 0) {
        alert("No filtered records to download.");
        return;
    }

    // Build rows for the detailed log table
    let tableRowsHtml = "";
    filteredRecords.forEach(record => {
        tableRowsHtml += `
        <tr>
            <td>${record.facultyName}</td>
            <td>${record.date}</td>
            <td>${record.startTime} - ${record.endTime}</td>
            <td>${record.department}</td>
            <td>${record.topic}</td>
            <td class="${record.status === 'Present' ? 'status-present' : 'status-absent'}">${record.status}</td>
        </tr>`;
    });

    // Create a complete, styled HTML page string matching your site's structure
    let htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>Attendance Report Table</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 30px; color: #333; }
            h2 { color: #0056b3; border-bottom: 2px solid #0056b3; padding-bottom: 8px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; margin-bottom: 40px; }
            th, td { border: 1px solid #dddddd; padding: 12px 15px; text-align: left; }
            th { background-color: #f4f6f9; color: #333; font-weight: bold; }
            tr:nth-child(even) { background-color: #f9f9f9; }
            .status-present { color: green; font-weight: bold; }
            .status-absent { color: red; font-weight: bold; }
            .print-btn { background: #0056b3; color: white; border: none; padding: 10px 15px; cursor: pointer; border-radius: 4px; font-size: 14px; margin-bottom: 20px; }
            @print { .print-btn { display: none; } }
        </style>
    </head>
    <body>
        <h2>Detailed Attendance Log Table</h2>
        <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
        <table>
            <thead>
                <tr>
                    <th>Faculty Name</th>
                    <th>Date</th>
                    <th>Time Slot</th>
                    <th>Department</th>
                    <th>Topic Covered</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                ${tableRowsHtml}
            </tbody>
        </table>
    </body>
    </html>`;

    // Trigger download
    let blob = new Blob([htmlContent], { type: "text/html;charset=utf-8;" });
    let link = document.createElement("a");
    let url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `Attendance_Table_${new Date().toISOString().split('T')[0]}.html`);
    
    document.body.appendChild(link);
    link.click();
    
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}