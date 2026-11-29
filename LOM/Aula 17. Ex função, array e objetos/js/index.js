function meuEscopo() {
    const form = document.querySelector('.form');
    const resultado = document.querySelector('.resultado')
    
    const pessoas = [];


    function recebeEventoForm(evento){
    evento.preventDefault();
    const nome = form.querySelector('.nome');
    const sobrenome = form.querySelector('.sobrenome');
    const idade = form.querySelector('.idade');
    const peso = form.querySelector('.peso');
    const altura = form.querySelector('.altura');

    

    pessoas.push({
        nome: nome.value,
        sobrenome: sobrenome.value,
        idade: idade.value,
        peso: peso.value,
        altura: altura.value
    })

    console.log(pessoas)

    resultado.innerHTML += `<p>Nome: ${nome.value} ${sobrenome.value} </p>`
    resultado.innerHTML += `<p>Idade: ${idade.value} anos </p>`
    resultado.innerHTML += `<p>Peso: ${peso.value}kg </p>`
    resultado.innerHTML += `<p>Altura: ${altura.value}cm </p>`
   
}

    form.addEventListener('submit', recebeEventoForm)
}
    

meuEscopo();