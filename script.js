
let itens = [];
let sistemaAtivo = true;

// CREATE - Adicionar item
function adicionarItem() {

    if (!sistemaAtivo) return;

    const campo = document.getElementById("nomeItem");
    const nome = campo.value.trim();

    if (nome === "") {
        alert("Digite um nome para o item!");
        return;
    }

    itens.push(nome);

    campo.value = "";

    atualizarLista();

}

// READ - Mostrar todos os itens
function atualizarLista() {

    const lista = document.getElementById("listaItens");
    const mensagem = document.getElementById("mensagem");

    lista.innerHTML = "";

    if (itens.length === 0) {
        mensagem.textContent = "Nenhum item cadastrado.";
        return;
    }

    mensagem.textContent = "Total de itens: " + itens.length;

    itens.forEach(function(item, indice) {

        const elemento = document.createElement("li");

        elemento.textContent = indice + " - " + item + " ";

        // Atualizar item
        const botaoEditar = document.createElement("button");

        botaoEditar.textContent = "Editar";

        botaoEditar.onclick = function() {
            atualizarItem(indice);
        };

        // Remover item específico
        const botaoExcluir = document.createElement("button");

        botaoExcluir.textContent = "Excluir";

        botaoExcluir.onclick = function() {
            removerItem(indice);
        };

        elemento.appendChild(botaoEditar);
        elemento.appendChild(botaoExcluir);

        lista.appendChild(elemento);

    });

}

// READ - Consultar item específico
function consultarItem() {

    const campo = document.getElementById("indiceConsulta");
    const resultado = document.getElementById("resultadoConsulta");

    const indice = Number(campo.value);

    if (campo.value.trim() === "" ||
        !Number.isInteger(indice) ||
        indice < 0 ||
        indice >= itens.length) {

        resultado.textContent = "Índice inválido ou item inexistente.";
        return;
    }

    resultado.textContent = "Item encontrado: " + itens[indice];

}

// UPDATE - Atualizar item
function atualizarItem(indice) {

    if (!sistemaAtivo) return;

    const novoNome = prompt("Digite o novo nome do item:");

    if (novoNome === null || novoNome.trim() === "") {
        return;
    }

    itens[indice] = novoNome.trim();

    atualizarLista();

}

// DELETE - Remover item específico
function removerItem(indice) {

    if (!confirm("Deseja remover " + itens[indice] + "?")) {
        return;
    }

    itens.splice(indice, 1);

    atualizarLista();

}

// DELETE - Remover primeiro item
function removerPrimeiro() {

    if (itens.length === 0) {
        alert("Não existem itens cadastrados.");
        return;
    }

    itens.shift();

    atualizarLista();

}

// DELETE - Remover último item
function removerUltimo() {

    if (itens.length === 0) {
        alert("Não existem itens cadastrados.");
        return;
    }

    itens.pop();

    atualizarLista();

}

// Sair do sistema
function sair() {

    sistemaAtivo = false;

    document.body.innerHTML = "<h1>Sistema encerrado!</h1>";

}

// Inicializar a lista
atualizarLista();
