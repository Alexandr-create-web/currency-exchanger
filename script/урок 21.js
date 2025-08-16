const exchangeRates = {
    USD: { EUR: 0.93, GBP: 0.79, JPY: 151.42, RUB: 92.50, CNY: 7.24, USD: 1 },
    EUR: { USD: 1.07, GBP: 0.85, JPY: 162.82, RUB: 99.46, CNY: 7.78, EUR: 1 },
    GBP: { USD: 1.27, EUR: 1.18, JPY: 191.67, RUB: 117.09, CNY: 9.16, GBP: 1 },
    JPY: { USD: 0.0066, EUR: 0.0061, GBP: 0.0052, RUB: 0.61, CNY: 0.048, JPY: 1 },
    RUB: { USD: 0.011, EUR: 0.010, GBP: 0.0085, JPY: 1.64, CNY: 0.078, RUB: 1 },
    CNY: { USD: 0.14, EUR: 0.13, GBP: 0.11, JPY: 20.83, RUB: 12.82, CNY: 1 }
};

const fromSelect = document.getElementById('from');
const toSelect = document.getElementById('to');
const amountInput = document.getElementById('amount');
const calculateBtn = document.getElementById('calculate');
const resultDiv = document.getElementById('result');
const amountError = document.getElementById('amount-error');

// Заполняем селекты валютами
function populateSelects() {
    // Получаем список валют
    const currencies = Object.keys(exchangeRates);
    
    // Заполняем селекты
    currencies.forEach(currency => {
        const option1 = document.createElement('option');
        option1.value = currency;
        option1.textContent = currency;
        fromSelect.appendChild(option1);
        
        const option2 = document.createElement('option');
        option2.value = currency;
        option2.textContent = currency;
        toSelect.appendChild(option2);
    });
    
    // Устанавливаем разные значения по умолчанию
    fromSelect.value = 'USD';
    toSelect.value = 'EUR';
}

function updateToOptions() {
    const selectedFrom = fromSelect.value;
    const currentTo = toSelect.value;
    
    // Если выбранная валюта в "to" совпадает с "from", находим другую доступную
    if (selectedFrom === currentTo) {
        const currencies = Object.keys(exchangeRates);
        for (const currency of currencies) {
            if (currency !== selectedFrom) {
                toSelect.value = currency;
                break;
            }
        }
    }
}

// Аналогично для первого селекта
function updateFromOptions() {
    const selectedTo = toSelect.value;
    const currentFrom = fromSelect.value;
    
    if (selectedTo === currentFrom) {
        const currencies = Object.keys(exchangeRates);
        for (const currency of currencies) {
            if (currency !== selectedTo) {
                fromSelect.value = currency;
                break;
            }
        }
    }
}


function convertCurrency(amount, fromCurrency, toCurrency) {
    return amount * exchangeRates[fromCurrency][toCurrency];
}


function validateInput() {
    const amount = parseFloat(amountInput.value);
    
    if (isNaN(amount)) {
        amountError.textContent = 'Введите число';
        return false;
    }
    
    if (amount <= 0) {
        amountError.textContent = 'Сумма должна быть больше нуля';
        return false;
    }
    
    amountError.textContent = '';
    return true;
}


calculateBtn.addEventListener('click', function() {
    if (!validateInput()) return;
    
    const amount = parseFloat(amountInput.value);
    const fromCurrency = fromSelect.value;
    const toCurrency = toSelect.value;
    
    const result = convertCurrency(amount, fromCurrency, toCurrency);
    resultDiv.textContent = `${amount.toFixed(2)} ${fromCurrency} = ${result.toFixed(2)} ${toCurrency}`;
});


fromSelect.addEventListener('change', updateToOptions);
toSelect.addEventListener('change', updateFromOptions);


amountInput.addEventListener('input', function() {
    if (validateInput()) {
        calculateBtn.click();
    }
});

fromSelect.addEventListener('change', function() {
    if (amountInput.value && validateInput()) {
        calculateBtn.click();
    }
});

toSelect.addEventListener('change', function() {
    if (amountInput.value && validateInput()) {
        calculateBtn.click();
    }
});


window.addEventListener('load', populateSelects);