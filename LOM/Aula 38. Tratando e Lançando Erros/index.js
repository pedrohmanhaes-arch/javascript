/* try{
    console.log(naoExisto);
}   catch(err){
        console.log('naoExisto não existe')
} */

/* function soma(x, y){
    if(
        typeof x !== 'number' || 
        typeof y !== 'number'
    ){
        throw new Error('x e y precisam ser números');
    }
    return x + y;
}



try{
console.log(soma(1, 2))
console.log(soma(1, 'j'))
} catch(error){
    //console.log(error)
    console.log('alguma orientação mais amigável para o usuário')
}
 */

/* try{        // EXECUTADO QUANDO NÃO HÁ ERROS
   // console.log(a) //teste de erro que faz com que outras linhasd e código do try não rodem e vá direto para o catch.
    console.log('Abri um arquivo')
    console.log('Manipulei o arquivo e gerou erro')
    console.log('Fechei o arquivo')

try{    //É possível colocar novos blocos de TRY, CATCH, FINALLY dentro do try.
    console.log(b)
}
catch(e){
    console.log('corrigindo erro')
}
finally{
    console.log('finalizado')
}
}
catch(e){   // EXECUTADO QUANDO HÁ ERROS
    console.log('Tratando o erro')

}
finally{     // SEMPRE EXECUTADO
console.log('Sempre sou executado')
} */

function retornaHora(data){
    if(data && !(data instanceof Date)){
        throw new TypeError('Esperando instância de Date') 
    }
    if(!data){
        data = new Date()
    }
    return data.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });
}


try{
const data = new Date('01-01-1970 12:58:12')
const hora = retornaHora(data);
console.log(hora)
}catch(e){
    
}finally{
console.log('Tenha um bom dia')
}

