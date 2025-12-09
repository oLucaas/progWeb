// SIMULAÇÃO DE DADOS: O extrato real viria de uma API.
const allTransactions = [
    // Transação de Alto Valor (DESTAQUE)
    { id: 1, desc: 'Compra - Notebook Pro', date: '23/Out - 15:45', amount: -6500.00 },
    // Transação de Alto Valor (DESTAQUE)
    { id: 2, desc: 'Investimento Renda Fixa', date: '22/Out - 12:00', amount: -5100.00 },
    // Transações Normais
    { id: 3, desc: 'Transferência Recebida', date: '24/Out - 10:30', amount: 350.00 },
    { id: 4, desc: 'Pagamento - Energia', date: '23/Out - 08:00', amount: -150.90 },
    { id: 5, desc: 'Internet Claro Fibra', date: '22/Out - 09:30', amount: -109.90 },
    { id: 6, desc: 'Restaurante Fim de Semana', date: '21/Out - 19:00', amount: -85.00 },
    // Mais dados para simular o Lazy Loading
    { id: 7, desc: 'Depósito em Cheque', date: '20/Out - 11:15', amount: 1500.00 },
    { id: 8, desc: 'Saque 24h', date: '19/Out - 10:00', amount: -200.00 },
    { id: 9, desc: 'Mensalidade Academia', date: '18/Out - 07:00', amount: -120.00 },
    { id: 10, desc: 'Compra - Livraria', date: '17/Out - 16:30', amount: -75.00 },
    { id: 11, desc: 'Aluguel', date: '15/Out - 14:00', amount: -1800.00 },
    { id: 12, desc: 'Recebimento de Freelance', date: '14/Out - 09:00', amount: 4500.00 },
    // Transação de Alto Valor (DESTAQUE - fora da carga inicial)
    { id: 13, desc: 'Compra - Nova TV OLED', date: '13/Out - 18:00', amount: -7200.00 }, 
];

const TRANSACTIONS_PER_LOAD = 5; // Define quantos itens carregar por vez
let currentIndex = 0; // Ponto inicial para o carregamento

const listContainer = document.getElementById('transacoes-lista');
const loadMoreBtn = document.getElementById('load-more-btn');
const loadingMessage = document.getElementById('loading-message');

/**
 * Função para formatar o valor monetário.
 * @param {number} amount - Valor da transação.
 * @returns {string} Valor formatado em BRL.
 */
function formatCurrency(amount) {
    const isNegative = amount < 0;
    const absAmount = Math.abs(amount);

    const formatted = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(absAmount);

    return isNegative ? `-${formatted}` : formatted;
}

/**
 * Cria o elemento HTML para uma única transação.
 * @param {object} tx - Objeto da transação.
 * @returns {string} String HTML da transação.
 */
function createTransactionHTML(tx) {
    const isHighValue = Math.abs(tx.amount) > 5000; // Lógica de Destaque
    const isPositive = tx.amount >= 0;

    const valorClass = isPositive ? 'valor--positivo' : 'valor--negativo';
    const highValueClass = isHighValue ? 'transacao--alto-valor' : '';

    return `
        <div class="transacao ${highValueClass}" data-id="${tx.id}">
            <div class="info">
                <span class="descricao">${tx.desc}</span>
                <span class="data">${tx.date}</span>
            </div>
            <div class="valor ${valorClass}">${formatCurrency(tx.amount)}</div>
        </div>
    `;
}

/**
 * Implementa o Lazy Loading: Carrega um novo lote de transações.
 */
function loadTransactions() {
    // Simula uma pequena latência de rede para carregar dados
    loadingMessage.style.display = 'block';
    loadMoreBtn.disabled = true;

    setTimeout(() => {
        const nextBatch = allTransactions.slice(currentIndex, currentIndex + TRANSACTIONS_PER_LOAD);
        let htmlToInsert = '';

        nextBatch.forEach(tx => {
            htmlToInsert += createTransactionHTML(tx);
        });

        // Adiciona os novos itens ao container
        listContainer.insertAdjacentHTML('beforeend', htmlToInsert);

        // Atualiza o índice
        currentIndex += nextBatch.length;

        // Verifica se há mais itens para carregar
        if (currentIndex >= allTransactions.length) {
            loadMoreBtn.style.display = 'none'; // Esconde o botão
            alert("Todas as transações foram carregadas.");
        } else {
            loadMoreBtn.disabled = false;
        }
        
        loadingMessage.style.display = 'none';

    }, 500); // 500ms de atraso simulado
}

// --- Event Listeners e Inicialização ---

// 1. Carrega o primeiro lote de transações assim que a página é carregada
document.addEventListener('DOMContentLoaded', () => {
    loadTransactions(); 
});

// 2. Adiciona o listener ao botão
loadMoreBtn.addEventListener('click', loadTransactions);