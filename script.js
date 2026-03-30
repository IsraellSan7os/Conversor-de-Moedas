const USD = 5.24;
const EUR = 6.2;
const GBP = 6.94;

const amount = document.querySelector("input");
const currency = document.getElementById("currency");
const form = document.querySelector("form");
const result = document.getElementById("result");
const footer = document.querySelector("footer");
const description = document.getElementById("description");

amount.addEventListener("input", () => {
  const regex = /[^0-9,]/g;
  amount.value = amount.value.replace(regex, "");
  // console.log(amount.value);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  switch (currency.value) {
    case "USD":
      convetCurrency(amount.value, USD, "US$");
      break;
    case "EUR":
      convetCurrency(amount.value, EUR, "€");
      break;
    case "GBP":
      convetCurrency(amount.value, GBP, "£");
      break;
    default:
      break;
  }
});

function convetCurrency(amount, price, symbol) {
  try {
    let value = Number(amount.replace(",", "."));

    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`;

    let total = value * price;

    if (isNaN(total)) {
      return alert("Por favor, digite o valor corretamente para converter");
    }

    result.textContent = formatCurrencyBRL(total);

    footer.classList.add("show-result");
  } catch (error) {
    footer.classList.remove("show-result");
    console.log(error);
    alert("Não foi possivel converter. Tente novamente mais tarde!!");
  }
}

function formatCurrencyBRL(value) {
  return Number(value).toLocaleString("pt-Br", {
    style: "currency",
    currency: "BRL",
  });
}
