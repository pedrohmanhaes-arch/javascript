// IIFE -> Immediately invoked function expression

/* function qualquerCoisa(){
    console.log(123456);
}

qualquerCoisa();

(function(){
    console.log(123456789);
})();

(function(){
    const nome = 'Luiz';
    console.log(nome)
})();

const nome = 'Pedro'

console.log(nome) */

(function(idade, peso, altura){
    const sobrenome = 'Miranda';
    function criaNome(nome){
        return nome + ' ' + sobrenome;
    }
    function falaNome(){
        console.log(criaNome('Luiz'))
    }
    falaNome()
    console.log(`${idade} anos, ${peso}kg, ${altura.toFixed(2)}m`)
})(30, 80, 1.80);

