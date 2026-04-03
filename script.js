// Load students from LocalStorage when the page opens
window.onload = function() {
    displayStudents();
};

function addStudent() {
    const name = document.getElementById('name').value;
    const roll = document.getElementById('roll').value;
    const grade = document.getElementById('grade').value;

    if (name === '' || roll === '' || grade === '') {
        alert("Please fill all fields");
        return;
    }

    // Default status is "Present"
    const student = { name, roll, grade, attendance: 'Present' };

    let students = JSON.parse(localStorage.getItem('students')) || [];
    students.push(student);
    localStorage.setItem('students', JSON.stringify(students));

    // Reset inputs
    document.getElementById('name').value = '';
    document.getElementById('roll').value = '';
    document.getElementById('grade').value = '';
    
    displayStudents();
}

function displayStudents() {
    const list = document.getElementById('studentList');
    let students = JSON.parse(localStorage.getItem('students')) || [];
    
    list.innerHTML = ""; 

    students.forEach((s, index) => {
        // Determine the CSS class based on attendance
        const attendanceClass = s.attendance === 'Present' ? 'present' : 'absent';
        
        list.innerHTML += `
            <tr>
                <td>${s.name}</td>
                <td>${s.roll}</td>
                <td>${s.grade}</td>
                <td>
                    <button class="status-badge ${attendanceClass}" onclick="toggleAttendance(${index})">
                        ${s.attendance}
                    </button>
                </td>
                <td>
                    <button class="btn-delete" onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

// Function to switch between Present and Absent
function toggleAttendance(index) {
    let students = JSON.parse(localStorage.getItem('students'));
    
    if (students[index].attendance === 'Present') {
        students[index].attendance = 'Absent';
    } else {
        students[index].attendance = 'Present';
    }
    
    localStorage.setItem('students', JSON.stringify(students));
    displayStudents();
}

function deleteStudent(index) {
    let students = JSON.parse(localStorage.getItem('students'));
    students.splice(index, 1);
    localStorage.setItem('students', JSON.stringify(students));
    displayStudents();
}
let myChart; // Variable to store the chart instance

window.onload = function() {
    displayStudents();
    updateDashboard();
};

// ... keep your addStudent, deleteStudent, and toggleAttendance functions ...
// Just make sure they call updateDashboard() at the end!

function updateDashboard() {
    let students = JSON.parse(localStorage.getItem('students')) || [];
    
    // 1. Calculate Percentage
    const total = students.length;
    const presentCount = students.filter(s => s.attendance === 'Present').length;
    const percent = total > 0 ? Math.round((presentCount / total) * 100) : 0;
    
    document.getElementById('attendancePercent').innerText = percent + "%";

    // 2. Update/Create the Chart
    const ctx = document.getElementById('attendanceChart').getContext('2d');
    
    // Monthly Mock Data (Since we don't have historical dates yet, we'll use these labels)
    const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const dataValues = [85, 78, 92, percent, 0, 0]; // Current month uses our actual percent

    if (myChart) {
        myChart.destroy(); // Clear old chart before redrawing
    }

    myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Monthly Attendance %',
                data: dataValues,
                backgroundColor: '#3b82f6',
                borderRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true, max: 100 }
            }
        }
    });
}

// Update your other functions to include updateDashboard()
function toggleAttendance(index) {
    let students = JSON.parse(localStorage.getItem('students'));
    students[index].attendance = students[index].attendance === 'Present' ? 'Absent' : 'Present';
    localStorage.setItem('students', JSON.stringify(students));
    displayStudents();
    updateDashboard(); // ADD THIS
}