  

document.addEventListener("DOMContentLoaded", () => {

const buttons = document.querySelectorAll(".num");
const screen = document.querySelector(".screen");
const backspace = document.getElementById("backspace");
const equal = document.getElementById("equal");
const numbers = [];
const multipliers = [];
let finalResult;
let i2 = 0;
function resetCalculator() {
  numbers.length = 0;
  multipliers.length = 0;
  i2 = 0;
  screen.textContent = "";
  finalResult = 0;
}
buttons.forEach(button =>{
  button.addEventListener("click", () =>{
    if(Number.isInteger(Number(button.textContent))){
      screen.textContent += button.textContent;
      console.log("its an int");
    }else{
      console.log("not an int");
    }
    
    if(button.textContent === "*" || button.textContent === "/" || button.textContent === "-" || button.textContent === "+" || button.textContent === "="){
      const operations = screen.textContent.split(/[+\-*/]/);
      
      
      let number = parseInt(operations[i2], 10);
      
      
      if (Number.isNaN(numbers[0]) || screen.textContent === button.textContent ) {
        alert("don't start with an operation");
        
      }else if(operations[i2] === ""){
        alert("don't use 2 operations at a time");
        
      }else{
        screen.textContent += button.textContent;
        i2++;
        multipliers.push(button.textContent);
        numbers.push(number);
        console.log(numbers);
        console.log(multipliers);
      }
      
      
    }else{

    }
  })
  
})

equal.addEventListener("click", () =>{
  finalResult = numbers[0];
  console.log(finalResult);
  for (let i = 0; i < i2 ; i++) {
    
    switch(multipliers[i]){
      case '+': finalResult += numbers[i + 1];break;
      case '-': finalResult -= numbers[i + 1];break;
      case '*': finalResult *= numbers[i + 1];break;
      case '/': finalResult /= numbers[i + 1];break;
      case '=': console.log("its the final:" + finalResult);
    }  

  }
  console.log(finalResult);
  screen.textContent = finalResult;

  setTimeout(() => {
  console.log("This runs after 5 seconds");
    resetCalculator();

  }, 3000);

})

});
