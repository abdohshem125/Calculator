var screenDisplay = document.querySelector(".screen");
var buttons = document.querySelectorAll("button");

var calculation = [];
var convetCalculation;
// console.log(buttons);
function calculate(button) {
  console.log("clicked", button.textContent);
  var value = button.textContent;
  if (value === "CLEAR") {
    calculation = [];
    screenDisplay.textContent = ".";
  } else if (value === "=") {
    console.log(convetCalculation);
    screenDisplay.textContent = eval(convetCalculation)
  }else{
      calculation.push(value);
    //   console.log(calculation);
      convetCalculation = calculation.join("");
      screenDisplay.textContent = convetCalculation;
    //   console.log();
  }

}

buttons.forEach((button) =>
  button.addEventListener("click", () => calculate(button))
);
