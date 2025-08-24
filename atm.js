const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

let balance = 1000;

function menu() {
    console.log("\n1. Check Balance\n2. Deposit\n3. Withdraw\n4. Exit");
    readline.question("Choose option: ", (opt) => {
        if (opt == "1") {
            console.log("Balance:", balance);
            menu();
        } else if (opt == "2") {
            readline.question("Enter amount: ", (amt) => {
                balance += Number(amt);
                console.log("Deposited:", amt);
                menu();
            });
        } else if (opt == "3") {
            readline.question("Enter amount: ", (amt) => {
                amt = Number(amt);
                if (amt <= balance) {
                    balance -= amt;
                    console.log("Withdrew:", amt);
                } else console.log("Insufficient funds!");
                menu();
            });
        } else {
            readline.close();
        }
    });
}
menu();