let atual = "0"; // Valor atual exibido na calculadora
let anterior = null; // Valor anterior armazenado para operações
let operador = null; // Operador selecionado (+, -, *, /)

export function digitarNumero(numero){
    if (atual === "0"){
        atual = numero; // Substitui o valor atual se for "0"
    }
    else{
        atual = atual + numero; // Concatena o número digitado ao valor atual
    }
}
export function escolherOperador(op){
        if(operador !== null && atual !== ""){
            calcular(); // Se já houver um operador e valor anterior, realiza o cálculo antes de escolher o novo operador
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
    let resultado;
        if (operador === "+"){
            resultado = A + B;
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
    if (operador === null){
        return atual;                      // sem operador: mostra só o número
    }
    return anterior + operador + atual;    // ex: "2" + "+" + "2" = "2+2"
}