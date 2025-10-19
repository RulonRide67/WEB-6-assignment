// Simple To-Do List

let tasks = []; // array to store tasks

document.getElementById("addTaskBtn").onclick = function() {
  let name = document.getElementById("taskName").value.trim();
  let desc = document.getElementById("taskDesc").value.trim();

  if (name === "" || desc === "") return; // ignore empty fields

  // create new task block
  let taskDiv = document.createElement("div");
  taskDiv.className = "task-item";

  let title = document.createElement("h3");
  title.innerText = name;

  let description = document.createElement("p");
  description.innerText = desc;

  // delete button
  let delBtn = document.createElement("button");
  delBtn.innerText = "Delete";
  delBtn.onclick = function() {
    taskDiv.remove();
  };

  // mark as completed on click
  taskDiv.onclick = function(e) {
    if (e.target.tagName !== "BUTTON") {
      taskDiv.style.textDecoration =
        taskDiv.style.textDecoration === "line-through" ? "none" : "line-through";
    }
  };

  // add elements
  taskDiv.appendChild(title);
  taskDiv.appendChild(description);
  taskDiv.appendChild(delBtn);

  document.getElementById("taskList").appendChild(taskDiv);

  // add to array (for logic)
  tasks.push({ name: name, description: desc });

  // clear inputs
  document.getElementById("taskName").value = "";
  document.getElementById("taskDesc").value = "";
};
