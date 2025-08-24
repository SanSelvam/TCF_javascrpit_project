const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

let todoList = [];

function menu() {
    console.log("\n1. Add Task\n2. Show Tasks\n3. Remove Task\n4. Exit");
    readline.question("Choose option: ", (opt) => {
        if (opt == "1") {
            readline.question("Enter task: ", (task) => {
                todoList.push(task);
                console.log("Task added!");
                menu();
            });
        } else if (opt == "2") {
            console.log("Your Tasks:", todoList);
            menu();
        } else if (opt == "3") {
            readline.question("Enter task to remove: ", (task) => {
                let index = todoList.indexOf(task);
                if (index > -1) {
                    todoList.splice(index, 1);
                    console.log("Task removed!");
                } else console.log("Task not found.");
                menu();
            });
        } else {
            readline.close();
        }
    });
}
menu();