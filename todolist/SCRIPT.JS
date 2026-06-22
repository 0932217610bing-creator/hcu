function notifyUser(task, time) {
    if (Notification.permission === "granted") {
        new Notification("Reminder", {
            body: `Time for: ${task} at ${time}`
        });
    }
}

function scheduleReminder(task, time) {
    const now = new Date();
    const reminderTime = new Date(time);
    const delay = reminderTime - now;

    if (delay > 0) {
        setTimeout(() => notifyUser(task, time), delay);
    }
}
// ===== 待辦事項功能 =====

function addTodo() {

    const input = document.getElementById('todo-input');
    const timeInput = document.getElementById('todo-time');
    const todoList = document.getElementById('todo-list');

    const newTodoText = input.value.trim();
    const reminderTime = timeInput.value;

   if (reminderTime) {

    const date = new Date(reminderTime);

    timeSpan.textContent =
        "提醒時間：" +
        date.toLocaleString("zh-TW");

    scheduleReminder(
        newTodoText,
        reminderTime
    );

    console.log(
        "已設定提醒：",
        newTodoText,
        reminderTime
    );
}
    li.appendChild(textSpan);
    li.appendChild(timeSpan);

    li.onclick = function () {
        this.classList.toggle('completed');
    };

    todoList.appendChild(li);

    input.value = '';
    timeInput.value = '';
}


// ===== 瀏覽器通知 =====

function notifyUser(task, time) {

    if (Notification.permission === "granted") {

        new Notification(
            "提醒事項",
            {
                body: `${task} 到時間囉！`
            }
        );
    }
}


// ===== 預約通知 =====

function scheduleReminder(task, time) {

    const now = new Date();

    const reminderTime = new Date(time);

    const delay = reminderTime - now;

    if (delay > 0) {

        setTimeout(function () {

            notifyUser(task, time);

        }, delay);
    }
}


// ===== 請求通知權限 =====

if ("Notification" in window) {

    Notification.requestPermission();
}