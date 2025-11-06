// Sample products
const products = [
  { id: 1, name: "Wireless Headphones", price: 59.99, img: "https://via.placeholder.com/200x150?text=Headphones" },
  { id: 2, name: "Smart Watch", price: 99.99, img: "https://via.placeholder.com/200x150?text=Smart+Watch" },
  { id: 3, name: "Bluetooth Speaker", price: 39.99, img: "https://via.placeholder.com/200x150?text=Speaker" },
  { id: 4, name: "Gaming Mouse", price: 29.99, img: "https://via.placeholder.com/200x150?text=Mouse" },
];

const productList = document.getElementById("product-list");
const cartModal = document.getElementById("cart-modal");
const cartBtn = document.getElementById("cart-btn");
const closeModal = document.querySelector(".close");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

let cart = [];

// Display products
products.forEach(product => {
  const div = document.createElement("div");
  div.classList.add("product");
  div.innerHTML = `
    <img src="${product.img}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p class="price">$${product.price.toFixed(2)}</p>
    <button onclick="addToCart(${product.id})">Add to Cart</button>
  `;
  productList.appendChild(div);
});

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(i => i.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
}

// Update cart display
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}
      <button onclick="removeFromCart(${item.id})">❌</button>
    `;
    cartItems.appendChild(li);
  });

  cartTotal.textContent = total.toFixed(2);
  cartCount.textContent = cart.reduce((sum, i) => sum + i.quantity, 0);
}

// Remove item
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// Modal controls
cartBtn.onclick = () => cartModal.style.display = "flex";
closeModal.onclick = () => cartModal.style.display = "none";
window.onclick = e => { if (e.target === cartModal) cartModal.style.display = "none"; };
