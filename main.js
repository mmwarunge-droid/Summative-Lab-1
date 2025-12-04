let historyList = [];

function calculate() {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  const op = document.getElementById("operation").value;

  if (isNaN(n1) || isNaN(n2)) {
    alert("Please enter both numbers.");
    return;
  }

  let result;

  switch (op) {
    case "+": result = n1 + n2; break;
    case "-": result = n1 - n2; break;
    case "*": result = n1 * n2; break;
    case "/":
      if (n2 === 0) {
        alert("Cannot divide by zero.");
        return;
      }
      result = n1 / n2;
      break;
  }

  document.getElementById("result").innerText = "Result: " + result;

  // Save to history
  const record = `${n1} ${op} ${n2} = ${result}`;
  historyList.push(record);
  updateHistory();
}

function updateHistory() {
  const log = document.getElementById("history");
  log.innerHTML = "<strong>History:</strong><br><br>" + historyList.join("<br>");
}

function toggleHistory() {
  const log = document.getElementById("history");
  log.style.display = (log.style.display === "none") ? "block" : "none";
}