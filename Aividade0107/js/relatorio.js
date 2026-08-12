const despesas = carregarDespesas();

const categorias = {};
const datas = {};

despesas.forEach(despesa => {
    categorias[despesa.categoria] =
        (categorias[despesa.categoria] || 0)
        + Number(despesa.valor);

    datas[despesa.data] =
        (datas[despesa.data] || 0)
        + Number(despesa.valor);
});

new Chart(
    document.getElementById("pizza"),
    {
        type: "pie",
        data: {
            labels: Object.keys(categorias),
            datasets: [{
                data: Object.values(categorias)
            }]
        }
    }
);

new Chart(
    document.getElementById("barras"),
    {
        type: "bar",
        data: {
            labels: Object.keys(datas),
            datasets: [{
                label: "Gastos",
                data: Object.values(datas)
            }]
        }
    }
);