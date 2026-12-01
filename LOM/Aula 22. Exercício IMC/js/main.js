// Capturar evento de submit do formulário

const form = document.querySelector('#form');

form.addEventListener('submit', function(e){
    e.preventDefault();
    const inputPeso = e.target.querySelector('#peso')
    const inputAltura = e.target.querySelector('#altura')

    const peso = Number(inputPeso.value);
    const altura = Number(inputAltura.value);

    if(!peso){
        setResultado('Peso inválido', false);
        return;
    }
    if(!Number.isFinite(peso) || peso <= 0){
    setResultado('Peso inválido', false);
    return;
}

    if(!altura){
        setResultado('Altura inválida', false);
        return;
    }

    if(!Number.isFinite(altura) || altura <= 0){
    setResultado('Altura inválida', false);
    return;
}


    const imc = getIMC(peso, altura);
    const parametroIMC = getParametrosImc(imc);
    
    const msg = `Seu IMC é ${imc} (${parametroIMC}).`;

    setResultado(msg, true);
});

function getParametrosImc(imc){
    const parametro = ['Abaixo do Peso', 'Peso normal', 'Sobrepeso', 'Obesidade grau 1', 'Obesidade grau 2', 'Obesidade grau 3']

    if(imc >= 39.9) return parametro[5];
    if(imc >= 34.9) return parametro[4];
    if(imc >= 29.9) return parametro[3];
    if(imc >= 24.9) return parametro[2];
    if(imc >= 18.5) return parametro[1];
    if(imc < 18.5)  return parametro[0];
}


function getIMC(peso, altura){
    const imc = peso / (altura ** 2);
    return imc.toFixed(2);
}

function criaP(){
    const p = document.createElement('p');
    return p;
}

function setResultado(msg, isValid){
    const resultado = document.querySelector('#resultado');
    resultado.innerHTML = '';

   

    const p = criaP();

     if (isValid){
        p.classList.add(('paragrafo-resultado'));
     }
     else{
        p.classList.add(('bad'));
     }

    p.innerHTML = msg;
    resultado.appendChild(p);
  
}