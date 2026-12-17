const WHATSAPP_NUMBER = "5587991817868";
const cart = [];
const cartCount = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");

function formatBRL(v) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function toggleCart(open) {
  cartDrawer.classList.toggle("open", open);
  overlay.classList.toggle("show", open);
}
function renderCart() {
  cartCount.textContent = cart.reduce((a, i) => a + i.qty, 0);
  if (!cart.length) {
    cartItemsEl.innerHTML = '<p class="empty-cart">Seu carrinho está vazio.</p>';
    cartTotalEl.textContent = "R$ 0,00";
    return;
  }
  let total = 0;
  cartItemsEl.innerHTML = "";
  cart.forEach((item, idx) => {
    total += item.price * item.qty;
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `<div><strong>${item.qty}x ${item.name}</strong><div>${formatBRL(item.price * item.qty)}</div></div><button type="button" data-remove="${idx}">Remover</button>`;
    cartItemsEl.appendChild(row);
  });
  cartTotalEl.textContent = formatBRL(total);
}
document.querySelectorAll(".add-to-cart").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = parseFloat(btn.dataset.price);
    const ex = cart.find((i) => i.name === name);
    if (ex) ex.qty += 1;
    else cart.push({ name, price, qty: 1 });
    renderCart();
    toggleCart(true);
  });
});
cartItemsEl.addEventListener("click", (e) => {
  if (e.target.dataset.remove !== undefined) {
    cart.splice(parseInt(e.target.dataset.remove, 10), 1);
    renderCart();
  }
});
document.getElementById("openCartBtn").addEventListener("click", () => toggleCart(true));
document.getElementById("closeCartBtn").addEventListener("click", () => toggleCart(false));
overlay.addEventListener("click", () => toggleCart(false));
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) return;
  const lines = cart.map((i) => `• ${i.qty}x ${i.name} (${formatBRL(i.price * i.qty)})`);
  const total = cart.reduce((a, i) => a + i.price * i.qty, 0);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Olá! Pedido Juliano Pizzaria:\n\n${lines.join("\n")}\n\n*Total: ${formatBRL(total)}*`)}`, "_blank");
});
let activeCategory = "todos";
const searchInput = document.getElementById("searchInput");
function filterMenu() {
  const q = (searchInput?.value || "").trim().toLowerCase();
  document.querySelectorAll(".menu-item").forEach((item) => {
    const ok = (activeCategory === "todos" || item.dataset.category === activeCategory) && (!q || item.textContent.toLowerCase().includes(q));
    item.classList.toggle("hidden", !ok);
  });
}
document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach((x) => x.classList.remove("active"));
  t.classList.add("active");
  activeCategory = t.dataset.category;
  filterMenu();
}));
searchInput?.addEventListener("input", filterMenu);
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("nav").classList.toggle("open"));
document.getElementById("contactForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  const msg = document.getElementById("contactMessage").value.trim();
  if (name.length < 2 || msg.length < 5) return;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Olá! Sou ${name}.\n\n${msg}`)}`, "_blank");
});
