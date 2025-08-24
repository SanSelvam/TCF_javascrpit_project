const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

let library = [];

function menu() {
    console.log("\n1. Add Book\n2. Show Books\n3. Exit");
    readline.question("Choose option: ", (opt) => {
        if (opt == "1") {
            readline.question("Enter title: ", (title) => {
                readline.question("Enter author: ", (author) => {
                    library.push({ title, author });
                    console.log("Book added!");
                    menu();
                });
            });
        } else if (opt == "2") {
            console.log("Library Books:");
            library.forEach(b => console.log(`${b.title} by ${b.author}`));
            menu();
        } else {
            readline.close();
        }
    });
}
menu();