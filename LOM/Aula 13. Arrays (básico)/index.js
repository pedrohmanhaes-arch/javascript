const alunos = ['Luiz', 'Maria', 'João']

console.log(alunos)
console.log(alunos[0])
console.log(alunos[1])
console.log(alunos[2])

alunos[0] = 'Eduardo'
console.log(alunos)

alunos[3] = 'Luiza'

console.log(alunos)

alunos.push('Roberto') // adiciona no fim
alunos.unshift('Pedro') // adiciona no começo
console.log(alunos)
const removido = alunos.pop() // remove do fim

console.log(removido)
console.log(alunos)

// delete alunos[1] //deleta deixando o indice do deletado vazio

console.log(alunos)

alunos.push('Janone')
alunos.push('Jhones')

console.log(alunos.length)
console.log(alunos.slice(0, 3))

console.log(typeof alunos)

console.log(alunos instanceof Array)