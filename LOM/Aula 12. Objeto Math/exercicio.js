const numero = Number(prompt('Digite um número: '))
const numeroTitulo = document.getElementById('numero-titulo') 
const texto = document.getElementById('texto')

 numeroTitulo.innerHTML = numero

 texto.innerHTML = ""
 texto.innerHTML += `<p>A raíz quadrada do seu número é: <strong>${numero ** 0.5}</strong></p>`
 texto.innerHTML += `<p>${numero} é inteiro:  <strong>${Number.isInteger(numero)}</strong></p>`
 texto.innerHTML += `<p>É Nan:  <strong>${Number.isNaN(numero)}</strong></p>`
 texto.innerHTML += `<p>Arredondado para baixo: <strong>${Math.floor(numero)}</strong></p>`
 texto.innerHTML += `<p>Arredondado para Cima: <strong>${Math.ceil(numero)}</strong></p>`
 texto.innerHTML += `<p>O seu número é <strong>${numero}</strong></p>`
 texto.innerHTML += `<p>Com duas casas decimais: <strong>${numero.toFixed(2)}</strong></p>`
        
        
        
        
       
       