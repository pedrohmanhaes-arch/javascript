/* let a = "A"; // B
let b = "B"; // C
let c = "C"; // A

[a,b,c] = [b, c, a];

console.log(a, b, c)

const numeros = [1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000]
const [primeiro, segundo, terceiro, quarto, ...resto] = numeros;

console.log(primeiro,segundo,terceiro,quarto,resto)

const [um, , tres, , cinco] = numeros;

console.log(um, tres, cinco) */

//                    0          1          2     
//                 0  1  2    0  1  2    0  1  2
const numeros = [ [1, 2, 3], [4, 5, 6], [7, 8, 9] ]; //cada lista tem um indice, e os elementos internos também tem indices separados.

console.log(numeros[1][2])

const[,[, , seis]] = numeros;
console.log(seis)
const [lista1, lista2, lista3] = numeros;
console.log(lista1, lista2, lista3)
console.log(lista2[2])