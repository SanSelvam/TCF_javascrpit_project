const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

let randomNumber = Math.floor(Math.random() * 10) + 1;

readline.question("Guess a number between 1-10: ", (guess) => {
    guess = Number(guess);
    if (guess === randomNumber) console.log("🎉 Correct!");
    else console.log("❌ Wrong! Number was", randomNumber);
    readline.close();
});