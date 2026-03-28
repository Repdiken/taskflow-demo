const input = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");
const messages = document.getElementById("chatMessages");

function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    const message = document.createElement("div");
    message.className = "message";

    message.innerHTML = `
        <i class="bx bx-user-circle"></i>
        <div class="message-content">
            <span>Amir Ali</span>
            ${text}
        </div>
    `;

    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;

    input.value = "";
}

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
});


const taskTitle = document.getElementById("taskTitle");
const taskAssignee = document.getElementById("taskAssignee");
const taskStatus = document.getElementById("taskStatus");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", () => {
    const title = taskTitle.value.trim();
    const assignee = taskAssignee.value;
    const status = taskStatus.value;

    if (!title) return;

    const task = document.createElement("div");
    task.className = "task";

    task.innerHTML = `
        <div class="task-title">${title}</div>
        <div style="display: flex; align-items: center; gap: 8px;"> 
            <div class="task-assignee">${assignee}</div>
            <select class="task-status ${status}" data-status="${status}">
                <option value="WIP" ${status === "WIP" ? "selected" : ""}>WIP</option>
                <option value="Completed" ${status === "Completed" ? "selected" : ""}>Completed</option>
                <option value="Blocked" ${status === "Blocked" ? "selected" : ""}>Blocked</option>
            </select>
            <button class="task-delete" title="Delete task">
                <i class="bx bx-trash"></i>
            </button>
        </div>
    `;

    taskList.appendChild(task);

    // Add event listener for status change
    const statusSelect = task.querySelector(".task-status");
    statusSelect.addEventListener("change", (e) => {
        const oldStatus = statusSelect.className.split(" ").pop();
        statusSelect.className = `task-status ${e.target.value}`;
    });

    // Add event listener for delete button
    const deleteBtn = task.querySelector(".task-delete");
    deleteBtn.addEventListener("click", () => {
        task.remove();
    });

    // Reset inputs
    taskTitle.value = "";
    taskAssignee.selectedIndex = 0;
    taskStatus.selectedIndex = 0;
});

taskTitle.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTaskBtn.click();
});