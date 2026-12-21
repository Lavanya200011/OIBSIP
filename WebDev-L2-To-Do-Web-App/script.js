const taskInput = document.getElementById("task-input");
    const addBtn = document.getElementById("add-btn");
    const pendingList = document.getElementById("pending-list");
    const completedList = document.getElementById("completed-list");
    const pendingCount = document.getElementById("pending-count");
    const completedCount = document.getElementById("completed-count");

    let tasks = JSON.parse(localStorage.getItem("myTodoTasks")) || [];
    let editingId = null;

    function getCurrentTime() {
      return new Date().toLocaleString([], {
        dateStyle: "short",
        timeStyle: "short"
      });
    }

    function saveTasks() {
      localStorage.setItem("myTodoTasks", JSON.stringify(tasks));
    }

    function addTask() {
      const text = taskInput.value.trim();
      if (text === "") {
        alert("Please enter a task first.");
        return;
      }

      const newTask = {
        id: Date.now(),
        text: text,
        completed: false,
        addedAt: getCurrentTime(),
        completedAt: ""
      };

      tasks.push(newTask);
      taskInput.value = "";
      saveTasks();
      renderTasks();
    }

    function toggleComplete(id) {
      tasks.forEach(function(task) {
        if (task.id === id) {
          task.completed = !task.completed;
          task.completedAt = task.completed ? getCurrentTime() : "";
        }
      });
      saveTasks();
      renderTasks();
    }

    function deleteTask(id) {
      tasks = tasks.filter(function(task) {
        return task.id !== id;
      });
      if (editingId === id) {
        editingId = null;
      }
      saveTasks();
      renderTasks();
    }

    function startEdit(id) {
      editingId = id;
      renderTasks();
    }

    function saveEdit(id, newText) {
      const trimmed = newText.trim();
      if (trimmed === "") {
        alert("Task text cannot be empty.");
        return;
      }

      tasks.forEach(function(task) {
        if (task.id === id) {
          task.text = trimmed;
        }
      });
      editingId = null;
      saveTasks();
      renderTasks();
    }

    function createTaskItem(task) {
      const li = document.createElement("li");
      li.className = "task-item";

      const topRow = document.createElement("div");
      topRow.className = "task-top";

      if (editingId === task.id) {
        // Inline edit mode
        const input = document.createElement("input");
        input.type = "text";
        input.className = "edit-input";
        input.value = task.text;

        const btnGroup = document.createElement("div");
        btnGroup.className = "btn-group";

        const saveBtn = document.createElement("button");
        saveBtn.className = "btn save-btn";
        saveBtn.textContent = "Save";
        saveBtn.addEventListener("click", function() {
          saveEdit(task.id, input.value);
        });

        const cancelBtn = document.createElement("button");
        cancelBtn.className = "btn";
        cancelBtn.textContent = "Cancel";
        cancelBtn.addEventListener("click", function() {
          editingId = null;
          renderTasks();
        });

        btnGroup.appendChild(saveBtn);
        btnGroup.appendChild(cancelBtn);
        topRow.appendChild(input);
        topRow.appendChild(btnGroup);
      } else {
        // Normal display mode
        const textSpan = document.createElement("span");
        textSpan.className = task.completed ? "task-text completed-text" : "task-text";
        textSpan.textContent = task.text;

        const btnGroup = document.createElement("div");
        btnGroup.className = "btn-group";

        const completeBtn = document.createElement("button");
        completeBtn.className = "btn complete-btn";
        completeBtn.textContent = task.completed ? "Undo" : "Mark Complete";
        completeBtn.addEventListener("click", function() {
          toggleComplete(task.id);
        });

        const editBtn = document.createElement("button");
        editBtn.className = "btn edit-btn";
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", function() {
          startEdit(task.id);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", function() {
          deleteTask(task.id);
        });

        btnGroup.appendChild(completeBtn);
        btnGroup.appendChild(editBtn);
        btnGroup.appendChild(deleteBtn);
        topRow.appendChild(textSpan);
        topRow.appendChild(btnGroup);
      }

      const timeDiv = document.createElement("div");
      timeDiv.className = "time-text";
      timeDiv.textContent = task.completed
        ? "Added: " + task.addedAt + " | Completed: " + task.completedAt
        : "Added: " + task.addedAt;

      li.appendChild(topRow);
      li.appendChild(timeDiv);
      return li;
    }

    function renderTasks() {
      pendingList.innerHTML = "";
      completedList.innerHTML = "";

      let pendingTotal = 0;
      let completedTotal = 0;

      tasks.forEach(function(task) {
        const item = createTaskItem(task);
        if (task.completed) {
          completedList.appendChild(item);
          completedTotal++;
        } else {
          pendingList.appendChild(item);
          pendingTotal++;
        }
      });

      pendingCount.textContent = pendingTotal + " pending";
      completedCount.textContent = completedTotal + " completed";

      if (pendingTotal === 0) {
        const emptyPending = document.createElement("li");
        emptyPending.className = "empty-msg";
        emptyPending.textContent = "No pending tasks! Add one above.";
        pendingList.appendChild(emptyPending);
      }

      if (completedTotal === 0) {
        const emptyCompleted = document.createElement("li");
        emptyCompleted.className = "empty-msg";
        emptyCompleted.textContent = "No completed tasks yet.";
        completedList.appendChild(emptyCompleted);
      }
    }

    addBtn.addEventListener("click", addTask);

    taskInput.addEventListener("keypress", function(event) {
      if (event.key === "Enter") {
        addTask();
      }
    });

    renderTasks();