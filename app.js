function openModal() {
  document.getElementById("studentModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("studentModal").style.display = "none";
}

function addStudent() {
  const name = document.getElementById("studentName").value;

  if (name === "") {
    alert("Please enter student name");
    return;
  }

  const studentList = document.getElementById("studentsList");

  const newStudent = document.createElement("div");
  newStudent.classList.add("student-card");

  newStudent.innerHTML = `
    <div class="student-profile">
    <img src="https://randomuser.me/api/portraits/men/${Math.floor(Math.random()*100)}.jpg">
      <span>${name}</span>
    </div>
    <div class="icons">
      <i class="fa-solid fa-pen"></i>
      <i class="fa-solid fa-trash"></i>
    </div>
  `;

  studentList.appendChild(newStudent);

  document.getElementById("studentName").value = "";
  closeModal();
}