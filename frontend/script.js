const apiUrl = "http://localhost:5000/students";
const form = document.getElementById("studentForm");

// Fetch and render students
async function fetchStudents() {
    try {
        const res = await fetch(apiUrl);
        const students = await res.json();
        renderStudents(students);
    } catch (err) {
        console.error("Error fetching students:", err);
    }
}

// Render student list in table
function renderStudents(students) {
    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";
    students.forEach(student => {
        const tr = document.createElement("tr");
        tr.classList.add("new-row");
        tr.innerHTML = `
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editStudent(${student.id}, '${student.name}', '${student.email}', '${student.course}')">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteStudent(${student.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Add or update student
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("studentId").value;
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const course = document.getElementById("course").value;

    try {
        if (id) {
            await fetch(`${apiUrl}/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, course })
            });
            Swal.fire({
                icon: "success",
                title: "Student Updated!",
                showConfirmButton: false,
                timer: 1500
            });
        } else {
            const res = await fetch(apiUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, course })
            });

            if (!res.ok) {
                const errorData = await res.json();
                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: errorData.message,
                    confirmButtonColor: "#f94144"
                });
                return;
            }

            Swal.fire({
                icon: "success",
                title: "Student Added!",
                showConfirmButton: false,
                timer: 1500
            });
        }

        form.reset();
        fetchStudents();
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Error",
            text: error.message
        });
    }
});

// Edit student
function editStudent(id, name, email, course) {
    document.getElementById("studentId").value = id;
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
    document.getElementById("course").value = course;
}

// Delete student with confirmation
async function deleteStudent(id) {
    Swal.fire({
        title: "Are you sure?",
        text: "This will permanently delete the student.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#f94144",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Yes, delete it!"
    }).then(async (result) => {
        if (result.isConfirmed) {
            await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
            fetchStudents();
            Swal.fire({
                icon: "success",
                title: "Deleted!",
                text: "Student has been deleted.",
                timer: 1500,
                showConfirmButton: false
            });
        }
    });
}

// Load students when page loads
document.addEventListener("DOMContentLoaded", fetchStudents);
