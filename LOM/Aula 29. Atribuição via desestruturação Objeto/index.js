const pessoa = {
    nome: 'Luiz',
    sobrenome: 'Miranda',
    //idade: 30,
    endereço: {
        rua: 'Avenida brasil', 
        numero: 320,
    }
}

//console.log(pessoa)

//const {nome, sobrenome, idade: i = 25, endereço, endereço: {rua, numero}} = pessoa // é possível criar novas variáveis utilizando ":"

const { nome, ...resto} = pessoa

console.log(nome, resto)