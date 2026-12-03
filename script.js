let num_button = document.getElementsByClassName('num_key')
let op_button = document.getElementsByClassName('op_key')
let display = document.getElementById('display')

let expression = ""
let currentValue = ""
let operations = ['+','-','*','/']


function type(number){
    if(!currentValue){
        currentValue = number.trim()
        return currentValue
    }

    currentValue += number.trim()
    return currentValue
}

function typeOperation(operator){
    expression += currentValue
    
    for(op of op_button){
        if(op.innerHTML.trim() == expression[expression.length - 1]){
            const newExp = expression.substring(0, expression.length - 1)
            expression = newExp + operator.trim()
            return
        }
    }

    currentValue = ''
    expression += operator.trim()
}

function updateDisplay(cv, exp){
    display.innerHTML =`
    <p id="expression">${exp}</p> <p id ="currentValue">${cv}</p>
    `
}

for(let i = 0; i < num_button.length ; i++){
    num_button[i].addEventListener('click',() => {
        type(num_button[i].innerHTML)
        console.log(num_button[i].innerHTML)
        updateDisplay(currentValue,expression)
    })
}

for(let i = 0; i < op_button.length ; i++){
    op_button[i].addEventListener('click',() => {
        typeOperation(op_button[i].innerHTML)
        updateDisplay(currentValue,expression)
    })
}


function clearDisplay(){
    expression = ''
    currentValue= ''
    updateDisplay(currentValue,expression)
}

function del(){
    const newCv = currentValue.substring(0, currentValue.length - 1)
    currentValue = newCv
    updateDisplay(currentValue, expression)
}

function calculate(){
    expression += currentValue
    const result = eval(expression)
    currentValue = result
    expression = ''
    updateDisplay(currentValue, expression)
}

function dot(){
    if(currentValue.includes('.')){
        return false
    }
    currentValue += '.'

    updateDisplay(expression,currentValue)
}

function switchSing(){
    if(currentValue.includes('-')){
        currentValue = currentValue.substring(2, currentValue.length-1)
    }else{
        currentValue = `(-${currentValue})`
    }
    updateDisplay(currentValue,expression)
}

function percentage(){
    currentValue = eval( currentValue + '/100')
    updateDisplay(currentValue, expression)
}
