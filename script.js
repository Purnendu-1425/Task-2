// Form Validation
const form = document.getElementById("contactForm");
const errorMsg = document.getElementById("formError");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();

  if (!name || !email || !subject) {
    errorMsg.textContent = "⚠️ All fields are required!";
    errorMsg.style.color = "red";
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    errorMsg.textContent = "⚠️ Please enter a valid email address.";
    errorMsg.style.color = "red";
    return;
  }

  errorMsg.textContent = "✅ Form submitted successfully!";
  errorMsg.style.color = "green";
  form.reset();
});

// To-Do List
function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskValue = taskInput.value.trim();
  if (taskValue === "") return;

  const li = document.createElement("li");
  li.textContent = taskValue;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.onclick = () => li.remove();

  li.appendChild(deleteBtn);
  document.getElementById("taskList").appendChild(li);
  taskInput.value = "";
}
