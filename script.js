const number = document.getElementById("num");
const increase = document.getElementById("increase");
const decrease = document.getElementById("decrease");
const reset = document.getElementById("reset");

// making a function that can update color
function updateColor() {
    const result = parseInt(number.textContent);
    if (result > 0) {
        number.style.color = "green";
    }

    else if (result < 0) {
        number.style.color = "red";
    }
    else {
        number.style.color = "black";
    }
}


increase.addEventListener("click", () => {
    number.textContent = parseInt(number.textContent) + 1;
    updateColor();
});

decrease.addEventListener("click", () => {
    number.textContent = parseInt(number.textContent) - 1;
    updateColor();
});

reset.addEventListener("click", () => {
    number.textContent = 0;
    updateColor();
});

