//FALSY = false, 0, null, undefined, NaN, '', "", ´´.

/* 
console.log('Luiz Otávio' && 0 && 'Maria')
console.log('Luiz Otávio' && true && 'Maria')

function falaOi(){
    return 'Oi';
}

const vaiExecutar = false;
vaiExecutar &&  console.log(falaOi()); */

console.log(0 || false || 'Luiz Otávio' || true) ///retorna o primeiro valor verdadeiro ou a última falsa

const corUsuario = null;
const corPadrao = corUsuario || 'Red'

console.log(corPadrao)

