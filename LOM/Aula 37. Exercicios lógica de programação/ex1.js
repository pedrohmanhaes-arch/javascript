//Função que recebe 2 números e retorne o maior deles.

/* function max(x, y){
    if (x > y){
        return x;
    }
    else{
        return y;
    }
} */

//console.log(max(25,105))

//versão melhorada

/* function max(x, y){
    if (x > y) return x; return y
}

console.log(max(1, 2)) */

//operação ternária

/* function max(x, y){return x > y ? x : y;}

console.log(max(25, 50)) */

//ARROW FUNCTION

const max = (x, y) =>  x > y ? x : y

console.log(max(3, 6))