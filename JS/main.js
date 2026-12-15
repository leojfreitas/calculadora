import { digitarNumero, escolherOperador, calcular, limpar, apagar, getExpressao } from "./calculadora.js";
function atualizarVisor() {
    visor.textContent = getExpressao();
}
// Pega o visor da página (o <output class="visor">)
const visor = document.querySelector(".visor");

// Pega a área dos botões (o <div class="teclado">)
const teclado = document.querySelector(".teclado");

// Função que escreve no visor o valor que a lógica guardou
// function atualizarVisor() {
//     visor.textContent = getAtual(); // getAtual() devolve o texto de "atual"
// }

// Escuta cliques em qualquer lugar dentro do teclado
teclado.addEventListener("click", (evento) => {
    // evento.target é o elemento exato que foi clicado
    const botao = evento.target;

    // Se clicou fora de um botão (no espaço entre eles), não faz nada
    if (botao.tagName !== "BUTTON") {
        return;
    }

    // O botão tem data-numero? (então é um número ou o ponto)
    if (botao.dataset.numero !== undefined) {
        digitarNumero(botao.dataset.numero); // manda o dígito para a lógica
    }

    // O botão tem data-operador? (então é + - * /)
    if (botao.dataset.operador !== undefined) {
        escolherOperador(botao.dataset.operador); // manda o operador para a lógica
    }

    // O botão tem data-acao? Confere qual é a ação
    if (botao.dataset.acao === "igual") {
        calcular();
    }
    if (botao.dataset.acao === "limpar") {
        limpar();
    }
    if (botao.dataset.acao === "apagar") {
        apagar();
    }

    // Depois de qualquer clique, redesenha o visor com o valor novo
    atualizarVisor();
});