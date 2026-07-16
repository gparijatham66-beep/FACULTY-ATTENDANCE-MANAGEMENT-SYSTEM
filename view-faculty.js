// =============================
// PAGE LOAD
// =============================
window.onload = function () {
    loadFaculty();
};

// =============================
// LOAD FACULTY TABLE
// =============================
function loadFaculty() {
    let facultyList = JSON.parse(localStorage.getItem("facultyList")) || [];
    let table = document.querySelector("#facultyTable tbody");

    if (!table) {
        console.error("Table body (#facultyTable tbody) not found in HTML!");
        return;
    }

    let search = "";
    if (document.getElementById("searchFaculty")) {
        search = document.getElementById("searchFaculty").value.toLowerCase();
    }

    table.innerHTML = "";

    facultyList.forEach(function(faculty, index) {
        // Search filter matching
        if (
            search &&
            !faculty.facultyName.toLowerCase().includes(search) &&
            !faculty.department.toLowerCase().includes(search) &&
            !faculty.username.toLowerCase().includes(search)
        ) {
            return;
        }

        // Inject row data
        table.innerHTML += `
        <tr>
            <td>${faculty.facultyName}</td>
            <td>${faculty.department}</td>
            <td>${faculty.username}</td>
            <td>${faculty.password}</td>
            <td>
                <button class="edit-btn" onclick="editFaculty(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteFaculty(${index})">Delete</button>
            </td>
        </tr>
        `;
    });
}

// =============================
// EDIT FACULTY
// =============================
function editFaculty(index) {
    let facultyList = JSON.parse(localStorage.getItem("facultyList")) || [];
    let faculty = facultyList[index];

    let newName = prompt("Faculty Name", faculty.facultyName);
    if (newName === null) return;

    let newDepartment = prompt("Department", faculty.department);
    if (newDepartment === null) return;

    let newUsername = prompt("Username", faculty.username);
    if (newUsername === null) return;

    let newPassword = prompt("Password", faculty.password);
    if (newPassword === null) return;

    facultyList[index] = {
        facultyName: newName,
        department: newDepartment,
        username: newUsername,
        password: newPassword
    };

    localStorage.setItem("facultyList", JSON.stringify(facultyList));
    alert("Faculty Updated Successfully");
    loadFaculty();
}

// =============================
// DELETE FACULTY
// =============================
function deleteFaculty(index) {
    if (confirm("Are you sure you want to delete this faculty?")) {
        let facultyList = JSON.parse(localStorage.getItem("facultyList")) || [];
        facultyList.splice(index, 1);
        localStorage.setItem("facultyList", JSON.stringify(facultyList));
        loadFaculty();
    }
}