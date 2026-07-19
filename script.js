// DIGITAL CLOCK

function updateClock() {

    const now = new Date();

    let hours = now.getHours();

    let minutes = now.getMinutes();

    let seconds = now.getSeconds();


    hours = String(hours).padStart(2, "0");

    minutes = String(minutes).padStart(2, "0");

    seconds = String(seconds).padStart(2, "0");


    const currentTime = `${hours}:${minutes}:${seconds}`;


    document.getElementById("clock").textContent = currentTime;


    document.getElementById("date").textContent =
        now.toDateString();
}


// COUNTDOWN TIMER

function updateCountdown() {

    const newYear = new Date("January 1, 2027 00:00:00");

    const now = new Date();

    const difference = newYear - now;


    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );


    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );


    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );


    const seconds = Math.floor(
        (difference / 1000) % 60
    );


    document.getElementById("countdown").textContent =
        `${days} Days : ${hours} Hours : ${minutes} Minutes : ${seconds} Seconds`;
}


// RUN FUNCTIONS

updateClock();

updateCountdown();


// UPDATE EVERY SECOND

setInterval(updateClock, 1000);

setInterval(updateCountdown, 1000);