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
    //if number is greater than 14 digits then display the scientific notation
    if (value.length <= 14) {
        display.textContent = value;
    } else {
        display.textContent = Number(value).toExponential(6);
    }
}

function clearDisplayValue() {
    display.textContent = '';
}

function getButtonValue(event) {
    return event.target.textContent;
}

function appendDisplayValue(value) {
    //only append if display value is not greater than 14 digits to prevent overflow
    if(getDisplayValue().length < 14) {
        setDisplayValue(getDisplayValue() + String(value));
    }
}

//operation functions

function operate() {
    //first parse the string from the display
    displayString = getDisplayValue();
    //if string contains an e then it's using scientific notation 
    displayArray = displayString.split(/(\+|−|×|÷)/);
    //initialise parameters
    let firstNum = Number(displayArray[0]);
    let operator = displayArray[1];
    let secondNum = Number(displayArray[2]);
    //run operation
    let answer = equals(firstNum, secondNum, operator);
    //display answer
    setDisplayValue(String(answer));
}

//for each number button add an event listener that gets its value on click
const numberButtons = document.querySelectorAll('button.number');
numberButtons.forEach(button => button.addEventListener('click', (event) => {
    appendDisplayValue(getButtonValue(event));
}));

//for each operator button add an event listener that gets its value on click or operates if one
//exists already
const operatorButtons = document.querySelectorAll('button.operator');
operatorButtons.forEach(button => button.addEventListener('click', (event) => {
    //if an operator already exists in the display, operate first then add to display
    if (getDisplayValue().search(/\+|−|×|÷/) !== -1) operate();
    appendDisplayValue(getButtonValue(event));
}))

//add event listener to execute the equation when equals is pressed
const equalsButton = document.querySelector('button.equals');
equalsButton.addEventListener('click', operate);

//add event listener to AC button to clear display
const clearButton = document.querySelector('button.clear');
clearButton.addEventListener('click', () => clearDisplayValue());

