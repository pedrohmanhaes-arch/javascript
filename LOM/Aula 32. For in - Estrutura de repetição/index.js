const frutas = ['Pera', 'Maçã', 'Uva'];


// FOR PADRÃO
/* for(let i = 0; i < frutas.length; i++){
    console.log(frutas[i])
} */

    //FOR IN

   /*  for(let i in frutas){
        console.log(frutas[i])
    } */

        const pessoa = {
            nome: 'Luiz',
            sobrenome: 'Otávio',
            idade: 30
        };

        for(let chave in pessoa){
            console.log(chave, '-', pessoa[chave])
        }