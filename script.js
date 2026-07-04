/* =========================
   Mobile Navbar Toggle
========================= */
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

/* =========================
   Cart Utilities
========================= */
function getCart() {
  return JSON.parse(localStorage.getItem("foodieCart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("foodieCart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.querySelectorAll("#cart-count").forEach((countEl) => {
    countEl.textContent = totalItems;
  });
}

function addToCart(item) {
  const cart = getCart();
  const existingItem = cart.find((cartItem) => cartItem.id === item.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  saveCart(cart);
  alert(`${item.name} added to cart!`);
}

function changeQuantity(id, change) {
  let cart = getCart();

  cart = cart.map((item) => {
    if (item.id === id) {
      return { ...item, quantity: item.quantity + change };
    }
    return item;
  }).filter((item) => item.quantity > 0);

  saveCart(cart);
  renderCartItems();
}

function removeFromCart(id) {
  const cart = getCart().filter((item) => item.id !== id);
  saveCart(cart);
  renderCartItems();
}

/* =========================
   Add to Cart Buttons
========================= */
const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const item = {
      id: button.dataset.id,
      name: button.dataset.name,
      price: Number(button.dataset.price),
      image: button.dataset.image,
    };
    addToCart(item);
  });
});

/* =========================
   Render Cart Page
========================= */
function renderCartItems() {
  const cartContainer = document.getElementById("cart-items");
  const subtotalEl = document.getElementById("subtotal");
  const totalEl = document.getElementById("total");
  const deliveryFeeEl = document.getElementById("deliveryFee");

  if (!cartContainer) return;

  const cart = getCart();
  const deliveryFee = cart.length > 0 ? 40 : 0;
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal + deliveryFee;

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="card empty-cart">
        <h3>Your cart is empty</h3>
        <p>Add some delicious food items from the home page.</p>
        <a href="index.html" class="btn">Browse Menu</a>
      </div>
    `;
  } else {
    cartContainer.innerHTML = cart.map((item) => `
      <div class="card cart-card">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-card-content">
          <h3>${item.name}</h3>
          <p>Freshly prepared and delivered hot to your doorstep.</p>

          <div class="cart-bottom">
            <span class="cart-price">₹${item.price}</span>

            <div class="cart-actions">
              <button class="qty-btn" onclick="changeQuantity('${item.id}', -1)">-</button>
              <span class="qty">${item.quantity}</span>
              <button class="qty-btn" onclick="changeQuantity('${item.id}', 1)">+</button>
            </div>

            <button class="remove-btn" onclick="removeFromCart('${item.id}')">
              Remove
            </button>
          </div>
        </div>
      </div>
    `).join("");
  }

  if (subtotalEl) subtotalEl.textContent = `₹${subtotal}`;
  if (deliveryFeeEl) deliveryFeeEl.textContent = `₹${deliveryFee}`;
  if (totalEl) totalEl.textContent = `₹${total}`;
}

/* =========================
   Contact Form Validation
========================= */
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const successMessage = document.getElementById("successMessage");

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    if (name.value.trim() === "") {
      nameError.textContent = "Please enter your name";
      isValid = false;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (email.value.trim() === "") {
      emailError.textContent = "Please enter your email";
      isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
      emailError.textContent = "Please enter a valid email address";
      isValid = false;
    }

    if (message.value.trim() === "") {
      messageError.textContent = "Please enter your message";
      isValid = false;
    } else if (message.value.trim().length < 10) {
      messageError.textContent = "Message should be at least 10 characters";
      isValid = false;
    }

    if (isValid) {
      successMessage.textContent = "Message sent successfully!";
      contactForm.reset();
    }
  });
}

/* =========================
   Checkout Button
========================= */
const checkoutBtn = document.getElementById("checkoutBtn");

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    const cart = getCart();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    alert("Order placed successfully! Thank you for ordering with FoodieExpress.");
    localStorage.removeItem("foodieCart");
    renderCartItems();
    updateCartCount();
  });
}

/* =========================
   Initial Load
========================= */
updateCartCount();
renderCartItems();