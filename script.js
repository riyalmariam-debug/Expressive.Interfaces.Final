// Remember which scene is open and what the visitor has done.
let currentScene = 0;
let pressure = 0;
let previousX = 0;
let previousY = 0;
let previousTime = 0;
let holding = false;
let holdStarted = 0;
let holdTimer;
let foundTime = false;
let foundNeeds = false;
let foundPace = false;
let phraseCount = 0;
let chosenWord = "";
let motionReduced = false;

let scenes = document.getElementsByClassName("scene");
let sceneNames = ["Arrival", "Pressure", "Pause", "Reveal", "Choose", "Release"];
let backButton = document.getElementById("back");
let pressureSlider = document.getElementById("pressureInput");
let holdButton = document.getElementById("holdButton");
let holdProgress = document.getElementById("holdProgress");
let holdSeconds = document.getElementById("holdSeconds");
let holdLabel = document.getElementById("holdLabel");
let holdStatus = document.getElementById("holdStatus");
let revealField = document.getElementById("revealField");
let spotlight = document.getElementById("spotlight");
let timePhrase = document.getElementById("timePhrase");
let needsPhrase = document.getElementById("needsPhrase");
let pacePhrase = document.getElementById("pacePhrase");
let revealNext = document.getElementById("leaveReveal");
let clarityButton = document.getElementById("clarityButton");
let spaceButton = document.getElementById("spaceButton");
let belongingButton = document.getElementById("belongingButton");
let freedomButton = document.getElementById("freedomButton");
let finishButton = document.getElementById("finish");
let motionButton = document.getElementById("motionToggle");
let helpButton = document.getElementById("helpButton");
let helpPanel = document.getElementById("helpPanel");

// Hide the other scenes, then show the one we want.
function showScene(number) {
    if (number < 0 || number > 5) {
        return;
    }

    stopHold();
    currentScene = number;
    previousTime = 0;

    for (let i = 0; i < scenes.length; i++) {
        scenes[i].hidden = true;
        scenes[i].classList.remove("active");
    }

    scenes[number].hidden = false;
    scenes[number].classList.add("active");

    if (number === 0) {
        backButton.hidden = true;
    } else {
        backButton.hidden = false;
    }

    if (number === 1) {
        pressure = 0;
        updatePressure();
    }

    document.getElementById("stageLabel").textContent = sceneNames[number] + " · " + (number + 1) + " of 6";
    document.getElementById("sceneAnnouncement").textContent = sceneNames[number] + ", moment " + (number + 1) + " of 6.";
    document.getElementById("title-" + number).focus();
    window.scrollTo(0, 0);
}

function enterExperience() {
    showScene(1);
}

function leavePressure() {
    showScene(2);
}

function previousScene() {
    showScene(currentScene - 1);
}

// The slider and pointer both change the same pressure number.
function updatePressure() {
    if (pressure > 100) {
        pressure = 100;
    }
    if (pressure < 0) {
        pressure = 0;
    }

    let pressureWords = document.getElementsByClassName("pressure-word");

    for (let i = 0; i < pressureWords.length; i++) {
        pressureWords[i].style.opacity = 0.18 + pressure / 100 * 0.55;
        pressureWords[i].style.animationDuration = (10 - pressure / 100 * 7) + "s";
    }
    pressureSlider.value = Math.round(pressure);
    document.getElementById("pressureValue").textContent = Math.round(pressure) + "%";
    document.getElementById("pressureMeter").style.width = pressure + "%";
}

function useSlider() {
    pressure = Number(pressureSlider.value);
    updatePressure();
}

function moveThroughPressure(event) {
    if (currentScene !== 1) {
        return;
    }
    if (event.target.tagName === "INPUT" || event.target.tagName === "BUTTON") {
        previousTime = 0;
        return;
    }

    let now = Date.now();

    if (previousTime !== 0) {
        let distanceX = Math.abs(event.clientX - previousX);
        let distanceY = Math.abs(event.clientY - previousY);
        let elapsed = now - previousTime;

        if (elapsed < 16) {
            elapsed = 16;
        }

        let increase = (distanceX + distanceY) / elapsed * 7;
        if (increase > 16) {
            increase = 16;
        }
        pressure = pressure + increase;
        updatePressure();
    }

    previousX = event.clientX;
    previousY = event.clientY;
    previousTime = now;
}

// Check the elapsed time every 50 milliseconds while the circle is held.
function startHold() {
    if (currentScene !== 2 || holding === true) {
        return;
    }

    holding = true;
    holdStarted = Date.now();
    holdLabel.textContent = "Stay here";
    holdStatus.textContent = "A moment for yourself.";
    holdTimer = setInterval(updateHold, 50);
}

function updateHold() {
    let seconds = (Date.now() - holdStarted) / 1000;

    if (seconds > 3) {
        seconds = 3;
    }

    // The SVG circle has a circumference of about 622 pixels.
    holdProgress.style.strokeDashoffset = 622.04 * (1 - seconds / 3);
    holdSeconds.textContent = seconds.toFixed(1) + " / 3 seconds";

    if (seconds >= 3) {
        showScene(3);
    }
}

function stopHold() {
    clearInterval(holdTimer);
    holding = false;
    holdProgress.style.strokeDashoffset = 622.04;
    holdLabel.textContent = "Hold here";
    holdSeconds.textContent = "0.0 / 3 seconds";
}

function pressCircle(event) {
    if (event.button === 0 && event.isPrimary === true) {
        event.preventDefault();
        startHold();
    }
}

function releaseCircle() {
    if (holding === true) {
        stopHold();
        holdStatus.textContent = "Released. Try again, or continue without holding.";
    }
}

function holdWithKeyboard(event) {
    if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        if (event.repeat === false) {
            startHold();
        }
    }
}

function releaseKeyboard(event) {
    if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        releaseCircle();
    }
}

function checkVisibility() {
    if (document.hidden === true) {
        releaseCircle();
    }
}

function skipHold() {
    showScene(3);
}

// A Boolean stops the same phrase from being counted twice.
function revealPhrase(button) {
    if (currentScene !== 3) {
        return;
    }

    if (button === timePhrase && foundTime === false) {
        foundTime = true;
        phraseCount = phraseCount + 1;
    } else if (button === needsPhrase && foundNeeds === false) {
        foundNeeds = true;
        phraseCount = phraseCount + 1;
    } else if (button === pacePhrase && foundPace === false) {
        foundPace = true;
        phraseCount = phraseCount + 1;
    }

    button.classList.add("discovered");
    button.setAttribute("aria-label", button.textContent);
    document.getElementById("discoveryStatus").textContent = phraseCount + " of 3 phrases uncovered";

    if (phraseCount === 3) {
        revealNext.disabled = false;
    }
}

function revealTime() {
    revealPhrase(timePhrase);
}

function revealNeeds() {
    revealPhrase(needsPhrase);
}

function revealPace() {
    revealPhrase(pacePhrase);
}

function checkNearPhrase(button, event) {
    let box = button.getBoundingClientRect();

    if (event.clientX >= box.left - 35 && event.clientX <= box.right + 35 &&
        event.clientY >= box.top - 35 && event.clientY <= box.bottom + 35) {
        revealPhrase(button);
    }
}

function moveLight(event) {
    if (currentScene !== 3) {
        return;
    }

    let box = revealField.getBoundingClientRect();
    spotlight.style.left = (event.clientX - box.left) + "px";
    spotlight.style.top = (event.clientY - box.top) + "px";

    checkNearPhrase(timePhrase, event);
    checkNearPhrase(needsPhrase, event);
    checkNearPhrase(pacePhrase, event);
}

function leaveReveal() {
    if (phraseCount === 3) {
        showScene(4);
    }
}

// Clear the old selection before highlighting the new one.
function chooseWord(word, button) {
    chosenWord = word;
    clarityButton.setAttribute("aria-pressed", "false");
    spaceButton.setAttribute("aria-pressed", "false");
    belongingButton.setAttribute("aria-pressed", "false");
    freedomButton.setAttribute("aria-pressed", "false");
    clarityButton.classList.remove("selected");
    spaceButton.classList.remove("selected");
    belongingButton.classList.remove("selected");
    freedomButton.classList.remove("selected");
    button.classList.add("selected");
    button.setAttribute("aria-pressed", "true");
    document.getElementById("choiceStatus").textContent = "You chose " + word + ". You can change it before moving on.";
    finishButton.disabled = false;
}

function chooseClarity() {
    chooseWord("clarity", clarityButton);
}

function chooseSpace() {
    chooseWord("space", spaceButton);
}

function chooseBelonging() {
    chooseWord("belonging", belongingButton);
}

function chooseFreedom() {
    chooseWord("freedom", freedomButton);
}

function finishExperience() {
    if (chosenWord === "") {
        return;
    }

    let message = "";

    if (chosenWord === "clarity") {
        message = "You can take time to understand what matters before deciding where to go.";
    } else if (chosenWord === "space") {
        message = "You can leave room to breathe. A meaningful next step does not have to fill every silence.";
    } else if (chosenWord === "belonging") {
        message = "You can move toward people and places where you feel able to be yourself.";
    } else if (chosenWord === "freedom") {
        message = "You can choose a direction that feels like yours, even when it looks different from everyone else’s.";
    }

    document.getElementById("finalWord").textContent = chosenWord + ".";
    document.getElementById("finalMessage").textContent = message;
    document.getElementById("journeyReceipt").textContent = "You made room for a pause, uncovered " + phraseCount + " thoughts, and chose " + chosenWord + ".";
    showScene(5);
}

function restartExperience() {
    pressure = 0;
    previousTime = 0;
    foundTime = false;
    foundNeeds = false;
    foundPace = false;
    phraseCount = 0;
    chosenWord = "";

    timePhrase.classList.remove("discovered");
    needsPhrase.classList.remove("discovered");
    pacePhrase.classList.remove("discovered");
    timePhrase.setAttribute("aria-label", "Reveal the first phrase");
    needsPhrase.setAttribute("aria-label", "Reveal the second phrase");
    pacePhrase.setAttribute("aria-label", "Reveal the third phrase");
    document.getElementById("discoveryStatus").textContent = "0 of 3 phrases uncovered";
    revealNext.disabled = true;

    clarityButton.setAttribute("aria-pressed", "false");
    spaceButton.setAttribute("aria-pressed", "false");
    belongingButton.setAttribute("aria-pressed", "false");
    freedomButton.setAttribute("aria-pressed", "false");
    clarityButton.classList.remove("selected");
    spaceButton.classList.remove("selected");
    belongingButton.classList.remove("selected");
    freedomButton.classList.remove("selected");
    document.getElementById("choiceStatus").textContent = "Choose the word that feels right for you.";
    finishButton.disabled = true;
    holdStatus.textContent = "Release whenever you want. There is no penalty.";
    spotlight.style.left = "50%";
    spotlight.style.top = "50%";

    updatePressure();
    showScene(0);
}

function updateMotion() {
    if (motionReduced === true) {
        document.body.classList.add("reduced");
        motionButton.textContent = "Motion reduced";
        motionButton.setAttribute("aria-pressed", "true");
    } else {
        document.body.classList.remove("reduced");
        motionButton.textContent = "Reduce motion";
        motionButton.setAttribute("aria-pressed", "false");
    }
}

function toggleMotion() {
    if (motionReduced === true) {
        motionReduced = false;
    } else {
        motionReduced = true;
    }
    updateMotion();
}

function openHelp() {
    if (helpPanel.hidden === true) {
        helpPanel.hidden = false;
        helpButton.setAttribute("aria-expanded", "true");
        document.getElementById("closeHelp").focus();
    } else {
        closeHelp();
    }
}

function closeHelp() {
    helpPanel.hidden = true;
    helpButton.setAttribute("aria-expanded", "false");
    helpButton.focus();
}

function escapeHelp(event) {
    if (event.key === "Escape" && helpPanel.hidden === false) {
        closeHelp();
    }
}

// Connect each button or input to its function.
document.getElementById("enter").addEventListener("click", enterExperience);
document.getElementById("leavePressure").addEventListener("click", leavePressure);
backButton.addEventListener("click", previousScene);
pressureSlider.addEventListener("input", useSlider);
document.getElementById("scene-1").addEventListener("pointermove", moveThroughPressure);

holdButton.addEventListener("pointerdown", pressCircle);
document.addEventListener("pointerup", releaseCircle);
document.addEventListener("pointercancel", releaseCircle);
holdButton.addEventListener("keydown", holdWithKeyboard);
holdButton.addEventListener("keyup", releaseKeyboard);
holdButton.addEventListener("blur", releaseCircle);
window.addEventListener("blur", releaseCircle);
document.addEventListener("visibilitychange", checkVisibility);
document.getElementById("skipHold").addEventListener("click", skipHold);

timePhrase.addEventListener("click", revealTime);
timePhrase.addEventListener("focus", revealTime);
needsPhrase.addEventListener("click", revealNeeds);
needsPhrase.addEventListener("focus", revealNeeds);
pacePhrase.addEventListener("click", revealPace);
pacePhrase.addEventListener("focus", revealPace);
revealField.addEventListener("pointermove", moveLight);
revealField.addEventListener("pointerdown", moveLight);
revealNext.addEventListener("click", leaveReveal);

clarityButton.addEventListener("click", chooseClarity);
spaceButton.addEventListener("click", chooseSpace);
belongingButton.addEventListener("click", chooseBelonging);
freedomButton.addEventListener("click", chooseFreedom);
finishButton.addEventListener("click", finishExperience);
document.getElementById("restart").addEventListener("click", restartExperience);
motionButton.addEventListener("click", toggleMotion);
helpButton.addEventListener("click", openHelp);
document.getElementById("closeHelp").addEventListener("click", closeHelp);
document.addEventListener("keydown", escapeHelp);
