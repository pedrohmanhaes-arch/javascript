/* function saudacao(nome){ // função clássica
    return`Olá ${nome}`
}

const variavel = saudacao('Pedro');

console.log(variavel)

function soma(x, y){
    const resultado = x + y;
    return resultado
}
console.log(soma(5, 9))
console.log(soma(555, 666))
 */

/* const raiz = function(n) { //função anonima
    return n ** 0.5
};

console.log(raiz(16)) */

const raiz = n => n ** 0.5; //Arrow function

console.log(raiz(25))