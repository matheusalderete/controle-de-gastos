const tabela = document.getElementById("tabela");

const despesas = carregarDespesas();

if (despesas.length === 0) {
    tabela.innerHTML =
        "<tr><td colspan='5'>Nenhuma despesa cadastrada.</td></tr>";
}

despesas.forEach(despesa => {

    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${despesa.descricao}</td>
        <td>R$ ${despesa.valor}</td>
        <td>${despesa.data}</td>
        <td>${despesa.categoria}</td>
        <td>
            <button class="btn btn-danger">
                Excluir
            </button>
        </td>
    `;

    tr.querySelector("button")
        .onclick = function () {
            removerDespesa(despesa.id);
            location.reload();
        };

    tabela.appendChild(tr);
});