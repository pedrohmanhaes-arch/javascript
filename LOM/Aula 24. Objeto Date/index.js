// ===========================================================
// Objeto Date - Tipo de Função construtora para datas
// ===========================================================

/* const tresHoras = 60 * 60 * 3 * 1000; //3horas 
const umDia = 60 * 60 * 24 * 1000; // 24 horas
const data = new Date();
const data0 = new Date(0);

console.log(data.toString());
console.log(data0.toString()) //Wed Dec 31 1969 21:00:00 GMT-0300 (Horário Padrão de Brasília)
 */
/* 
const data = new Date(2019, 3, 20, 15, 14, 27,555) // ano, mes(0 a 11), dia, hora, minuto, segundo, milisegundo
const dataString = new Date('2019-04-20 20:15:54')

console.log(data.toString())
console.log(dataString.toString()) */

/* const data = new Date()

console.log('Dia da Semana:', data.getDay());
console.log('Dia:', data.getDate());
console.log('Ano:', data.getFullYear());
console.log('Mês:', data.getMonth() + 1); // Adiciona +1 porque janeiro é 0
console.log('Horas:', data.getHours());
console.log('Minutos:', data.getMinutes());
console.log('Segundos:', data.getSeconds());
console.log('Milisegundos:', data.getMilliseconds()); */

function zeroAEsquerda(num){
    return num >=10 ? num : `0${num}`
}

function formatData(data){
   const dia = zeroAEsquerda(data.getDate());
   const mes = zeroAEsquerda(data.getMonth()) + 1;
   const ano = zeroAEsquerda(data.getFullYear());
   const hora = zeroAEsquerda(data.getHours());
   const min = zeroAEsquerda(data.getMinutes());
   const seg = zeroAEsquerda(data.getSeconds());

   return `${dia}/${mes}/${ano}, ${hora}:${min}:${seg}`
}

const data = new Date()
const dataBrasil = formatData(data)

console.log(dataBrasil)
