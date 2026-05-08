const products = [
  { id: 1, name: "Laptop", price: 45000, image: "💻" },
  { id: 2, name: "Phone", price: 15000, image: "📱" },
  { id: 3, name: "Headphones", price: 2500, image: "🎧" },
  { id: 4, name: "Keyboard", price: 1200, image: "⌨️" },
  { id: 5, name: "Mouse", price: 800, image: "🖱️" },
  { id: 6, name: "Speaker", price: 3000, image: "🔊" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productContainer = document.getElementById("product-container");
const cartContainer = document.getElementById("cart-container");
const totalElement = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const clearCartBtn = document.getElementById("clear-cart");
const checkoutBtn = document.getElementById("checkout-btn");
const searchInput = document.getElementById("search-input");

// Render products to the page
function displayProducts(filteredProducts = products) {
  productContainer.innerHTML = "";
  filteredProducts.forEach(product => {
    const isInCart = cart.find(item => item.id === product.id);
    const productCard = document.createElement("div");
    productCard.classList.add("product-card");
    productCard.innerHTML = `
      <div class="product-image">${product.image}</div>
      <h3>${product.name}</h3>
      <p>₱${product.price.toLocaleString()}</p>
      <button onclick="addToCart(${product.id})" ${isInCart ? 'disabled' : ''}>
        ${isInCart ? 'In Cart' : 'Add to Cart'}
      </button>
    `;
    productContainer.appendChild(productCard);
  });
}

// Add product to cart
window.addToCart = (id) => {
  const product = products.find(p => p.id === id);
  cart.push({ ...product, quantity: 1 });
  updateCart();
};


function updateCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  displayProducts(); // Refresh buttons
}


function renderCart() {
  cartContainer.innerHTML = "";
  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cart.forEach(item => {
      total += item.price * item.quantity;
      count += item.quantity;
      const cartItem = document.createElement("div");
      cartItem.classList.add("cart-item");
      cartItem.innerHTML = `
        <p><strong>${item.name}</strong> - ₱${item.price.toLocaleString()}</p>
        <p>Qty: ${item.quantity}</p>
        <button onclick="changeQuantity(${item.id}, 1)">+</button>
        <button onclick="changeQuantity(${item.id}, -1)">-</button>
        <button style="background:red" onclick="removeFromCart(${item.id})">Remove</button>
      `;
      cartContainer.appendChild(cartItem);
    });
  }
  
  totalElement.innerText = '₱${total.toLocaleString()}';
  cartCount.innerText = count;
}

window.changeQuantity = (id, change) => {
  const item = cart.find(p => p.id === id);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(id);
    } else {
      updateCart();
    }
  }
};

window.removeFromCart = (id) => {
  cart = cart.filter(item => item.id !== id);
  updateCart();
};


searchInput.addEventListener("input", (e) => {
  const term = e.target.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(term));
  displayProducts(filtered);
});

clearCartBtn.addEventListener("click", () => {
  cart = [];
  updateCart();
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length > 0) {
    alert("Thank you for your purchase!");
    cart = [];
    updateCart();
  } else {
    alert("Cart is empty!");
  }
});


displayProducts();
renderCart();
