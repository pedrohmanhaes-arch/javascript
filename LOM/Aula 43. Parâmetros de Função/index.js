
//function pode ter argumentos que sustentam todos os argumentos enviados
/* function funcao(){
    //console.log(arguments)
    let total = 0;
    for(argumento of arguments){
        total += argumento;
    }
    console.log(`A soma de todos os argumentos é igual a: ${total}`)
}

funcao( 1, 2, 3, 4, 5, 6, 7) */

/* function funcao(a, b, c, d, e, f){
    console.log(a, b, c, d, e, f);
}

funcao(1,2,3) // argumentos que não forem preenchidos serão definidos como undefined
 */

/* function funcao(a, b = 0, c = 2){
    b = b || 0
    console.log(a + b + c)
}

funcao(2, undefined, 5) */

/* function funcao({nome, sobrenome, idade}){
    console.log(nome, sobrenome, idade);
}

funcao({nome: 'Luiz', sobrenome: 'Otávio' ,idade: 20}); */

/* function funcao([valor1, valor2, valor3]){
    console.log(valor1, valor2, valor3);
}

funcao(['Luiz', 'Otávio', 20]); */

function conta(operador, acumulador, ...numeros){
    for(let numero of numeros){
        if(operador === '+') acumulador += numero
        if(operador === '-') acumulador -= numero
        if(operador === '/') acumulador /= numero
        if(operador === '*') acumulador *= numero
    }
    console.log(acumulador)
}

conta('+', 0, 20, 30, 40, 50)
conta('-', 0, 20, 30, 40, 50)
conta('/', 450000, 20, 30, 40, 50)
conta('*', 1, 20, 30, 40, 50)