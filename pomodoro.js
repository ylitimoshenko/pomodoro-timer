//------------------ VARIABLES-----------------
// Array to store completed pomodoro sessions
let completedSessions = [];

// Stores the interval ID for the timer
let timerInterval;

// Remaining time in seconds
let timeLeft = 0;

// Current completed work session counter
let currentSession = 0;

// Boolean to track if the timer is in work mode or break mode
let working = true;

//----------------- EVENT LISTENERS--------------

// Start button begins the pomodoro timer
document.getElementById("startBtn").addEventListener("click", startPomodoro);

// Reset button stops the timer and resets the application
document.getElementById("resetBtn").addEventListener("click", resetPomodoro);


// ----------------- FUNCTIONS------------------- 
// Function that starts the Pomodoro timer
function startPomodoro() {

     // Stop any existing timer to avoid multiple timers running
    clearInterval(timerInterval);

    // Disable start button while timer is running
    document.getElementById("startBtn").disabled = true;

    // Get user input values from the form
    let numberOfPomodoros = document.getElementById("pomodoros").value.trim();
    let workMinutes = document.getElementById("workTime").value.trim();
    let breakMinutes = document.getElementById("breakTime").value.trim();

    // ----------- INPUT VALIDATION --------------
    // Check if the user entered whole numbers only
    if (
        !/^\d+$/.test(numberOfPomodoros) ||
        !/^\d+$/.test(workMinutes) ||
        !/^\d+$/.test(breakMinutes)
    ) {
        alert("Please enter whole numbers only!");
        document.getElementById("startBtn").disabled = false;
        return;
    }

    // Convert validated input values to integers
    numberOfPomodoros = parseInt(numberOfPomodoros);
        if (numberOfPomodoros > 30) {
            alert("Maximum number of pomodoros is 30!");
            numberOfPomodoros = 30;
}

    currentSession = 0;
    completedSessions = [];

    createTomatoes(numberOfPomodoros);

    workMinutes = parseInt(workMinutes);
    breakMinutes = parseInt(breakMinutes);


         // Convert minutes to seconds for the timer countdown
        let workTime = workMinutes * 60;
        let breakTime = breakMinutes * 60;

        // -------------- TIMER INITIALIZATION ------------------
        // Set initial time to work session
        timeLeft = workTime;
 
        // Update status text
        document.getElementById("status").textContent = "Work session started";

        // ---------------- TIMER LOGIC ----------------------
    // Start countdown that runs every second
    timerInterval = setInterval(function () {
 
        // Decrease remaining time
        timeLeft--;
 
        // Convert seconds to minutes and seconds
        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;
 
        // Display formatted time on screen
        document.getElementById("timer").textContent =
            minutes + ":" + String(seconds).padStart(2, "0");
 
 
        // =------------------ SESSION SWITCHING ---------------------
        // When timer reaches zero
        if (timeLeft <= 0) {
 
            // If currently working → switch to break
            if (working === true) {
 
                // Save completed session
                completedSessions.push(currentSession);

                // Increase session counter
                currentSession++; 

                // animated tomato
                animateNextTomato(currentSession - 1);
 
                // Change state to break
                working = false;
                timeLeft = breakTime;
 
                // Update UI
                document.getElementById("status").textContent = "Break";
                document.body.style.backgroundColor = "#8fd694";
 
            } else {
 
                // If all pomodoro sessions are completed
                if (currentSession >= numberOfPomodoros) {
 
                    // Stop timer
                    clearInterval(timerInterval);
 
                    document.getElementById("status").textContent =
                        "All pomodoros finished";
 
                    // Enable start button again
                    document.getElementById("startBtn").disabled = false;
 
                } else {
 
                    // Start next work session
                    working = true;
                    timeLeft = workTime;
 
                    document.getElementById("status").textContent =
                        "Next work session";
 
                    document.body.style.backgroundColor = "#f5ecdd";
                }
            }
        }
 
    }, 1000);
}
 
 
// ---------------------RESET FUNCTION -----------------------
// Stops the timer and resets the application state
function resetPomodoro() {
 
    // Stop timer
    clearInterval(timerInterval);
 
    // Enable start button again
    document.getElementById("startBtn").disabled = false;
 
    // Reset session data
    currentSession = 0;
    completedSessions = [];
    working = true;
    timeLeft = 0;
 
    // Reset interface
    document.getElementById("timer").textContent = "00:00";
    document.getElementById("status").textContent = "Timer reset";
 
    document.body.style.backgroundColor = "#f5ecdd";
}
// Animate Tomatoes

function createTomatoes(numberOfPomodoros) {
    const row = document.getElementById("tomatoRow");
    row.innerHTML = "";

    for (let i = 0; i < numberOfPomodoros; i++) {
        const tomato = document.createElement("span");
        tomato.textContent = "🍅";
        tomato.classList.add("tomato");
        row.appendChild(tomato);
    }
}

function animateNextTomato(index) {
    const tomatoes = document.querySelectorAll(".tomato");

    if (index < tomatoes.length) {
        tomatoes[index].classList.add("done");
    }
}



