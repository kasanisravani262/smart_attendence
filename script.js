let attendance =
    JSON.parse(localStorage.getItem("attendance")) || [];

function markAttendance() {
    const name = document.getElementById("name").value.trim();

    if (!name) {
        alert("Please enter student name");
        return;
    }

    const now = new Date();
    const date = now.toLocaleDateString();
    const time = now.toLocaleTimeString();

    // Prevent duplicate attendance
    const exists = attendance.some(
        student =>
            student.name.toLowerCase() === name.toLowerCase() &&
            student.date === date
    );

    if (exists) {
        alert("Attendance already marked today!");
        return;
    }

    attendance.push({
        name: name,
        date: date,
        time: time
    });

    localStorage.setItem(
        "attendance",
        JSON.stringify(attendance)
    );

    document.getElementById("name").value = "";

    displayAttendance();
}

function displayAttendance() {
    const list = document.getElementById("attendanceList");

    list.innerHTML = "";

    attendance.forEach(student => {
        list.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.date}</td>
                <td>${student.time}</td>
            </tr>
        `;
    });
}

function clearAttendance() {
    if (confirm("Clear all attendance?")) {
        attendance = [];
        localStorage.removeItem("attendance");
        displayAttendance();
    }
}

displayAttendance();
