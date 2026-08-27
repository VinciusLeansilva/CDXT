const display = document.getElementById('display');

function appendChar(char) {
    if (display.innerText === '0' && char !== '.') {
        display.innerText = char;
    } else {
        display.innerText += char;
    }
}

function appendFunc(func) {
    if (display.innerText === '0') {
        display.innerText = func;
    } else {
        display.innerText += func;
    }
}

function clearDisplay() {
    display.innerText = '0';
}

function deleteLast() {
    if (display.innerText.length > 1 && display.innerText !== 'Erro') {
        display.innerText = display.innerText.slice(0, -1);
    } else {
        display.innerText = '0';
    }
}

function calculate() {
    try {
        let expr = display.innerText;
        
        expr = expr.replace(/×/g, '*');
        expr = expr.replace(/÷/g, '/');
        expr = expr.replace(/π/g, 'Math.PI');
        expr = expr.replace(/e/g, 'Math.E');
        expr = expr.replace(/sin\(/g, 'Math.sin(');
        expr = expr.replace(/cos\(/g, 'Math.cos(');
        expr = expr.replace(/tan\(/g, 'Math.tan(');
        expr = expr.replace(/log\(/g, 'Math.log10(');
        expr = expr.replace(/ln\(/g, 'Math.log(');
        expr = expr.replace(/√\(/g, 'Math.sqrt(');
        expr = expr.replace(/\^/g, '**');

        let result = eval(expr);
        display.innerText = Math.round(result * 100000000) / 100000000;
    } catch (error) {
        display.innerText = 'Erro';
        setTimeout(clearDisplay, 1500);
    }
}

// Suporte ao teclado
document.addEventListener('keydown', function(event) {
    const key = event.key;

    if (/[0-9()]/.test(key)) {
        appendChar(key);
    } 
    else if (key === '+') appendChar('+');
    else if (key === '-') appendChar('-');
    else if (key === '*' || key === 'x' || key === 'X') appendChar('×');
    else if (key === '/') appendChar('÷');
    else if (key === '^') appendChar('^');
    else if (key === '.' || key === ',') appendChar('.');
    else if (key === 'p' || key === 'P') appendChar('π');
    else if (key === 'e' || key === 'E') appendChar('e');
    else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    }
    else if (key === 'Escape') {
        clearDisplay();
    }
    else if (key === 'Backspace') {
        deleteLast();
    }
});