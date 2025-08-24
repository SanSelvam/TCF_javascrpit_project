const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

let choices = ["rock", "paper", "scissors"];

readline.question("Enter rock/paper/scissors: ", (user) => {
    let computer = choices[Math.floor(Math.random() * 3)];
    console.log("You:", user, "| Computer:", computer);

    if (user === computer) console.log("It's a Tie!");
    else if (
        (user === "rock" && computer === "scissors") ||
        (user === "paper" && computer === "rock") ||
        (user === "scissors" && computer === "paper")
    ) console.log("You Win!");
    else console.log("You Lose!");

    readline.close();
});