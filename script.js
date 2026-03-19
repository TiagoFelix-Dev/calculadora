// Guarda o que o usário vai digitar

let expressao = "";

// Adicoina um valor no visor
function adicionar(valor) {
    expressao += valor;
    document.getElementById("visor").textContent = expressao;
}

// Calcula o resultado
function calcular() {
    try {
        let resultado = eval(expressao);
        document.getElementById("visor").textContent = resultado;
        expressao = String(resultado);
    }   catch {
        document.getElementById("visor").textContent = "Erro";
        expressao = "";
    }
}

// Limpar o visor
function limpar() {
    expressao = "";
    document.getElementById("visor").textContent = "0";
}

//Apagar o caracter anterior
function apagar() {
    expressao = expressao.slice(0, -1);

    if (expressao === "") {
        document.getElementById("visor").textContent = "0";
    } else {
        document.getElementById("visor").textContent = expressao;
    }
}