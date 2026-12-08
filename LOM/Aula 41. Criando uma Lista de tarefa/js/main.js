
// ==========================================
// 1. SELECIONANDO ELEMENTOS DO HTML
// ==========================================

const inputTarefa = document.querySelector('.input-tarefa');
const btnTarefa = document.querySelector('.btn-tarefa');
const tarefas = document.querySelector('.tarefas');


// ==========================================
// 2. CRIANDO ELEMENTOS
// ==========================================

function criaLi() {
    return document.createElement('li');
}

function criaBotaoApagar() {
    const botaoApagar = document.createElement('button');

    botaoApagar.innerText = 'Apagar';
    botaoApagar.setAttribute('class', 'apagar');

    return botaoApagar;
}


// ==========================================
// 3. LIMPANDO O INPUT
// ==========================================

function limpaInput() {
    inputTarefa.value = '';
    inputTarefa.focus();
}


// ==========================================
// 4. CRIANDO UMA TAREFA
// ==========================================

function criaTarefa(textoInput, salvar = true) {
    const texto = textoInput.trim();

    // Impede tarefas vazias
    if (!texto) return;

    // Cria o elemento li
    const li = criaLi();

    // Cria o elemento span para o texto
    const span = document.createElement('span');
    span.innerText = texto;

    // Cria o botão apagar
    const botaoApagar = criaBotaoApagar();

    // Adiciona os elementos dentro do li
    li.appendChild(span);
    li.appendChild(botaoApagar);

    // Adiciona o li dentro da lista
    tarefas.appendChild(li);

    // Limpa o input
    limpaInput();

    // Salva as tarefas, se necessário
    if (salvar) {
        salvarTarefas();
    }
}


// ==========================================
// 5. ADICIONANDO TAREFA PELO BOTÃO
// ==========================================

btnTarefa.addEventListener('click', function() {
    if (!inputTarefa.value.trim()) return;

    criaTarefa(inputTarefa.value);
});


// ==========================================
// 6. ADICIONANDO TAREFA PELA TECLA ENTER
// ==========================================

inputTarefa.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        if (!inputTarefa.value.trim()) return;

        criaTarefa(inputTarefa.value);
    }
});


// ==========================================
// 7. APAGANDO TAREFAS
// ==========================================

document.addEventListener('click', function(e) {
    const elemento = e.target;

    // Verifica se clicou no botão apagar
    if (elemento.classList.contains('apagar')) {
        elemento.parentElement.remove();

        salvarTarefas();
    }
});


// ==========================================
// 8. SALVANDO TAREFAS NO LOCALSTORAGE
// ==========================================

function salvarTarefas() {
    const liTarefas = tarefas.querySelectorAll('li');

    const listaDeTarefas = [];

    // Percorre todas as tarefas
    for (let tarefa of liTarefas) {
        const textoTarefa = tarefa.querySelector('span').innerText;

        listaDeTarefas.push(textoTarefa);
    }

    // Converte o array para JSON
    const tarefasJSON = JSON.stringify(listaDeTarefas);

    // Salva no navegador
    localStorage.setItem('tarefas', tarefasJSON);
}


// ==========================================
// 9. RECUPERANDO TAREFAS DO LOCALSTORAGE
// ==========================================

function adicionaTarefasSalvas() {
    const tarefasSalvas = localStorage.getItem('tarefas');

    // Se não houver tarefas, utiliza um array vazio
    const listaDeTarefas = JSON.parse(tarefasSalvas || '[]');

    // Verifica se os dados recuperados são um array
    if (!Array.isArray(listaDeTarefas)) return;

    // Reconstrói as tarefas na página
    for (let tarefa of listaDeTarefas) {
        if (typeof tarefa === 'string') {
            criaTarefa(tarefa, false);
        }
    }
}


// ==========================================
// 10. INICIALIZANDO A APLICAÇÃO
// ==========================================

adicionaTarefasSalvas();
