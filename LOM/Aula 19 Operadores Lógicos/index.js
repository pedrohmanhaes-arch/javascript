/*
Operadores Lógicos
&& -> AND -> E = Todas expressões precisam ser verdadeiras para retornar true
|| -> OR -> OU = Uma expressão precisa ser verdadeira para retornar true
! -> NOT -> NÃO
*/

console.log(true && true && true);
console.log(true && false &&true);

console.log(true || true || false);
console.log(false || false || false);

const expressaoAnd = true && true && true;
const expressaoOr = false || false || false;

const usuario = 'Luiz';
const senha = '123456';

const vaiLogar = usuario === 'Luiz' && senha === '123456';
console.log(vaiLogar);

console.log(true);
console.log(false);
console.log(!true);
console.log(!false);
console.log(!!true)
console.log(!!false)