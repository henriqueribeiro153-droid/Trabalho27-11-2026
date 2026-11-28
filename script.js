//Endereço da API Python (Flask)
const API_URL = "http://localhost:5000/itens";

// Ao carregar a página, busca os itens e configura o formulário
documento.addEventListener("DOMContentLoaded", () => {
    carregarItens();
    document.getElementById("form-cadastro") .addEventListener("submit", cadastrarItem);
});

//=======================================================================
// [R] READ - Requisição GET para listar todos os Itens
//=======================================================================
async function carregarItens() {
    try {
        const resposta = await fetch(API_URL); // GET é o método padrão do fetch
        const itens = await resposta.json();

        const tabela = document.getElementById("tabela-itens");
        tabela.innerHTML = ""; // Limpa a tabela antes de redesenhar

        itens.forEach(item => {
            const tr = document.createElement("tr");

            const botaoAcao = item.status === "Disponivel"
                ? `<button onclick="devolverItem($(item.id})">Devolver</button>`
                : `<span>Retirado por: <b>${item.retirado_por}<b></span>`;

            tr.innerHTML = `
            <td>${item.id}</td>
            <td>${item.titulo}</td>
            <td>${item.descricao || "-"}</td>
            <td>${item.local_encontrado}</td>
            <td>${item.data_encontro}</td>
            <td>${item.status}</td>
            <td>
                    ${botaoAcao}
                    <button onclick="deletarItem(${item.id})"style="background:#b91c1c;">Excluir</button>
                </td>
        
    `;
        });
    } catch (erro) {
        console.error("Error ao conctar com a API:", erro);
    }
}

//=======================================================================
// [C] CREATE - Requisição POST para cadastrar um novo Item
//=======================================================================
async function cadastrarItem(evento) {
    evento.preventDefault(); // Evita o envio do formulário e o recarregamento da página

    const titulo = document.getElementById("titulo").value;
    const descricao = document.getElementById("descricao").value;
    const local_encontrado = document.getElementById("local_encontrado").value;
    const data_encontro = document.getElementById("data_encontro").value;
};

const resposta = await fetch(API_URL, {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(novoitem)

 });

if (resposta.ok) {
carregarItens();

 } else {
    alert("Erro ao registrar item devolução.");
 }

 //=======================================================================
// [D] DELETE - Requisição DELETE para apagar um registro
//=======================================================================
async function deletarItem(id) {
    if (!confirm("Tem certeza que deseja excluir este item?")) {
        return;
    }

        const resposta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (resposta.ok) {
            carregarItens();
        } else {
            alert("Erro ao excluir item.");
        
    } 
}
