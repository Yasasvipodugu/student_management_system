function loadStudents(){

let students = JSON.parse(localStorage.getItem("students")) || [];

let table = document.getElementById("studentTable");

table.innerHTML="";

students.forEach((student,index)=>{

let row = `
<tr>
<td>${student.name}</td>
<td>${student.email}</td>
<td>${student.course}</td>
<td><button onclick="deleteStudent(${index})">Delete</button></td>
</tr>
`;

table.innerHTML += row;

});

}

function addStudent(){

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let course = document.getElementById("course").value;

let students = JSON.parse(localStorage.getItem("students")) || [];

students.push({name,email,course});

localStorage.setItem("students",JSON.stringify(students));

loadStudents();

}

function deleteStudent(index){

let students = JSON.parse(localStorage.getItem("students"));

students.splice(index,1);

localStorage.setItem("students",JSON.stringify(students));

loadStudents();

}

loadStudents();