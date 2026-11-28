const timeElement = document.getElementById("stopwatch");
const start = document.getElementById("start");
const stop = document.getElementById("stop");
const reset = document.getElementById("reset")

let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let timerId = null;

start.addEventListener("click", function () {
    start.disabled = true;
    stop.disabled = false;
    reset.disabled = false;
    timerId = setInterval(function () {
        milliseconds++;
        if (milliseconds === 10) {
            seconds++;
            milliseconds = 0; 
        }
        if (seconds === 60) {
            minutes++;
            seconds = 0;
        }
        if (minutes === 60) {
            hours++;
            minutes = 0;
        }
        timeElement.textContent = `${hours}:${minutes}:${seconds}:${milliseconds}`;
    },100);
});

stop.addEventListener("click", function () {
    clearInterval(timerId);
    start.disabled = false;
    stop.disabled = true;
    reset.disabled = false;
});

reset.addEventListener("click", function () {
    clearInterval(timerId)
    hours = 0;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;
    timeElement.textContent = "0:0:0:0";
    start.disabled = false;
    stop.disabled = true;
    reset.disabled = true;
});