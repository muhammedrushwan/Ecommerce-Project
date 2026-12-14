const tableBody = document.getElementById("studentsdd");
const submitButton = document.querySelector('input[type="submit"]');
const searchInput = document.querySelector('input[type="search"]');
let students = [];
let studentBeingEdited = null;
function showStudents() {
   tableBody.innerHTML = "";
   const searchText = searchInput.value.toLowerCase();
   students.forEach(function (student, index) {
   if (!student.name.toLowerCase().includes(searchText)) {
     return;
    }
   const row = document.createElement("tr");
   row.innerHTML =
    "<td>" + student.name + "</td>" +
    "<td>" + student.studentClass + "</td>" +
    "<td>" + student.division + "</td>" +
    "<td>" + student.age + "</td>" +
    "<td>" + student.email + "</td>" +
    "<td>" + student.rollNumber + "</td>" +
    "<td>" + student.grade + "</td>";
   if (searchText !== "") {
      row.style.backgroundColor = "#8853ed";
    }
   const actionsCell = document.createElement("td");
   const editButton = document.createElement("button");
   editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", function () {
      document.getElementById("name").value = student.name;
      document.getElementById("class").value = student.studentClass;
      document.getElementById("division").value = student.division;
      document.getElementById("age").value = student.age;
      document.getElementById("email").value = student.email;
      document.getElementById("roll-number").value = student.rollNumber;
      document.getElementById("grade").value = student.grade;
      studentBeingEdited = index;
    });
   const deleteButton = document.createElement("button");
   deleteButton.type = "button";
   deleteButton.textContent = "Delete";
   deleteButton.addEventListener("click", function () {
     students.splice(index, 1);
     showStudents();
    });
   actionsCell.appendChild(editButton);
   actionsCell.appendChild(deleteButton);
   row.appendChild(actionsCell);
   tableBody.appendChild(row);
  });
}
submitButton.addEventListener("click", function (event) {
   event.preventDefault();
   const student = {
     name: document.getElementById("name").value.trim(),
     studentClass: document.getElementById("class").value.trim(),
     division: document.getElementById("division").value.trim(),
     age: document.getElementById("age").value.trim(),
     email: document.getElementById("email").value.trim(),
     rollNumber: document.getElementById("roll-number").value.trim(),
     grade: document.getElementById("grade").value.trim()
    };
   if (
     student.name === "" ||
     student.studentClass === "" ||
     student.division === "" ||
     student.age === "" ||
     student.email === "" ||
     student.rollNumber === "" ||
     student.grade === ""
    ) {
          alert("Please fill in all the student details.");
          return;
        }
   if (studentBeingEdited === null) {
     students.push(student);
    } else {
          students[studentBeingEdited] = student;
          studentBeingEdited = null;
          submitButton.value = "Submit";
        }
    document.getElementById("name").value = "";
    document.getElementById("class").value = "";
    document.getElementById("division").value = "";
    document.getElementById("age").value = "";
    document.getElementById("email").value = "";
    document.getElementById("roll-number").value = "";
    document.getElementById("grade").value = "";
    showStudents();
  });
 searchInput.addEventListener("input", showStudents);