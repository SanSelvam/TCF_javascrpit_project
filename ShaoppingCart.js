const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

let cart = [];

function menu() {
    console.log("\n1. Add Item\n2. Show Cart\n3. Exit");
    readline.question("Choose option: ", (opt) => {
        if (opt == "1") {
            readline.question("Enter item name: ", (item) => {
                readline.question("Enter price: ", (price) => {
                    cart.push({ item, price: Number(price) });
                    console.log("Item added!");
                    menu();
                });
            });
        } else if (opt == "2") {
            let total = 0;
            console.log("Cart Items:");
            cart.forEach(c => {
                console.log(`${c.item} - ₹${c.price}`);
                total += c.price;
            });
            console.log("Total Price:", total);
            menu();
        } else {
            readline.close();
        }
    });
}
menu();