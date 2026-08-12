document.getElementById("form").addEventListener("submit", function (e) {
    e.preventDefault();

    const despesa = {
        id: Date.now(),
        descricao: document.getElementById("descricao").value,
        valor: document.getElementById("valor").value,
        data: document.getElementById("data").value,
        categoria: document.getElementById("categoria").value
    };

    if (
        despesa.descricao === "" ||
        despesa.valor === "" ||
        despesa.data === "" ||
        despesa.categoria === ""
    ) {
        alert("Preencha todos os campos!");
        return;
    }

    salvarDespesa(despesa);

    alert("Despesa cadastrada com sucesso!");

    this.reset();
});