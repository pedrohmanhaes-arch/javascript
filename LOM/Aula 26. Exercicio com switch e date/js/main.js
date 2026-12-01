//Jeito 1

/* const dataTexto = document.getElementById('dataTexto');

const data = new Date();

function getMesTexto(mes) {
    const meses = [
        'Janeiro', 'Fevereiro', 'Março', 'Abril',
        'Maio', 'Junho', 'Julho', 'Agosto',
        'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];

    return meses[mes];
}

function getDiaSemanaTexto(diaSemana) {
    const dias = [
        'Domingo',
        'Segunda-feira',
        'Terça-feira',
        'Quarta-feira',
        'Quinta-feira',
        'Sexta-feira',
        'Sábado'
    ];

    return dias[diaSemana];
}

function zeroAEsquerda(num) {
    return num.toString().padStart(2, '0');
}

function formatData(data) {
    const diaSemana = getDiaSemanaTexto(data.getDay());
    const dia = data.getDate();
    const mes = getMesTexto(data.getMonth());
    const ano = data.getFullYear();
    const hora = zeroAEsquerda(data.getHours());
    const min = zeroAEsquerda(data.getMinutes());

    return `${diaSemana}, ${dia} de ${mes} de ${ano}, ${hora}:${min}`;
}

const dataBrasil = formatData(data);

console.log(dataBrasil);

dataTexto.innerHTML = dataBrasil; */

//

//Jeito que eu fiz

/* const dataTexto = document.getElementById('dataTexto')

const data = new Date();
let diaSemana = data.getDay();
let mes = data.getMonth();
const diaSemanaTexto = getDiaSemanaTexto(diaSemana);
const MesTexto = getMesTexto(mes)
const dataBrasil = formatData(data)

function getMesTexto(mes){
    let MesTexto;

    switch(mes){
        case 0: MesTexto = 'Janeiro'; return MesTexto
        case 1: MesTexto = 'Fevereiro'; return MesTexto
        case 2: MesTexto = 'Março'; return MesTexto
        case 3: MesTexto = 'Abril'; return MesTexto
        case 4: MesTexto = 'Maio'; return MesTexto
        case 5: MesTexto = 'Junho'; return MesTexto
        case 6: MesTexto = 'Julho'; return MesTexto
        case 7: MesTexto = 'Agosto'; return MesTexto
        case 8: MesTexto = 'Setembro'; return MesTexto
        case 9: MesTexto = 'Outubro'; return MesTexto
        case 10: MesTexto = 'Novembro'; return MesTexto
        case 11: MesTexto = 'Dezembro'; return MesTexto
    }      
}

function getDiaSemanaTexto(diaSemana){
    let diaSemanaTexto;

    switch(diaSemana){
    case 0: diaSemanaTexto = 'Domingo'; return diaSemanaTexto;
    case 1: diaSemanaTexto = 'Segunda-feira'; return diaSemanaTexto;
    case 2: diaSemanaTexto = 'Terça-feira'; return diaSemanaTexto;
    case 3: diaSemanaTexto = 'Quarta-feira'; return diaSemanaTexto;
    case 4: diaSemanaTexto = 'Quinta-feira'; return diaSemanaTexto;
    case 5: diaSemanaTexto = 'Sexta-feira'; return diaSemanaTexto;
    case 6: diaSemanaTexto = 'Sábado'; return diaSemanaTexto;
    default: diaSemanaTexto = ''; return diaSemanaTexto;
}
}

function zeroAEsquerda(num){
    return num >=10 ? num : `0${num}`
}

function formatData(data){
   const dia = (data.getDate());
   const mes = (data.getMonth()) + 1;
   const ano = (data.getFullYear());
   const hora = zeroAEsquerda(data.getHours());
   const min = zeroAEsquerda(data.getMinutes());
  

   return `${diaSemanaTexto}, ${dia} de ${MesTexto} de ${ano}, ${hora}:${min}`
}



console.log(dataBrasil)

dataTexto.innerHTML = dataBrasil */


// jeito mais rápido

const dataTexto = document.getElementById('dataTexto');
const data = new Date();


dataTexto.innerHTML = data.toLocaleString('pt-BR', { 
    dateStyle: 'full', 
    timeStyle: 'full'
});
