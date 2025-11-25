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

function equals(firstNum, secondNum, operator) {
    switch(operator) {
        case '+':
            return add(firstNum, secondNum);
        case '−':
            return subtract(firstNum, secondNum);
        case '×':
            return multiply(firstNum, secondNum);
        case '÷':
            return divide(firstNum, secondNum);
    }
}

//display functions
const display = document.querySelector('.display');

function getDisplayValue() { 
    return String(display.textContent);
}

function setDisplayValue(value) {
    display.textContent = String(value);
}

function clearDisplayValue() {
    display.textContent = '';
}

function getButtonValue(event) {
    return event.target.textContent;
}

//for each operator or number button add an event listerner that gets its value on click
const normalButtons = document.querySelectorAll('button.number, button.operator');
normalButtons.forEach(button => button.addEventListener('click', (event) => {
    setDisplayValue(getDisplayValue() + getButtonValue(event));
}));

//add event listener to execute the equation when equals is pressed
const equalsButton = document.querySelector('button.equals');
equalsButton.addEventListener('click', () => {
    //first parse the string from the display
    displayString = getDisplayValue();
    displayArray = displayString.split(/(\+|−|×|÷)/);
    //initialise parameters
    let firstNum = Number(displayArray[0]);
    let operator = displayArray[1];
    let secondNum = Number(displayArray[2]);
    //run operation
    let answer = equals(firstNum, secondNum, operator);
    //display answer
    setDisplayValue(String(answer));
})

//add event listener to AC button to clear display
const clearButton = document.querySelector('button.clear');
clearButton.addEventListener('click', () => clearDisplayValue());

