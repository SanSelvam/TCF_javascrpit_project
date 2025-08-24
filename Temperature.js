const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question("Enter temperature: ", (temp) => {
    readline.question("Convert to (C/F): ", (unit) => {
        temp = Number(temp);
        if (unit.toUpperCase() === "C")
            console.log(temp, "°F =", ((temp - 32) * 5 / 9).toFixed(2), "°C");
        else if (unit.toUpperCase() === "F")
            console.log(temp, "°C =", ((temp * 9 / 5) + 32).toFixed(2), "°F");
        else
            console.log("Invalid unit");
        readline.close();
    });
});