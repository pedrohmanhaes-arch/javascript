
// ==========================================
// 1. EVENTOS
// ==========================================

const form = document.querySelector('#form');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const inputPeso = e.target.querySelector('#peso');
    const inputAltura = e.target.querySelector('#altura');

    const peso = Number(inputPeso.value);
    const altura = Number(inputAltura.value);

    if (!peso || peso <= 0) {
        setResultado('Peso inválido', false);
        return;
    }

    if (!altura || altura <= 0) {
        setResultado('Altura inválida', false);
        return;
    }

    // ==========================================
    // 2. LÓGICA DO CÁLCULO
    // ==========================================

    const imc = getIMC(peso, altura);
    const parametroIMC = getParametrosImc(imc);

    const msg = `Seu IMC é ${imc.toFixed(2)} (${parametroIMC}).`;

    // ==========================================
    // 3. EXIBIÇÃO DO RESULTADO
    // ==========================================

    setResultado(msg, true);
});


// ==========================================
// 4. FUNÇÕES DE CÁLCULO
// ==========================================

function getIMC(peso, altura) {
    return peso / (altura ** 2);
}

function getParametrosImc(imc) {
    const parametro = [
        'Abaixo do Peso',
        'Peso normal',
        'Sobrepeso',
        'Obesidade grau 1',
        'Obesidade grau 2',
        'Obesidade grau 3'
    ];

    if (imc >= 40) return parametro[5];
    if (imc >= 35) return parametro[4];
    if (imc >= 30) return parametro[3];
    if (imc >= 25) return parametro[2];
    if (imc >= 18.5) return parametro[1];

    return parametro[0];
}


// ==========================================
// 5. FUNÇÕES DE MANIPULAÇÃO DO DOM
// ==========================================

function criaP() {
    return document.createElement('p');
}

function setResultado(msg, isValid) {
    const resultado = document.querySelector('#resultado');

    resultado.innerHTML = '';

    const p = criaP();

    p.classList.add(
        isValid ? 'paragrafo-resultado' : 'bad'
    );

    p.textContent = msg;

    resultado.appendChild(p);
}
