document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.btn');
    const clearButton = document.getElementById('clear');
    const deleteButton = document.getElementById('delete');
    const equalsButton = document.getElementById('equals');

    let currentInput = '0';
    let operator = null;
    let previousInput = '';
    let shouldResetDisplay = false;

    // Function to update the display
    const updateDisplay = () => {
        display.textContent = currentInput;
    };

    // Handles number and decimal clicks
    const handleNumberClick = (value) => {
        if (currentInput === '0' || shouldResetDisplay) {
            currentInput = value;
            shouldResetDisplay = false;
        } else {
            currentInput += value;
        }
    };

    // Handles operator clicks (+, -, *, /)
    const handleOperatorClick = (value) => {
        if (operator !== null && !shouldResetDisplay) {
            calculate();
        }
        previousInput = currentInput;
        operator = value;
        shouldResetDisplay = true;
    };
    
    // Core calculation logic
    const calculate = () => {
        if (operator === null || shouldResetDisplay) return;
        
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        let result = 0;
        switch (operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    alert("Cannot divide by zero!");
                    clearAll();
                    return;
                }
                result = prev / current;
                break;
            case '%':
                result = prev % current;
                break;
        }
        
        currentInput = result.toString();
        operator = null;
        previousInput = '';
    };

    // Function to clear everything
    const clearAll = () => {
        currentInput = '0';
        operator = null;
        previousInput = '';
        updateDisplay();
    };

    // Function to delete the last character
    const deleteLast = () => {
        currentInput = currentInput.slice(0, -1);
        if (currentInput === '') {
            currentInput = '0';
        }
    };

    // Event Listeners
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.dataset.value;
            if (button.classList.contains('operator')) {
                handleOperatorClick(value);
            } else if (!button.classList.contains('equals')) {
                handleNumberClick(value);
            }
            updateDisplay();
        });
    });

    clearButton.addEventListener('click', clearAll);
    deleteButton.addEventListener('click', () => {
        deleteLast();
        updateDisplay();
    });
    equalsButton.addEventListener('click', () => {
        calculate();
        updateDisplay();
    });

    // Bonus: Keyboard Support [cite: 30]
    document.addEventListener('keydown', (e) => {
        if (e.key >= 0 && e.key <= 9 || e.key === '.') {
            handleNumberClick(e.key);
        } else if (['+', '-', '*', '/', '%'].includes(e.key)) {
            handleOperatorClick(e.key);
        } else if (e.key === 'Enter' || e.key === '=') {
            e.preventDefault(); // Prevents default form submission
            calculate();
        } else if (e.key === 'Backspace') {
            deleteLast();
        } else if (e.key === 'Escape') {
            clearAll();
        }
        updateDisplay();
    });

    updateDisplay(); // Initial display update
});