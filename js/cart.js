/* =====================
   Helpers LocalStorage
===================== */
function getCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  return cart.map(item => ({
    ...item,
    price: Number(item.price) || 0,
    quantity: Number(item.quantity) || 1
  }));
}


/* =====================
   Atualizar contador navbar
===================== */
function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  const el = document.getElementById("cart-count");
  if (el) el.textContent = count;
}

/* =====================
   Adicionar ao carrinho
===================== */

function addToCart(product) {
  const cart = getCart();
  const index = cart.findIndex(item => item.id === product.id);

  if (index >= 0) {
    cart[index].quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image: product.image,
      quantity: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

/* =====================
   Renderizar carrinho
===================== */
function renderCart() {
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotalEl = document.getElementById("cart-total");

  if (!cartItemsContainer || !cartTotalEl) return;

  const cart = getCart();
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Seu carrinho está vazio.</p>";
    cartTotalEl.textContent = "R$ 0,00";
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    const div = document.createElement("div");
    div.className = "cart-item";

div.innerHTML = `
<img src="${item.image || item.images?.[0]}">
  <div class="cart-info">
    <h3>${item.name}</h3>

    <div class="qty-control">
      <button onclick="decreaseQty(${index})">−</button>
      <span>${item.quantity}</span>
      <button onclick="increaseQty(${index})">+</button>
    </div>

    <strong>R$ ${subtotal.toFixed(2)}</strong>
  </div>
 <button class="remove-btn" onclick="removeFromCart(${item.id})">X</button>

`;


    cartItemsContainer.appendChild(div);
  });

  cartTotalEl.textContent = `R$ ${total.toFixed(2)}`;
}

/* =====================
   Remover item
===================== */
function removeFromCart(id) {
  const cart = getCart().filter(item => item.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

function increaseQty(index) {
  const cart = getCart();
  cart[index].quantity += 1;
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

function decreaseQty(index) {
  const cart = getCart();

  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    const confirmRemove = confirm("Deseja remover este item do carrinho?");
    if (!confirmRemove) return;
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartCount();
}


/* =====================
   Checkout
===================== */
function checkout() {
  const token = localStorage.getItem("token");

  if (!token) {
    localStorage.setItem("redirectAfterLogin", "cart.html");
    window.location.href = "login.html";
    return;
  }

  alert("Pedido realizado com sucesso 🚀");
  localStorage.removeItem("cart");
  updateCartCount();
  window.location.href = "index.html";
}

/* =====================
   Init
===================== */
renderCart();
updateCartCount();
