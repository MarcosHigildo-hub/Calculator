const buttonValues = [
    "AC", "+/-", "%", "÷",
    "7", "8", "9", "x",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "="
];

const rightSymbols = ["÷", "x", "-", "+", "="];
const topSymbols = ["AC", "+/-", "%"];

const display = document.getElementById('display');

let A = 0;
let operador = null;
let B = null;

function clearAll() {
    A = 0;
    operador = null;
    B = null;     
}


for (let i = 0; i < buttonValues.length; i++) {
    let valore = buttonValues[i];
    let button = document.createElement("button");
    button.innerHTML = valore;

    if (valore == '0'){
        button.style.width = "180px";
        button.style.gridColumn = "span 2";
    }
    else if (rightSymbols.includes(valore)) {
        button.style.backgroundColor = '#ff9500'
    }
    else if (topSymbols.includes(valore)){
        button.style.backgroundColor = '#d4d4d2'
        button.style.backgroundColor = '#1c1c1c'
    }

    button.addEventListener("click", function() {
        if (rightSymbols.includes(valore)) {
            if(valore == "=") {
                if(A != null) {
                    B = display.value;
                    let numberA = Number(A);
                    let numberB = Number(B);

                    if (operador == "÷") {
                        display.value = numberA/numberB;
                    }
                    else if (operador == "x") {
                        display.value = numberA * numberB;
                    }
                    else if (operador == "-") {
                        display.value = numberA - numberB;
                    }
                    else if (operador == "+") {
                        display.value = numberA + numberB;
                    }
                    clearAll();
                }
            }
            else {
                operador = valore;
                A = display.value;
                display.value = "";
            }
        }
        else if(topSymbols.includes(valore)){
            if(valore == "AC") {
                clearAll();
                display.value = "";
            }
            else if (valore == "+/-") {
                if(display.value[0] == "-") {
                    display.value = display.value.slice(1);
                }
                else{
                    display.value = "-" + display.value;
                }
            }
            else if (valore == "%") {
                display.value = Number(display.value)/100;
            }
            else {
            
            }
        }
        else{
            if (this.value == ".") {
                if (display.value != "" && !display.value.includes(".")){
                    display.value += ".";              
                }
                else if (display.value == "") {
                    display.value += "0.";
                }                                                                                                                                                                                                                                                                                                                
            }
            else {
                display.value += valore;
            }
        }
    } )
    document.getElementById('buttons').appendChild(button);
    
}
