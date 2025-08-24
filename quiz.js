const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

let questions = [
    { q: "What is 2+2? ", a: "4" },
    { q: "Capital of India? ", a: "Delhi" },
    { q: "JS stands for? ", a: "JavaScript" }
];

let score = 0,
    i = 0;

function askQuestion() {
    if (i < questions.length) {
        readline.question(questions[i].q, (ans) => {
            if (ans.trim() === questions[i].a) score++;
            i++;
            askQuestion();
        });
    } else {
        console.log("Your Score:", score, "/", questions.length);
        readline.close();
    }
}

askQuestion();