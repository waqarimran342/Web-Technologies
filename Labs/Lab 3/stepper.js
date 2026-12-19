// Drill 1: quantity stepper (never goes below 1)

const minusBtn = document.getElementById("minus");
const plusBtn = document.getElementById("plus");
const qtyEl = document.getElementById("qty");

let quantity = 1;

function render() {
  qtyEl.textContent = quantity;           // show the number on the page
  minusBtn.disabled = quantity === 1;     // the minus button is switched off at 1
}

plusBtn.addEventListener("click", function () {
  quantity++;
  render();
});

minusBtn.addEventListener("click", function () {
  if (quantity > 1) {                     // never go below 1
    quantity--;
    render();
  }
});

render();