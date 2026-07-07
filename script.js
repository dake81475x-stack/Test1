const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');

let previousValue = null;
let currentValue = '0';
let pendingOperator = null;
let waitingForNewInput = false;

function updateDisplay() {
  resultEl.textContent = currentValue;
  expressionEl.textContent = previousValue !== null
    ? `${formatNumber(previousValue)} ${operatorSymbol(pendingOperator)}`
    : '';
}

function operatorSymbol(op) {
  return { '+': '+', '-': '−', '*': '×', '/': '÷', '%': '%' }[op] || '';
}

function formatNumber(num) {
  return Number(num.toFixed(10)).toString();
}

function inputDigit(digit) {
  if (waitingForNewInput) {
    currentValue = digit === '.' ? '0.' : digit;
    waitingForNewInput = false;
    return;
  }
  if (digit === '.' && currentValue.includes('.')) return;
  currentValue = currentValue === '0' && digit !== '.' ? digit : currentValue + digit;
}

function compute(a, b, op) {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b === 0 ? NaN : a / b;
    case '%': return a % b;
    default: return b;
  }
}

function setOperator(op) {
  if (pendingOperator && previousValue !== null && !waitingForNewInput) {
    previousValue = compute(previousValue, parseFloat(currentValue), pendingOperator);
    currentValue = formatNumber(previousValue);
  } else {
    previousValue = parseFloat(currentValue);
  }
  pendingOperator = op;
  waitingForNewInput = true;
}

function evaluate() {
  if (pendingOperator === null || previousValue === null) return;
  const result = compute(previousValue, parseFloat(currentValue), pendingOperator);
  currentValue = Number.isNaN(result) ? 'Error' : formatNumber(result);
  previousValue = null;
  pendingOperator = null;
  waitingForNewInput = true;
}

function clearAll() {
  currentValue = '0';
  previousValue = null;
  pendingOperator = null;
  waitingForNewInput = false;
}

function deleteLast() {
  currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : '0';
}

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const { value, action } = btn.dataset;

    if (action === 'clear') {
      clearAll();
    } else if (action === 'delete') {
      deleteLast();
    } else if (action === 'equals') {
      evaluate();
    } else if (['+', '-', '*', '/', '%'].includes(value)) {
      setOperator(value);
    } else {
      inputDigit(value);
    }

    updateDisplay();
  });
});

document.addEventListener('keydown', (e) => {
  if (/[0-9.]/.test(e.key)) inputDigit(e.key);
  else if (['+', '-', '*', '/', '%'].includes(e.key)) setOperator(e.key);
  else if (e.key === 'Enter' || e.key === '=') evaluate();
  else if (e.key === 'Backspace') deleteLast();
  else if (e.key === 'Escape') clearAll();
  else return;

  updateDisplay();
});

updateDisplay();
