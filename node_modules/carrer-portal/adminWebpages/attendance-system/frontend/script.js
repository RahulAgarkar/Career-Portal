// Mark Attendance
async function markAttendance() {
    const studentName = document.getElementById("studentName").value;
    const status = document.getElementById("status").value;

    await fetch("http://localhost:5000/api/attendance/mark", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentName, date: new Date().toISOString().split('T')[0], status })
    });

    alert("Attendance Marked!");
    updateChart();
}

// Update Pie Chart
async function updateChart() {
    const response = await fetch("http://localhost:5000/api/attendance/percentage");
    const data = await response.json();

    const ctx = document.getElementById("attendanceChart").getContext("2d");
    new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Present", "Absent"],
            datasets: [{
                data: [data.percentage, 100 - data.percentage],
                backgroundColor: ["green", "red"]
            }]
        }
    });
}

// Add Module
async function addModule() {
    const moduleData = {
        description: document.getElementById("description").value,
        dateTime: document.getElementById("dateTime").value,
        hours: document.getElementById("hours").value,
        moduleNumber: document.getElementById("moduleNumber").value,
        keyOutcomes: document.getElementById("keyOutcomes").value,
        resourcePerson: document.getElementById("resourcePerson").value
    };

    await fetch("http://localhost:5000/api/modules/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(moduleData)
    });

    alert("Module Added!");
}

updateChart();
