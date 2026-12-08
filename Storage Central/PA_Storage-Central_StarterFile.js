/*
    Assignment: 4.6 Performance Assessment - Storage Central
    Author: Roger Nugang Nanjoh
    Student ID: ROGNAN5104
    Date: December 7, 2026
    Purpose: Manage craft inventory, cart, session additions and last purchase cookies.
*/

// Product catalog: prices are in dollars; stock is initial inventory.
const products = [
    { id: 1, name: "Handmade Bookmark", price: 8, stock: 5, image: "bookmark.png", alt: "Handcrafted bookmark", description: "A thoughtful accessory for readers." },
    { id: 2, name: "Artisan Candle", price: 18, stock: 3, image: "candle.png", alt: "Handmade decorative candle", description: "A warm accent for your home." },
    { id: 3, name: "Craft Coasters", price: 16, stock: 4, image: "coasters.png", alt: "Handcrafted coaster set", description: "Protect surfaces with handmade style." },
    { id: 4, name: "Macrame Wall Hanging", price: 35, stock: 2, image: "macrame.png", alt: "Decorative macrame wall hanging", description: "A textured accent for your wall." },
    { id: 5, name: "Ceramic Mug", price: 22, stock: 4, image: "mug.png", alt: "Handcrafted ceramic mug", description: "Enjoy your favorite warm drink." },
    { id: 6, name: "Handmade Scarf", price: 28, stock: 1, image: "scarf.png", alt: "Handmade scarf", description: "A cozy handcrafted accessory." }
];

// Namespaced keys avoid collisions with other course projects.
const CART_KEY = "storageCentralCart";
const SOLD_KEY = "storageCentralSold";
const SESSION_KEY = "storageCentralItemsAdded";
const COOKIE_KEY = "storageCentralLastPurchase";
function readObject(key) {
    try { return JSON.parse(localStorage.getItem(key)) || {}; }
    catch { return {}; }
}
let cart = readObject(CART_KEY);
let sold = readObject(SOLD_KEY);
let sessionAdded = Number(sessionStorage.getItem(SESSION_KEY)) || 0;
const grid = document.getElementById("product-grid");
const cartItems = document.getElementById("cart-items");
const money = value => `$${value.toFixed(2)}`;

// Inventory is derived from original stock minus sold and reserved units.
function available(product) {
    return product.stock - (sold[product.id] || 0) - (cart[product.id] || 0);
}
function saveData() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    localStorage.setItem(SOLD_KEY, JSON.stringify(sold));
    sessionStorage.setItem(SESSION_KEY, String(sessionAdded));
}

// Out-of-stock cursor tooltip.
const tooltip = document.createElement("div");
tooltip.className = "mouse-tooltip";
tooltip.textContent = "Out of Stock";
document.body.appendChild(tooltip);
function renderProducts() {
    grid.innerHTML = "";
    tooltip.classList.remove("show");
    products.forEach(product => {
        const stock = available(product);
        const card = document.createElement("article");
        card.className = "product-card";
        if (stock <= 0) {
            card.classList.add("out-of-stock");
            card.addEventListener("mousemove", event => {
                tooltip.style.left = `${Math.min(event.clientX + 12, window.innerWidth - 120)}px`;
                tooltip.style.top = `${Math.min(event.clientY + 12, window.innerHeight - 45)}px`;
                tooltip.classList.add("show");
            });
            card.addEventListener("mouseleave", () => tooltip.classList.remove("show"));
        }
        card.innerHTML = `<img src="images/${product.image}" alt="${product.alt}">
            <div class="product-content"><h3>${product.name}</h3>
            <p>${product.description}</p><p>${money(product.price)}</p>
            <p>Available: ${stock}${stock <= 0 ? " - Out of Stock" : ""}</p>
            <button type="button" ${stock <= 0 ? "disabled" : ""} aria-label="Add ${product.name} to cart">Add to Cart</button></div>`;
        card.querySelector("button").addEventListener("click", () => changeQuantity(product.id, 1));
        grid.appendChild(card);
    });
}

// Additions increment the cumulative session counter; removals never decrement it.
function changeQuantity(id, delta) {
    const product = products.find(p => p.id === id);
    if (!product || (delta > 0 && available(product) <= 0)) return;
    const quantity = (cart[id] || 0) + delta;
    if (quantity <= 0) delete cart[id];
    else cart[id] = quantity;
    if (delta > 0) sessionAdded++;
    saveData();
    render();
    // Visual indication: a visible green status message confirms the addition.
    document.getElementById("notification").textContent = delta > 0
        ? `${product.name} added to cart successfully!` : `${product.name} removed from cart.`;
}
function totals() {
    return products.reduce((result, product) => {
        const quantity = cart[product.id] || 0;
        result.count += quantity;
        result.cost += quantity * product.price;
        return result;
    }, { count: 0, cost: 0 });
}
function renderCart() {
    cartItems.innerHTML = "";
    products.filter(p => cart[p.id] > 0).forEach(product => {
        const quantity = cart[product.id];
        const item = document.createElement("section");
        item.className = "cart-item";
        item.innerHTML = `<h3>${product.name}</h3><p>${money(product.price)} each | ${money(product.price * quantity)}</p>
            <div class="quantity-controls"><button type="button" aria-label="Decrease ${product.name}">-</button><span>${quantity}</span>
            <button type="button" aria-label="Increase ${product.name}" ${available(product) <= 0 ? "disabled" : ""}>+</button></div>`;
        const buttons = item.querySelectorAll("button");
        buttons[0].addEventListener("click", () => changeQuantity(product.id, -1));
        buttons[1].addEventListener("click", () => changeQuantity(product.id, 1));
        cartItems.appendChild(item);
    });
    const { count, cost } = totals();
    if (!count) cartItems.textContent = "Your cart is empty.";
    document.getElementById("cart-count").textContent = count;
    document.getElementById("cart-total").textContent = `Total: ${money(cost)}`;
    document.getElementById("session-count").textContent = `Items added this session: ${sessionAdded}`;
    document.getElementById("clear-cart").disabled = !count;
    document.getElementById("checkout").disabled = !count;
}

// Persistent cookie records only the most recent completed purchase.
function showLastPurchase() {
    const entry = document.cookie.split(";").map(s => s.trim()).find(s => s.startsWith(`${COOKIE_KEY}=`));
    let message = "No previous purchase yet.";
    if (entry) {
        try {
            const items = JSON.parse(decodeURIComponent(entry.slice(COOKIE_KEY.length + 1)));
            message = `Last purchased: ${items.map(item => `${item.name} x${item.quantity}`).join(", ")}`;
        } catch { /* Ignore invalid cookie data. */ }
    }
    document.getElementById("last-purchase").textContent = message;
}
function render() { renderProducts(); renderCart(); showLastPurchase(); }
document.getElementById("clear-cart").addEventListener("click", () => {
    cart = {}; // Reserved inventory becomes available again.
    saveData(); render();
    document.getElementById("notification").textContent = "Cart cleared. Stock restored.";
});
document.getElementById("checkout").addEventListener("click", () => {
    const { count, cost } = totals();
    if (!count) return;
    const purchased = products.filter(p => cart[p.id] > 0).map(p => ({ name: p.name, quantity: cart[p.id] }));
    document.cookie = `${COOKIE_KEY}=${encodeURIComponent(JSON.stringify(purchased))}; max-age=604800; path=/; SameSite=Lax`;
    // Purchased units remain sold; clearing the cart must not restore them.
    products.forEach(p => { sold[p.id] = (sold[p.id] || 0) + (cart[p.id] || 0); });
    cart = {};
    saveData(); render();
    alert(`Purchase complete!\nTotal items purchased: ${count}\nTotal cost: ${money(cost)}`);
    document.getElementById("notification").textContent = "Thank you for your purchase!";
});
// Initialize saved state and display the storefront.
saveData();
render();
