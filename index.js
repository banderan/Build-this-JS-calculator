const display = document.getElementById('display');

function appendToDisplay(value) {
    display.value += value;
}
function setOperator(operator) {
    display.value += operator;
}

function clearDisplay() {
    display.value = '';
}
function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch (e) {
        display.value = 'Error';
    }
}