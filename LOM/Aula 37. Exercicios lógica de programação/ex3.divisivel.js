//Função que recebe um número de 0 a 100 e retorne:
//Número divisivel por 3 = Fizz
//Número divisivel por 5 = Buzz
//Se for divisivel por 3 e 5 = FizzBuzz
//Se não for divisivel por 3 e 5 retorna o próprio número
//Checar se o número é um número

/* function divisivel(numero){
    if(numero % 3 === 0 && numero % 5 === 0){
        return "FizzBuzz"
        console.log('FizzBuzz')
    }
    else if (numero % 3 === 0){
        return 'Fizz'
        console.log('Fizz')
    }
    else if(numero % 5 === 0){
        return 'Buzz'
        console.log('Buzz')
    }
    
    else{
        return numero;
        console.log(numero)
    }
} */

//console.log(divisivel(7))

//Versão melhorada

function fizzBuzz(number){
    if (typeof number !== 'number') return NaN
    if (number % 3 === 0 && number % 5 === 0) return 'FizzBuzz'
    if (number % 3 === 0) return 'Fizz'
    if (number % 5 ===0) return 'Buzz';
    return number;
}

console.log(fizzBuzz('a'))
for (let i = 0; i <= 100; i++){
    console.log(i, fizzBuzz(i))
}