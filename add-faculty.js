// =============================
// ADD FACULTY
// =============================

function addFaculty() {

    let facultyName = document.getElementById("facultyName").value.trim();
    let department = document.getElementById("department").value;
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    // Validation
    if (facultyName === "" || department === "" || username === "" || password === "") {
        alert("Please fill all fields.");
        return;
    }

    // Get existing faculty list
    let facultyList = JSON.parse(localStorage.getItem("facultyList")) || [];

    // Check if username already exists
    let exists = facultyList.some(function (faculty) {
        return faculty.username.toLowerCase() === username.toLowerCase();
    });

    if (exists) {
        alert("Username already exists. Please choose another username.");
        return;
    }

    // Create new faculty object
    let newFaculty = {
        facultyName: facultyName,
        department: department,
        username: username,
        password: password
    };

    // Save to localStorage
    facultyList.push(newFaculty);
    localStorage.setItem("facultyList", JSON.stringify(facultyList));

    alert("Faculty Added Successfully!");

    // Clear form
    document.getElementById("facultyName").value = "";
    document.getElementById("department").value = "";
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}