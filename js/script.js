$(document).ready(function () {
  var prevEntry = 0;
  var operation = null;
  var currentEntry = "0";
  
  updateScreen(currentEntry);

  $(".button").on("click", function (evt) {
    var buttonPressed = $(this).html();

    if (buttonPressed === "C") {
      result = 0;
      currentEntry = "0";
    } else if (buttonPressed === "CE") {
      currentEntry = "0";
    } else if (buttonPressed === "back") {
      currentEntry =
        currentEntry.length > 1
          ? currentEntry.substring(0, currentEntry.length - 1)
          : "0";
    } else if (buttonPressed === "+/-") {
      currentEntry = (parseFloat(currentEntry) * -1).toString();
    } else if (buttonPressed === ".") {
      if (!currentEntry.includes(".")) {
        currentEntry += ".";
      }
    } else if (isNumber(buttonPressed)) {
      if (currentEntry === "0") currentEntry = buttonPressed;
      else currentEntry += buttonPressed;
    } else if (isOperator(buttonPressed)) {
      if (operation !== null) {
        currentEntry = operate(
          prevEntry,
          parseFloat(currentEntry),
          operation
        ).toString();
      }
      prevEntry = parseFloat(currentEntry);
      operation = buttonPressed;
      currentEntry = "0";
    } else if (buttonPressed === "%") {
      currentEntry = (parseFloat(currentEntry) / 100).toString();
    } else if (buttonPressed === "x2") {
      currentEntry = (parseFloat(currentEntry) * 2).toString();
    } else if (buttonPressed === "1/x") {
      currentEntry = (1 / parseFloat(currentEntry)).toString();
    } else if (buttonPressed === "x4") {
      currentEntry = (parseFloat(currentEntry) * 4).toString();
    } else if (buttonPressed === "=") {
      currentEntry = operate(
        prevEntry,
        parseFloat(currentEntry),
        operation
      ).toString();
      result = currentEntry;
      operation = null;
    }
    updateScreen(currentEntry);
  });
  function updateScreen(displayValue) {
    $(".screen").val(displayValue.substring(0, 10));
  }
  function isNumber(value) {
    return !isNaN(value);
  }
  function isOperator(value) {
    return value === "/" || value === "*" || value === "+" || value === "-";
  }
  function operate(a, b, operation) {
    if (operation === "+") return a + b;
    if (operation === "-") return a - b;
    if (operation === "*") return a * b;
    if (operation === "/") return a / b;
    return b;
  }
});
