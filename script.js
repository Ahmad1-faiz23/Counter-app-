let count = 0;

function updateDisplay() {
    let countElement = document.getElementById("count");
    countElement.innerText = count;

    if (count < 0) {
        countElement.classList.add("red");
        countElement.classList.remove("green");
    } else {
        countElement.classList.add("green");
        countElement.classList.remove("red");
    }
}

// Fixed arrow function syntax
document.getElementById("increaseBtn").addEventListener("click", () => {
    count++;
    updateDisplay();
});

document.getElementById("decreaseBtn").addEventListener("click", () => {
    count--;
    updateDisplay();
});

document.getElementById("resetBtn").addEventListener("click", () => {
    count = 0;
    updateDisplay();
});

// Initial display
updateDisplay();
