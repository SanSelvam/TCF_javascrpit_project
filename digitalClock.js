function showTime() {
    let now = new Date();
    console.log(now.toLocaleTimeString());
}

setInterval(showTime, 1000);