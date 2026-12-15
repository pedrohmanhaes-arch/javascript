// Função construtora -> Objetos
// Função fábrica -> Objetos

//Construtora -> Pessoa(new) (letra maiuscula)

function Pessoa (nome, sobrenome){
    //Atributos ou Métodos Privados
    const ID = 123456;

    const metodoInterno = function(){

    }

    //Atributos ou Métodos Públicos
    this.nome = nome;
    this.sobrenome = sobrenome;
    this.nomeCompleto = nome + " " + sobrenome;

    this.metodo = function() {
        console.log(`Esse é um método do ${this.nomeCompleto}`);
    };
}

const p1 = new Pessoa('Luiz', 'Otávio');
const p2 = new Pessoa('Pedro', 'Manhães');

console.log(p2.nome);
console.log(p2.sobrenome);
p2.metodo();
p1.metodo();
