function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Plz enter a task");
    return;
  }
  const li = document.createElement("li");
  li.textContent = taskText;
  const buttonContainer = document.createElement("div");
  buttonContainer.className = "task-buttons";
  const doneBtn = document.createElement("button");
  doneBtn.textContent = "DONE";
  doneBtn.className = "done";
  doneBtn.onclick = () => {
    li.classList.toggle("completed");
  };
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "DELETE";
  deleteBtn.className = "delete";
  deleteBtn.onclick = ()=>{
    li.remove();
  };
  buttonContainer.appendChild(doneBtn);
  buttonContainer.appendChild(deleteBtn);
  li.appendChild(buttonContainer);
  document.getElementById("taskList").appendChild(li);
  input.value = ""; 
  
}
