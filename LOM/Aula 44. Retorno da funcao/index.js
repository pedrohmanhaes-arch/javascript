// return
//retorna um valor
// termina a função

/* function soma(a, b){
    return a + b;
}

document.addEventListener('click', function(){
    document.body.style.backgroundColor = 'lightgreen'
})

function criaPessoa(nome, sobrenome){
    return{nome, sobrenome}
}

const p1 = criaPessoa('Luiz', 'Otávio');
const p2 = {
    nome: 'João',
    sobrenome: 'Oliveira'
} */

/* function falaFrase(comeco){
    function falaResto(resto){
        return comeco + ' ' + resto;
    }
    return falaResto;
}

const olaMundo = falaFrase('Ola')
console.log(olaMundo('mundo!')) */

/* function duplica(n){
    return n *2;
}

function triplica(n){
    return n * 3;
}


function quadriplica(n){
    return n * 4;
}

console.log(duplica(100))
console.log(triplica(100))
console.log(quadriplica(100)) */

function criaMultiplicador(multiplicador){
    function multiplicacao(n){
        return n * multiplicador;
    }
    return multiplicacao;
}

const duplica = criaMultiplicador(2)
const triplica = criaMultiplicador(3)
const quadriplica = criaMultiplicador(4)

console.log(duplica(100))
console.log(triplica(100))
console.log(quadriplica(100))