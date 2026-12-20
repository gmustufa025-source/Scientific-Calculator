let display = document.getElementById('result');
let history = document.getElementById('history');
let current = '';

function append(value) {
  if (current === '0' && value !== '.') {
    current = '';
  }
  current += value;
  // Display ke liye saaf dikhaye
  display.value = current
    .replaceAll('Math.sin(', 'sin(')
    .replaceAll('Math.cos(', 'cos(')
    .replaceAll('Math.tan(', 'tan(')
    .replaceAll('Math.sqrt(', '√(')
    .replaceAll('Math.PI', 'π')
    .replaceAll('Math.E', 'e')
    .replaceAll('*', '×')
    .replaceAll('/', '÷');
}

function clearAll() {
  current = '';
  display.value = '0';
  history.textContent = '';
}

function backspace() {
  current = current.slice(0, -1);
  display.value = current || '0';
  if (!current) display.value = '0';
}

function calculate() {
  if (!current) return;
  try {
    let expr = current.replaceAll('%', '/100');
    let ans = eval(expr);
    history.textContent = display.value + ' =';
    display.value = ans;
    current = String(ans);
  } catch (e) {
    display.value = 'Error';
    current = '';
  }
}

// Keyboard Support
document.addEventListener('keydown', (e) => {
  if ((e.key >= '0' && e.key <= '9') || ['+', '-', '*', '/', '.', '(', ')', '%'].includes(e.key)) {
    append(e.key);
  } else if (e.key === 'Enter' || e.key === '=') {
    calculate();
  } else if (e.key === 'Backspace') {
    backspace();
  } else if (e.key === 'Escape') {
    clearAll();
  }
});