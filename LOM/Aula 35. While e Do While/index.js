

/* while (i <= 10){
    console.log(i)
    i++;
} */

/* let i = 0;
const nome = 'Luiz'


while (i < nome.length){
    console.log(nome[i]);
    i++;
} */

    function random(min, max){
        const r = Math.random() * (max - min +1) + min;
        return Math.floor(r)
    }

    const min = 1;
    const max = 50;
    //let rand = random(min, max);

    let rand = 10;

    while(rand !== 10){
        rand = random(min, max)
        console.log(rand)
    }

console.log('######')


    do{
        rand = random(min, max)
        console.log(rand)
    }while(rand !== 10)

        //Do while primeiro executa e depois confere a condição, por isso sempre executa pelo menos uma vez, diferente do while normal.