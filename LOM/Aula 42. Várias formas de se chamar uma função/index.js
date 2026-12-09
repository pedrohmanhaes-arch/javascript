// declaração de função (function hoisting) = posso declarar a função antes ou depois de criar a função
//falaOi()
function falaOi(){
    console.log('oi');
}
falaOi();

// First-class objects (Objetos de primeira classe) = Posso jogar uma função dentro de uma variável.

const souUmDado = function(){
    console.log('Sou um dado');
}
souUmDado();

function executaFuncao(funcao){
    console.log('Vou executar sua função abaixo:');
    funcao();
}

executaFuncao(souUmDado);

// Arrow function

const funcaoArrow = ()=> {console.log('Sou uma arrow function')};

funcaoArrow()

// Dentro de um objeto
const obj = {

   /*  falar: function(){
        console.log('Estou falando')
    } */
   falar(){
    console.log('Estou falando...') //metodo mais recente não precisa escrever function
   }
}
obj.falar();