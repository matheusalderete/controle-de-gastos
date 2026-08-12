const despesas = carregarDespesas();

const total = despesas.reduce(
    (soma, despesa) =>
        soma + Number(despesa.valor),
    0
);

document.getElementById("total").textContent =
    `R$ ${total.toFixed(2)}`;

document.getElementById("qtd").textContent =
    despesas.length;

const categorias = [
    ...new Set(
        despesas.map(d => d.categoria)
    )
];

document.getElementById("categorias").textContent =
    categorias.length;

const lista =
    document.getElementById("ultimas");

despesas
    .slice(-5)
    .reverse()
    .forEach(despesa => {

        const li =
            document.createElement("li");

        li.className =
            "list-group-item d-flex justify-content-between";

        li.innerHTML = `
            <span>${despesa.descricao}</span>
            <strong>R$ ${despesa.valor}</strong>
        `;

        lista.appendChild(li);
    });