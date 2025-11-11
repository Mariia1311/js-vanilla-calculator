/**
 * *****************************************************************
 * ПРАКТИЧНА РОБОТА № 5: СТВОРЕННЯ КАЛЬКУЛЯТОРУ
 * * Файл: main.js
 * Реалізація логіки калькулятора за допомогою Vanilla JavaScript.
 * *****************************************************************
 */

// 1. Отримання елементів DOM
const display = document.querySelector('.calculator-display');
const buttons = document.querySelectorAll('button');

// 2. Змінні для стану калькулятора
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;

// 3. Функція для повного скидання стану калькулятора
function resetCalculator() {
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
    display.textContent = '0';
}

// 4. Функція для обробки введення цифр
function inputDigit(digit) {
    if (waitingForSecondOperand === true) {
        display.textContent = digit;
        waitingForSecondOperand = false;
    } else {
        const currentDisplay = display.textContent;
        if (currentDisplay === '0' || currentDisplay === 'Error') {
            display.textContent = digit;
        } else {
            display.textContent = currentDisplay + digit;
        }
    }
}

// 5. Функція для обробки введення десяткової коми
function inputDecimal(dot) {
    if (waitingForSecondOperand === true) {
        display.textContent = "0.";
        waitingForSecondOperand = false;
        return;
    }

    if (!display.textContent.includes(dot)) {
        display.textContent += dot;
    }
}

// 6. Функція для виконання обчислень
function calculate(first, second, op) {
    const num1 = parseFloat(first);
    const num2 = parseFloat(second);

    if (isNaN(num1) || isNaN(num2)) return second;

    let result;
    switch (op) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '?': // ? ВИПРАВЛЕННЯ: Множення (символ '?' з HTML)
            result = num1 * num2;
            break;
        case '?': // ? ВИПРАВЛЕННЯ: Ділення (символ '?' з HTML)
            if (num2 === 0) return 'Error';
            result = num1 / num2;
            break;
        default:
            return num2;
    }

    return parseFloat(result.toPrecision(15));
}

// 7. Функція для обробки операторів (+, -, ?, ?, =)
function handleOperator(nextOperator) {
    const inputValue = display.textContent;
    const value = parseFloat(inputValue);

    if (firstOperand === null && !isNaN(value)) {
        firstOperand = value;
    }
    else if (operator) {
        const result = calculate(firstOperand, inputValue, operator);

        if (result === 'Error') {
            display.textContent = 'Error';
            firstOperand = null;
            operator = null;
            waitingForSecondOperand = false;
            return;
        }

        firstOperand = result;
        display.textContent = String(result);
    }

    if (nextOperator !== '=') {
        waitingForSecondOperand = true;
        operator = nextOperator;
    } else {
        operator = null;
        waitingForSecondOperand = false;
    }
}

// 8. Додавання обробника подій до всіх кнопок
buttons.forEach(button => {
    button.addEventListener('click', (event) => {
        const target = event.target;
        const value = target.dataset.value || target.textContent;

        // Обробка операторів (+, -, ?, ?, =)
        if (target.classList.contains('operator') || target.classList.contains('equals')) {
            handleOperator(value);
            return;
        }

        // Обробка десяткової коми
        if (target.classList.contains('decimal')) {
            inputDecimal('.');
            return;
        }

        // Обробка кнопки очищення (C)
        if (target.classList.contains('clear')) {
            resetCalculator();
            return;
        }

        // Обробка цифр
        if (target.classList.contains('number')) {
            if (display.textContent === 'Error') {
                resetCalculator();
            }
            inputDigit(value);
        }
    });
});

// Початкове налаштування дисплея
resetCalculator();