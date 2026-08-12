function carregarDespesas() {
    return JSON.parse(localStorage.getItem("despesas")) || [];
}

function salvarDespesa(despesa) {
    const despesas = carregarDespesas();
    despesas.push(despesa);
    localStorage.setItem(
        "despesas",
        JSON.stringify(despesas)
    );
}

function removerDespesa(id) {
    const despesas = carregarDespesas().filter(
        d => d.id !== id
    );

    localStorage.setItem(
        "despesas",
        JSON.stringify(despesas)
    );
}