 const pessoa1 = {
    nome: 'Luiz',
    sobrenome: 'Miranda',
    idade: 25,

    fala(){
        console.log(` Olá, meu nome é ${this.nome} ${this.sobrenome}, eu tenho ${this.idade} anos. `);
        
    },

    incrementIdade(){
        this.idade++;
    }

};

const pessoa2 = {
    nome: 'Maria',
    sobrenome: 'Oliveira',
    idade: 37
};

console.log(pessoa1.nome)
console.log(pessoa1.sobrenome) 
pessoa1.fala()
pessoa1.incrementIdade()
pessoa1.fala()


/*function criaPessoa(nome, sobrenome, idade) {
    return { nome, sobrenome, idade };
} */

/* const pessoa1 = criaPessoa('Pedro', 'Oliveira', 34);
const pessoa2 = criaPessoa('João', 'Manoel', 22);
const pessoa3 = criaPessoa('Carlos', 'Vieira', 78);
const pessoa4 = criaPessoa('Carolina', 'Moreci', 38);
const pessoa5 = criaPessoa('Cláudia', 'Rodrigue', 31);
console.log(pessoa1);
console.log(pessoa2);
console.log(pessoa3);
console.log(pessoa4);
console.log(pessoa5); */