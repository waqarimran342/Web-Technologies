// utils/formatPrice.js: 3000 -> "Rs. 3,000.00" (always two decimals)
function formatPrice(amount) {
  return "Rs. " + amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

module.exports = formatPrice;
