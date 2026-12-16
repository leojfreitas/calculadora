const operacoes ={
    "+": (a, b) => a + b,
    "-": (a, b) => a - b,
    "*": (a, b) => a * b,
    "/": (a, b) => {
    if (b === 0) return null;   // sinaliza erro (dividir por zero)
    return a / b;
}
};
let atual = "0"; // Valor atual exibido na calculadora
let anterior = null; // Valor anterior armazenado para operações
let operador = null; // Operador selecionado (+, -, *, /)
let historico = ""; // Texto digitado que aparece no visor, ex: "2+2+"

export function digitarNumero(numero){
    if (atual === "0"){
        atual = numero; // Substitui o valor atual se for "0"
    }
    else{
        atual = atual + numero; // Concatena o número digitado ao valor atual
    }
}
export function escolherOperador(op){
    // Dois operadores seguidos: só troca o último sinal do texto
    if (atual === ""){
        historico = historico.slice(0, -1) + op; // tira o último caractere e põe o novo
        operador = op;
        return;
    }

    historico = historico + atual + op; // ex: "2+2" + "+" -> "2+2+" (antes do calcular, que troca o atual)

    if (operador !== null){
        calcular(); // Resolve o parcial por baixo dos panos (atual vira o resultado)
    }

    anterior = atual; // Armazena o valor atual como anterior
    operador = op;
    atual = ""; // Reseta o valor atual para receber o próximo número
}
export function calcular(){
    if (operador === null || anterior === null || atual === ""){
    return;
}
    const A = parseFloat(anterior); // Converte o valor anterior para número
    const B = parseFloat(atual);
    const resultado = operacoes[operador](A, B);

    // Se a operação devolveu null, foi divisão por zero
    if (resultado === null){
        atual = "Erro";// aparece no visor
        anterior = null;// esquece a conta
        operador = null;
        return;// sai aqui: não chega no toString()
        }

        atual = resultado.toString(); // Atualiza o valor atual com o resultado do cálculo
        anterior = null; // Reseta o valor anterior e operador após o cálculo
        operador = null;
    }

export function limpar(){}
export function apagar(){}

export function getAtual(){
    return atual; // Retorna o valor atual exibido na calculadora
}
export function getExpressao(){
    return historico + atual;              // ex: "2+2+" + "2" = "2+2+2"
}

export function limparHistorico(){
    historico = "";                        // usado depois do "=": o visor mostra só o resultado
}