"use strict";

// Không dùng eval(): phân tích biểu thức bằng bộ tách từ + đệ quy xuống
const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const keypadEl = document.getElementById("keypad");

let expression = "";
let justEvaluated = false;

// Tách chuỗi thành mảng token: số hoặc toán tử + - * / % ( )
function tokenize(input) {
  const tokens = [];
  let i = 0;

  while (i < input.length) {
    const char = input[i];

    if (/\s/.test(char)) {
      i++;
      continue;
    }

    if (/[0-9.]/.test(char)) {
      let numberText = "";
      while (i < input.length && /[0-9.]/.test(input[i])) {
        numberText += input[i];
        i++;
      }
      if ((numberText.match(/\./g) || []).length > 1) {
        throw new Error("Số không hợp lệ");
      }
      tokens.push({ type: "number", value: Number(numberText) });
    } else if ("+-*/%()".includes(char)) {
      tokens.push({ type: "operator", value: char });
      i++;
    } else {
      throw new Error("Ký tự không hợp lệ");
    }
  }

  return tokens;
}

let tokens = [];
let position = 0;

function parseExpression() {
  let value = parseTerm();

  while (position < tokens.length && (tokens[position].value === "+" || tokens[position].value === "-")) {
    const operator = tokens[position++].value;
    const right = parseTerm();
    value = operator === "+" ? value + right : value - right;
  }

  return value;
}

function parseTerm() {
  let value = parseFactor();

  while (position < tokens.length && "*/%".includes(tokens[position].value)) {
    const operator = tokens[position++].value;
    const right = parseFactor();

    if ((operator === "/" || operator === "%") && right === 0) {
      throw new Error("Chia cho 0");
    }

    if (operator === "*") value *= right;
    else if (operator === "/") value /= right;
    else value %= right;
  }

  return value;
}

function parseFactor() {
  const token = tokens[position];

  if (!token) throw new Error("Biểu thức chưa đầy đủ");

  if (token.type === "number") {
    position++;
    return token.value;
  }

  if (token.value === "(") {
    position++;
    const value = parseExpression();
    if (!tokens[position] || tokens[position].value !== ")") {
      throw new Error("Thiếu dấu )");
    }
    position++;
    return value;
  }

  if (token.value === "+" || token.value === "-") {
    position++;
    const value = parseFactor();
    return token.value === "-" ? -value : value;
  }

  throw new Error("Biểu thức không hợp lệ");
}

function evaluate(input) {
  if (input.trim() === "") return 0;

  tokens = tokenize(input);
  position = 0;
  const value = parseExpression();

  if (position !== tokens.length) throw new Error("Biểu thức không hợp lệ");
  if (!Number.isFinite(value)) throw new Error("Kết quả không xác định");

  return Math.round(value * 1e10) / 1e10;
}

// Quy đổi ký hiệu hiển thị sang ký hiệu toán học
function toMathText(text) {
  return text.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
}

// Đổi dấu của số cuối cùng trong biểu thức
function toggleLastSign() {
  const match = expression.match(/(\d+(?:\.\d+)?)$/);
  if (match) {
    const start = expression.length - match[0].length;
    const prefix = expression.slice(0, start);
    const beforeNumber = prefix.slice(-1);
    if (beforeNumber === "-") {
      expression = prefix.slice(0, -1) + match[0];
    } else if (beforeNumber === "+" || beforeNumber === "*" || beforeNumber === "/" || beforeNumber === "%" || beforeNumber === "(" || prefix === "") {
      expression = prefix + "-" + match[0];
    }
  } else {
    expression += "-";
  }
}

function render(isFinal) {
  expressionEl.textContent = isFinal ? expression + " =" : (expression || "0");

  try {
    resultEl.textContent = evaluate(toMathText(expression));
  } catch (error) {
    resultEl.textContent = isFinal ? error.message : "0";
  }
}

function appendValue(value) {
  if (justEvaluated) {
    expression = "";
    justEvaluated = false;
  }

  const lastChar = expression.slice(-1);

  // Tránh nhập hai dấu thập phân trong cùng một số
  if (value === "." && /(\d*\.\d*)$/.test(expression)) return;
  if (value === "." && (expression === "" || "+−×÷%(".includes(lastChar))) {
    expression += "0.";
  } else {
    expression += value;
  }

  render(false);
}

keypadEl.addEventListener("click", function (event) {
  const button = event.target.closest("button.key");
  if (!button) return;

  const value = button.dataset.value;
  const action = button.dataset.action;

  if (value !== undefined) {
    appendValue(value);
    return;
  }

  if (action === "clear") {
    expression = "";
    justEvaluated = false;
    render(false);
  } else if (action === "backspace") {
    if (justEvaluated) justEvaluated = false;
    expression = expression.slice(0, -1);
    render(false);
  } else if (action === "sign") {
    if (justEvaluated) justEvaluated = false;
    toggleLastSign();
    render(false);
  } else if (action === "equals") {
    try {
      const answer = evaluate(toMathText(expression));
      expression = String(answer);
      resultEl.textContent = answer;
      expressionEl.textContent = "= " + answer;
      justEvaluated = true;
    } catch (error) {
      expressionEl.textContent = expression + " =";
      resultEl.textContent = error.message;
      justEvaluated = false;
    }
  }
});

// Hỗ trợ gõ phím trên bàn phím máy tính
document.addEventListener("keydown", function (event) {
  const key = event.key;
  const mapping = {
    "+": "+", "-": "−", "*": "×", "/": "÷", "%": "%",
    "(": "(", ")": ")", ".": ".", "Enter": "=", "Backspace": "backspace",
    "Escape": "clear", "Delete": "clear"
  };

  if (/^[0-9]$/.test(key)) {
    appendValue(key);
  } else if (mapping[key] === "=") {
    keypadEl.querySelector('[data-action="equals"]').click();
  } else if (mapping[key] === "backspace" || mapping[key] === "clear") {
    keypadEl.querySelector('[data-action="' + mapping[key] + '"]').click();
  } else if (mapping[key]) {
    appendValue(mapping[key]);
  }
});

render(false);
