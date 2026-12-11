function retornaFuncao(){
    const nome = 'Luiz';
    return function(){
        return nome;
    }
}



const funcao = retornaFuncao('Luiz');
const funcao2 = retornaFuncao('Otávio')

console.log(funcao)
console.log(funcao2)