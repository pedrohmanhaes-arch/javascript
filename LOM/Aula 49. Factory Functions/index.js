// Factory function(Função fábrica)
function criaPessoa(nome, sobrenome, altura, peso){
    return{
    nome, 
    sobrenome,

    get nomeCompleto (){
        return `${this.nome} ${this.sobrenome}`;
    },

    // Setter

    set nomeCompleto(valor){
        valor = valor.split(' ')
        this.nome = valor.shift();
        this.sobrenome = valor.join(' ');
        console.log(valor)
},

    fala(assunto){
        return `${this.nome} está falando sobre ${assunto}.`
    },

    
    altura: altura,
    peso: peso,

    //Getter
    get imc(){
        const indice = this.peso / (this.altura ** 2);
        return indice.toFixed(2);
       }
    };
}

const p1 = criaPessoa('Luiz', 'Otávio', 1.8, 80 );
p1.nomeCompleto = 'Pedro Manhães de Oliveira';
console.log(p1.nome);
console.log(p1.sobrenome);
console.log(p1.nomeCompleto)
console.log((p1.fala('carros')))

const p2 = criaPessoa('Maria', 'Joaquina', 1.6, 42);



/* console.log(p1.fala('futebol'));
console.log(p1.nome);
console.log(p1.sobrenome);
console.log(p2.nome);
console.log(p2.sobrenome);
console.log(p2.fala('novelas'));

console.log(p1.imc);
console.log(p2.imc);

console.log(p1.nomeCompleto);

 */