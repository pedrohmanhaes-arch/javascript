// ? :

const pontuacaoUsuario = 1000;

// ==========================================
// Função padrão
// ==========================================


if(pontuacaoUsuario >= 1000){
    console.log('Usuário VIP')
}
else{
    console.log("Usuário Standart") 
}

// ==========================================
// Operação Ternária
// ==========================================

const nivelUsuario = pontuacaoUsuario >=1000 ? console.log('Usuário VIP') : console.log('Usuário Standart')

// ================================================================================
// avaliação de curto-circuito (ou short-circuit evaluation) (fallback).
// ================================================================================

const corUsuario = null
const corPadrao = corUsuario || 'Preta'

console.log(corPadrao)