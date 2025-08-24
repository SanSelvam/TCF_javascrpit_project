const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question("Enter first number: ", (a) => {
    readline.question("Enter second number: ", (b) => {
        readline.question("Enter operator (+ - * /): ", (op) => {
            a = Number(a);
            b = Number(b);
            let result;
            switch (op) {
                case "+":
                    result = a + b;
                    break;
                case "-":
                    result = a - b;
                    break;
                case "*":
                    result = a * b;
                    break;
                case "/":
                    result = b !== 0 ? a / b : "Cannot divide by 0";
                    break;
                default:
                    result = "Invalid Operator";
            }
            console.log("Result:", result);
            readline.close();
        });
    });
});