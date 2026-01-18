// Cotação de moeda do dia.
const dolar = 5.25
const euro = 5.50
const libra = 6.20

// Obtendo elementos do formulário.
const form = document.querySelector('form')
const amount = document.getElementById('amount')
const currency = document.getElementById('currency')
const footer = document.querySelector('main footer')
const description = document.getElementById('description')
const result = document.getElementById('result')

// Tratando evento de entrada no campo de valor
amount.addEventListener('input', () => {
    const hasCharactersRegex = /\D+/g;
    amount.value = amount.value.replace(hasCharactersRegex, '')
});

// Tratando evento de envio do formulário.
form.onsubmit = (event) => {
    event.preventDefault()

    switch (currency.value) {
        case 'USD':
            convertCurrency(amount.value, dolar, 'US$')
            break;
        case 'EUR':
            convertCurrency(amount.value, euro, '€')
            break;
        case 'GBP':
            convertCurrency(amount.value, libra, '£')
            break;
    }
}

// Função para converter moeda.
function convertCurrency(_amount, price, symbol) {
    try {
        description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`
        
        // Calculando valor total.
        let total = _amount * price
        total = formatCurrencyBRL(total).replace('R$', '')

        // Exibindo resultado total.
        result.textContent = `${total} Reais`
        
        // formatar o valor total.
        footer.classList.add('show-result');

    } catch (error) {
        // Ocultar rodapé se ocorrer erro
        footer.classList.remove('show-result')
        console.error(error);
        alert('Ocorreu um erro ao converter a moeda. Por favor, tente novamente.')
    }
}

// Função para formatar valor em real brasileiro (BRL).
function formatCurrencyBRL(value) {
     return Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}