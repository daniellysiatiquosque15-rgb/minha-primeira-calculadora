
const visor = document.getElementById("visor");

function adicionar(valor) {

    if (visor.value === "0") {
        visor.value = valor;
    } else {
        visor.value += valor;
    }

}

function limpar() {
    visor.value = "0";
}

function calcular() {

    try {
        visor.value = eval(visor.value);
    } catch (erro) {
        visor.value = "Erro";
    }

}
