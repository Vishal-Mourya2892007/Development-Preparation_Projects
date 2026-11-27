let currentNumber = "";
let previousNumber = "";
let operation = null;

const previousDisplay = document.getElementById("previous");
const currentDisplay = document.getElementById("current");

//ADD NUMBER
function appendNumber(number){
    if(number === "." && currentNumber.includes(".")){
        return;
    }
    if(number === "." && currentNumber === ""){
        currentNumber = "0";
    }
    currentNumber = currentNumber + number;
    updateDisplay();
}

// OPERATION
function chooseOperation(operator){
    if(currentNumber === ""){
        return;
    }
    if(previousNumber !== ""){
        calculate();
    }
    operation = operator;
    previousNumber = currentNumber;
    currentNumber = "";
    updateDisplay();
}

//CALCULATION
function calculate() {

    if (previousNumber === "" || currentNumber === "" || !operation) {
        return;
    }

    let previous = Number(previousNumber);
    let current = Number(currentNumber);

    let result;

    switch (operation) {

        case "+":
            result = previous + current;
            break;

        case "-":
            result = previous - current;
            break;

        case "*":
            result = previous * current;
            break;

        case "/":
            if (current === 0) {
                currentNumber = "Error";
                previousNumber = "";
                operation = null;
                updateDisplay();
                return;
            }
            result = previous / current;
            break;

        case "%":
            result = previous % current;
            break;
    }

    currentNumber = result.toString();
    previousNumber = "";
    operation = null;
    updateDisplay();
}

// CLEAR
function clearDisplay(){
    currentNumber = "";
    previousNumber = "";
    operation = null;
    updateDisplay();
}

// DELETE
function deleteNumber(){
    currentNumber = currentNumber.slice(0, -1);
    updateDisplay();
}

//DISPLAY
function updateDisplay(){
    currentDisplay.textContent = currentNumber ? currentNumber : "0";
    if(previousNumber && operation){
        let symbol = operation;
        if(operation === "*")symbol = "x";
        if(operation === "/")symbol = "÷";
        previousDisplay.textContent =`${previousNumber} ${symbol}`;
    }else{
        previousDisplay.textContent = "";
    }

}