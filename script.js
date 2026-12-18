
let itens = [];
let sistemaAtivo = true;

// CREATE - Adicionar item
function adicionarItem() {

    const nome = prompt("Digite o nome do item:");

    if (nome === null || nome.trim() === "") {
        alert("Nome inválido!");
        return;
    }

    itens.push(nome.trim());

    alert("Item adicionado com sucesso!");

    mostrarItens();
}

// READ - Mostrar itens
function mostrarItens() {

    const lista = document.getElementById("listaItens");

    lista.innerHTML = "";

    if (itens.length === 0) {
        lista.innerHTML = "<li>Nenhum item cadastrado.</li>";
        return;
    }

    const opcao = prompt(
        "1 - Mostrar todos os itens\n" +
        "2 - Mostrar item específico"
    );

    if (opcao === "1") {

        itens.forEach(function(item, indice) {

            const elemento = document.createElement("li");

            elemento.textContent = indice + " - " + item;

            lista.appendChild(elemento);

        });

    } else if (opcao === "2") {

        const indice = Number(prompt("Digite o índice do item:"));

        if (Number.isInteger(indice) && indice >= 0 && indice < itens.length) {

            alert("Item encontrado: " + itens[indice]);

        } else {
            alert("Índice inválido!");
        }

    } else if (opcao !== null) {
        alert("Opção inválida!");
    }
}

// UPDATE - Atualizar item
function atualizarItem() {

    if (itens.length === 0) {
        alert("Não existem itens cadastrados.");
        return;
    }

    const indice = Number(prompt("Digite o índice do item que deseja atualizar:"));

    if (!Number.isInteger(indice) || indice < 0 || indice >= itens.length) {
        alert("Índice inválido!");
        return;
    }

    const novoNome = prompt("Digite o novo nome do item:");

    if (novoNome === null || novoNome.trim() === "") {
        alert("Nome inválido!");
        return;
    }

    itens[indice] = novoNome.trim();

    alert("Item atualizado com sucesso!");

    mostrarLista();
}

// DELETE - Remover item
function menuRemoverItem() {

    if (itens.length === 0) {
        alert("Não existem itens para remover.");
        return;
    }

    const opcao = prompt(
        "Escolha como deseja remover:\n" +
        "1 - Remover primeiro item\n" +
        "2 - Remover último item\n" +
        "3 - Remover item específico"
    );

    if (opcao === "1") {

        itens.shift();

    } else if (opcao === "2") {

        itens.pop();

    } else if (opcao === "3") {

        const indice = Number(prompt("Digite o índice do item:"));

        if (!Number.isInteger(indice) || indice < 0 || indice >= itens.length) {
            alert("Índice inválido!");
            return;
        }

        itens.splice(indice, 1);

    } else {
        alert("Opção inválida!");
        return;
    }

    alert("Item removido com sucesso!");

    mostrarLista();
}

// Atualizar a lista na página
function mostrarLista() {

    const lista = document.getElementById("listaItens");

    lista.innerHTML = "";

    itens.forEach(function(item, indice) {

        const elemento = document.createElement("li");

        elemento.textContent = indice + " - " + item;

        lista.appendChild(elemento);

    });

}

// Sair do sistema
function sair() {

    sistemaAtivo = false;

    alert("Sistema encerrado!");

    document.body.innerHTML = "<h1>Sistema encerrado!</h1>";

}
