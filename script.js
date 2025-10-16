
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    tabButtons.forEach(b => b.classList.remove("active"));
    tabContents.forEach(tc => tc.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

console.log("Name: Seitkhankyzy Aruzhan, Group: SE-2435");
function showAlert() { alert("Hello, JavaScript World!"); }
let name = "Aruzhan", age = 18, isStudent = true;
console.log("Name:", name, "Age:", age, "Student:", isStudent);
console.log("Sum:", 5 + 3, "Product:", 4 * 2);


document.getElementById("changeTextBtn").addEventListener("click", () => {
  document.getElementById("text").textContent = "Paragraph text has been changed!";
});
document.getElementById("bgBtn").addEventListener("click", () => {
  document.getElementById("colorBox").style.backgroundColor = "#0095d8";
});
document.getElementById("fontBtn").addEventListener("click", () => {
  document.getElementById("colorBox").style.fontSize = "20px";
});
const list = document.getElementById("itemList");
document.getElementById("addItemBtn").addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = "New Item " + (list.children.length + 1);
  list.appendChild(li);
});
document.getElementById("removeItemBtn").addEventListener("click", () => {
  if (list.lastElementChild) list.removeChild(list.lastElementChild);
});

const mouseBox = document.getElementById("mouseBox");
mouseBox.addEventListener("mouseover", () => mouseBox.style.backgroundColor = "#274b8c");
mouseBox.addEventListener("mouseout", () => mouseBox.style.backgroundColor = "#203a79");

const inputField = document.getElementById("inputField");
const displayInput = document.getElementById("displayInput");
inputField.addEventListener("keyup", () => displayInput.textContent = inputField.value);

document.getElementById("myForm").addEventListener("submit", e => {
  e.preventDefault();
  const nameVal = document.getElementById("name").value.trim();
  const emailVal = document.getElementById("email").value.trim();
  const passVal = document.getElementById("password").value.trim();
  const err = document.getElementById("errorMsg");
  if (!nameVal || !emailVal || !passVal) err.textContent = "Please fill in all fields!";
  else { err.textContent = ""; alert("Form submitted successfully!"); }
});

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
addTaskBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (!text) return;
  const li = document.createElement("li");
  li.textContent = text;
  li.addEventListener("click", () => li.classList.toggle("completed"));
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", () => li.remove());
  li.appendChild(delBtn);
  taskList.appendChild(li);
  taskInput.value = "";
});

