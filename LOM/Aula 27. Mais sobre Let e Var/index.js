const verdadeira = true
let nome = 'Luiz'; // não pode ser atribuída a outro var com o mesmo nome de variável
var nome2 = 'Luiz'; //pode ser atribuída a outro var com o mesmo nome de variável

//let tem escopo de bloco {... bloco}
// var só tem escopo de função

if(verdadeira){
    let nome = 'Otávio'
    var nome2 = 'Ronaldo'
    console.log(nome, nome2)

    if(verdadeira){
        let nome = 'Outra coisa'
        var nome2 = 'Rogério'
        console.log(nome, nome2)
    }
}

console.log(nome, nome2)