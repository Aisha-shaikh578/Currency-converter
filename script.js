const fromCurrency = document.getElementById('fromCurrency');
const firstVal = document.getElementById('firstVal');

const toCurrency = document.getElementById('toCurrency');
const secondVal = document.getElementById('secondVal');
const exchangeRate = document.getElementById('exchangeRate');

updateRate();    //User can see the default currency option when the page loads

function updateRate() {
  fetch(`https://v6.exchangerate-api.com/v6/a58730f77021d2285cbf2543/latest/${fromCurrency.value}`).then((res) => res.json()).then((data) => {
    const rate = data.conversion_rates[toCurrency.value];
    console.log(rate);
    exchangeRate.innerText = `1 ${fromCurrency.value} = ${rate + ' ' +toCurrency.value}`;

    secondVal.value = (firstVal.value * rate).toFixed(2);
 });
}

fromCurrency.addEventListener('change', updateRate);
toCurrency.addEventListener('change', updateRate);
firstVal.addEventListener('input', updateRate);