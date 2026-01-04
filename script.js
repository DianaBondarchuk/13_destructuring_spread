/* #1 */

function pad(value) {
    return value < 10 ? "0" + value : value;
}

function updateClock() {
    const now = new Date();
    const h = pad(now.getHours());
    const m = pad(now.getMinutes());
    const s = pad(now.getSeconds());

    document.getElementById("clock").innerText = `${h}:${m}:${s}`;
}

setInterval(updateClock, 1000);
updateClock();


/* #2 */

let timerInterval;
let timeLeft = 0;

function startTimer() {
    const input = document.getElementById("timerInput");
    timeLeft = parseInt(input.value);

    if (isNaN(timeLeft) || timeLeft <= 0) return;

    updateTimerDisplay();

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert("Час вийшов!");
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function updateTimerDisplay() {
    const min = pad(Math.floor(timeLeft / 60));
    const sec = pad(timeLeft % 60);
    document.getElementById("timerDisplay").innerText = `${min}:${sec}`;
}


/* #3 */

let stopwatchInterval;
let ms = 0;
let sec = 0;
let min = 0;

function startStopwatch() {
    if (stopwatchInterval) return;

    stopwatchInterval = setInterval(() => {
        ms += 10;

        if (ms === 1000) {
            ms = 0;
            sec++;
        }

        if (sec === 60) {
            sec = 0;
            min++;
        }

        document.getElementById("stopwatch").innerText =
            `${pad(min)}:${pad(sec)}:${pad(ms / 10)}`;
    }, 10);
}

function stopStopwatch() {
    clearInterval(stopwatchInterval);
    stopwatchInterval = null;
}

function resetStopwatch() {
    stopStopwatch();
    ms = sec = min = 0;
    document.getElementById("stopwatch").innerText = "00:00:00";
}
