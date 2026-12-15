import { digitarNumero, escolherOperador, calcular, limpar, apagar, getExpressao, limparHistorico } from "./calculadora.js";
function atualizarVisor() {
    const texto = getExpressao(); // a expressão atual, ex: "12+34+5"
    visor.textContent = texto;

    // Tira as duas classes e coloca a que combina com o tamanho do texto
    visor.classList.remove("medio", "pequeno");

    if (texto.length > 30) {
        visor.classList.add("pequeno"); // texto longo: fonte menor
    } else if (texto.length > 11) {
        visor.classList.add("medio"); // texto médio: fonte um pouco menor
    }
    // até 11 caracteres: sem classe, fonte normal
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
        limparHistorico(); // some o texto digitado, fica só o resultado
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