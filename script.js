//calculator functions
function add(firstNum, secondNum) {
    return firstNum + secondNum;
}

function subtract(firstNum, secondNum) {
    return firstNum - secondNum;
}

function multiply(firstNum, secondNum) {
    return firstNum * secondNum;
}

function divide(firstNum, secondNum) {
    return firstNum / secondNum;
}

//display functions

function getDisplayValue() {
    const display = document.querySelector('.display');
    return String(display.textContent);
}

function setDisplayValue(value) {
    const display = document.querySelector('.display');
    display.textContent = String(value);
}

function getButtonValue(event) {
    return event.target.textContent;
}

//for each number button add an event listerner that gets its value on click
const numberButtons = document.querySelectorAll('button.number');
numberButtons.forEach(button => button.addEventListener('click', (event) => {
    setDisplayValue(getDisplayValue() + getButtonValue(event));
}));

let firstNum;
let secondNum;
let operator;
