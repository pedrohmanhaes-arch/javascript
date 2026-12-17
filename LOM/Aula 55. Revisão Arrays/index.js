/* // const nomes = ['Eduardo', 'Maria', 'Joana'];
const nomes = new Array('Eduardo', 'Maria', 'Joana') //Array pelo metodo construtor


//const novo = nomes; Um reflete o outro nesse modo
const novo = [...nomes]

novo.pop();

console.log(nomes);
console.log(novo);

console.log(nomes.length);
console.log(novo.length);

const removido = novo.pop(); //remove do final

console.log(novo, removido);

const removido2 = nomes.shift(); // remove do começo
console.log(nomes, removido2)

nomes.push('Pedro')
novo.push('Marcos')

console.log(nomes, novo);

nomes.unshift('Paulo');
novo.unshift('Gustavo');

console.log(nomes, novo); */

/* const nomes = ['Eduardo', 'Lucas', 'Matheus', 'Pedro', 'Joana', 'Cláudia', 'Rosana'];
const novo = nomes.slice(2, 5);
const novo2 = nomes.slice(1, -1)

console.log(novo);
console.log(novo2) */

const nome = 'Luiz Antonio Miranda'
const nomesArray = nome.split(' ')

console.log(nome)

const nomesString = nomesArray.join(' ');

console.log(nomesString)