
const employeeForm = document.getElementById("employeeForm");
const employeeTable = document.querySelector("#employeeTable tbody");

let employees = [
    {
        id: 1,
        name: "la dara",
        birthday: "2000-05-12",
        gender: "Male",
        position: "Manager"
    },
    {
        id: 2,
        name: "mary thida",
        birthday: "2002-08-20",
        gender: "Female",
        position: "Accountant"
    }
];

let editIndex = -1;

// Add Employee
employeeForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const employee = {
        id: document.getElementById("employeeId").value,
        name: document.getElementById("employeeName").value,
        birthday: document.getElementById("employeeBirthday").value,
        gender: document.getElementById("employeeGender").value,
        position: document.getElementById("employeePosition").value
    };

    if (editIndex === -1) {
        employees.push(employee);
    } else {
        employees[editIndex] = employee;
        editIndex = -1;

        document.getElementById("addEmployee").textContent = "Add Employee";
    }

    displayEmployees();
    employeeForm.reset();
});

// Display Employees
function displayEmployees() {
    employeeTable.innerHTML = "";

    employees.forEach((employee, index) => {
        employeeTable.innerHTML += `
            <tr>
                <td>${employee.id}</td>
                <td>${employee.name}</td>
                <td>${employee.birthday}</td>
                <td>${employee.gender}</td>
                <td>${employee.position}</td>
                <td>
                    <button class="edit" onclick="editEmployee(${index})">
                        Edit
                    </button>

                    <button class="delete" onclick="deleteEmployee(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

// Edit Employee
function editEmployee(index) {
    const employee = employees[index];

    document.getElementById("employeeId").value = employee.id;
    document.getElementById("employeeName").value = employee.name;
    document.getElementById("employeeBirthday").value = employee.birthday;
    document.getElementById("employeeGender").value = employee.gender;
    document.getElementById("employeePosition").value = employee.position;

    editIndex = index;

    document.getElementById("addEmployee").textContent = "Update Employee";
}

// Delete Employee
function deleteEmployee(index) {
    employees.splice(index, 1);

    if (editIndex === index) {
        editIndex = -1;
        employeeForm.reset();

        document.getElementById("addEmployee").textContent = "Add Employee";
    } else if (editIndex > index) {
        editIndex--;
    }

    displayEmployees();
}

// Clear Form
document.getElementById("clearBtn").addEventListener("click", function () {
    employeeForm.reset();

    editIndex = -1;

    document.getElementById("addEmployee").textContent = "Add Employee";
});

// Display initial employees
displayEmployees();
