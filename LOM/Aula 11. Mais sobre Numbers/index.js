let num1 = 15.958757
let num2 = 2.5

console.log(num1.toString() + num2);
console.log(num1.toString(2));
console.log(num1.toFixed(2))
console.log(Number.isInteger(num1))


let temp = num1 * '5'
console.log(Number.isNaN(temp))

let numero1 = 0.7
let numero2 = 0.1

numero1 += numero2
numero1 += numero2
numero1 += numero2

numero1 = parseFloat(numero1.toFixed(2))

console.log(numero1)