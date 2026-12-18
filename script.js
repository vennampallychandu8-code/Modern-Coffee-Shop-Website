
let count = 0;
let total = 0;

function addCart(name, price) {
  count++;
  total += price;
  document.getElementById("cart").textContent =
    `Cart: ${count} items | Total: ₹${total}`;
  alert(name + " added to cart!");
}
