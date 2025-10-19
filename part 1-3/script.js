// Part 1 - Introduction

console.log("Name: Armish Madiyar");
console.log("Group: SE-2434");
alert("Hello, JavaScript World!");

let name = "Madiyar";
let age = 19;
let isStudent = true;
let sum = 5 + 3;
console.log("Sum: " + sum);
console.log("Hello, " + name + "! Age: " + age);

// Part 2 - DOM Manipulation

// Task 2 
document.getElementById("changeTextBtn").onclick = function() {
  document.getElementById("text").innerText = "Another text";
};

// Task 3
document.getElementById("colorBtn").onclick = function() {
  document.getElementById("box").style.backgroundColor = "lightgreen";
};
document.getElementById("fontBtn").onclick = function() {
  document.getElementById("box").style.fontSize = "20px";
};

// Task 4
document.getElementById("addBtn").onclick = function() {
  let li = document.createElement("li");
  li.innerText = "New Item";
  document.getElementById("list").appendChild(li);
};
document.getElementById("removeBtn").onclick = function() {
  let list = document.getElementById("list");
  if (list.lastElementChild) {
    list.removeChild(list.lastElementChild);
  }
};

// Part 3

// Task 5 
let hoverBox = document.getElementById("hoverBox");
hoverBox.onmouseover = function() {
  hoverBox.style.backgroundColor = "blue";
};
hoverBox.onmouseout = function() {
  hoverBox.style.backgroundColor = "red";
};

// Task 6 
document.getElementById("inputField").onkeyup = function() {
  document.getElementById("display").innerText = this.value;
};

// Task 7 
function calculate(op) {
  let n1 = parseFloat(document.getElementById("num1").value);
  let n2 = parseFloat(document.getElementById("num2").value);
  let res = 0;

  if (op === "+") res = n1 + n2;
  if (op === "-") res = n1 - n2;
  if (op === "*") res = n1 * n2;
  if (op === "/") res = n1 / n2;

  document.getElementById("result").innerText = "Result: " + res;
}

document.getElementById("add").onclick = function() { calculate("+"); };
document.getElementById("sub").onclick = function() { calculate("-"); };
document.getElementById("mul").onclick = function() { calculate("*"); };
document.getElementById("div").onclick = function() { calculate("/"); };

// Part 4 - To-Do List

let tasks = []; // array for storing tasks

document.getElementById("addTaskBtn").onclick = function() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();

  if (text === "") return; // do nothing if empty

  // create new list item
  let li = document.createElement("li");
  li.innerText = text;

  // create delete button
  let delBtn = document.createElement("button");
  delBtn.innerText = "Delete";
  delBtn.style.marginLeft = "10px";

  // mark as completed when clicked
  li.onclick = function() {
    li.style.textDecoration = li.style.textDecoration === "line-through" ? "none" : "line-through";
  };

  // delete task button
  delBtn.onclick = function(event) {
    event.stopPropagation(); // prevent li click
    li.remove();
  };

  // add button to li
  li.appendChild(delBtn);

  // add to list on page
  document.getElementById("taskList").appendChild(li);

  // store in array (not displayed, just for logic)
  tasks.push(text);

  // clear input
  input.value = "";
};


