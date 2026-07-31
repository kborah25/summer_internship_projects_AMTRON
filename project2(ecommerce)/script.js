function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  let cart = getCart();
  let count = cart.reduce((sum, item) => sum + item.quantity, 0);
  let countElem = document.getElementById('cart-count');
  if (countElem) {
    countElem.innerText = count;
  }
}

function addToCart(product) {
  let cart = getCart();
  let existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: parseFloat(product.price),
      quantity: 1
    });
  }

  saveCart(cart);
  alert(`${product.name} added to cart!`);
}

document.addEventListener("DOMContentLoaded", updateCartCount);
