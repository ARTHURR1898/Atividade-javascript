let vendas = [];
let idAtual = 1;

function formatarMoeda(valor) {
    return `R$ ${valor.toFixed(2)}`;
}

function cadastrarVenda() {
    const inputNome = document.getElementById('nomeVendedor');
    const inputValor = document.getElementById('valorVenda');
    const nome = inputNome.value.trim();
    const valor = parseFloat(inputValor.value);

    if (nome === '' || inputValor.value === '') {
        alert('Atenção: Todos os campos devem ser preenchidos!');
        return;
    }

    if (isNaN(valor) || valor <= 0) {
        alert('Atenção: O valor da venda deve ser um número válido e maior que zero!');
        return;
    }

    const desconto = valor * 0.10;
    const valorFinal = valor - desconto;
    
    const dataHoraAtual = new Date().toLocaleString('pt-BR');

    const novaVenda = {
        id: idAtual++,
        vendedor: nome,
        valor: valor,
        desconto: desconto,
        valorFinal: valorFinal,
        data: dataHoraAtual
    };

    vendas.push(novaVenda);
    atualizarTabela();

    inputNome.value = '';
    inputValor.value = '';
    inputNome.focus();
}

function atualizarTabela() {
    const tbody = document.getElementById('tabelaCorpo');
    tbody.innerHTML = '';

    vendas.forEach(venda => {
        const tr = document.createElement('tr');
        
        tr.innerHTML = `
            <td>${venda.id}</td>
            <td>${venda.vendedor}</td>
            <td>${formatarMoeda(venda.valor)}</td>
            <td>${formatarMoeda(venda.desconto)}</td>
            <td>${formatarMoeda(venda.valorFinal)}</td>
            <td>${venda.data}</td>
            <td><button class="btn-remover" onclick="removerItem(${venda.id})">Remover</button></td>
        `;
        
        tbody.appendChild(tr);
    });
}

function removerItem(id) {
    vendas = vendas.filter(venda => venda.id !== id);
    atualizarTabela();
}

function removerUltimo() {
    if (vendas.length === 0) {
        alert('Aviso: A lista já está vazia, não há o que remover.');
        return;
    }
    vendas.pop();
    atualizarTabela();
}

function limparTudo() {
    if (vendas.length === 0) {
        alert('Aviso: A lista já está vazia.');
        return;
    }
    if (confirm('Tem certeza que deseja remover todas as vendas cadastradas?')) {
        vendas = [];
        atualizarTabela();
    }
}