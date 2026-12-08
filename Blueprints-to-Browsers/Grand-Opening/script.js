/* Assignment: SDC260 5.5 Project - Grand Opening
   Author: Roger Nguang Nanjoh
   Student ID: ROGNAN5104
   Last updated: December 8, 2026
   Purpose: Catalog, cart, coupons and demo form validation. */
'use strict';
const products = [
    ['bk001','The Galactic Chronicles','Science Fiction','A. Carter',2999,12,'Interstellar diplomacy adventure.'],
    ['bk002','Detective Noir','Mystery','J. Morgan',2499,25,'Mystery in a neon-lit city.'],
    ['bk003','The Enchanted Archive','Fantasy','L. Rivers',3499,8,'Illustrated collector edition.'],
    ['bk004','Moonlight Sentinel','Comic','M. Reed',1999,10,'A masked hero protects the city.'],
    ['bk005','The Lost Kingdom','Fantasy','S. Vale',3999,6,'A deluxe adventure edition.'],
    ['bk006','Cosmic Frontier','Comic','D. Lane',1599,15,'Space explorers face the unknown.'],
    ['bk007','The Clockwork Library','Steampunk','T. Finch',2799,9,'A mechanical mystery.'],
    ['bk008','Shadow City','Graphic Novel','R. Cole',2299,14,'An illustrated urban adventure.'],
    ['bk009','Ocean of Stars','Science Fiction','K. Stone',3299,7,'A voyage beyond the solar system.'],
    ['bk010','Legends of Ember','Comic','P. West',1899,20,'An epic tale of ancient heroes.']
].map(([id,title,genre,author,price,stock,description]) => ({id,title,genre,author,price,stock,description}));
const $ = id => document.getElementById(id);
// Separate this milestone's demo inventory from earlier assignments.
const key = 'collectible-grand-opening';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch (_) { /* Start fresh. */ }
let cart = {};
let sold = {};
for (const p of products) {
    const n = saved.sold?.[p.id];
    if (Number.isInteger(n) && n >= 0 && n <= p.stock) sold[p.id] = n;
}
const capacity = p => p.stock - (sold[p.id] || 0);
const available = p => capacity(p) - (cart[p.id] || 0);
for (const p of products) {
    const qty = saved.cart?.[p.id];
    if (Number.isInteger(qty) && qty > 0 && qty <= capacity(p)) cart[p.id] = qty;
}
const coupons = new Map([['READ10', 10], ['COMIC15', 15]]);
let code = coupons.has(saved.code) ? saved.code : '';
const money = cents => (cents / 100).toLocaleString('en-US',{style:'currency',currency:'USD'});
const price = p => Math.round(p.price * (100 - (coupons.get(code) || 0)) / 100);
function save() {
    try { localStorage.setItem(key, JSON.stringify({cart,code,sold})); }
    catch (_) { /* Storage unavailable; current page remains usable. */ }
}
// Update remaining inventory on the homepage and catalog.
function renderProducts() {
    document.querySelectorAll('[data-stock]').forEach(el => {
        const p = products.find(item => item.id === el.dataset.stock);
        if (p) el.textContent = `${available(p)} in stock`;
    });
    const target = $('catalog') || $('details');
    if (!target) return;
    const selected = location.hash.slice(1);
    target.innerHTML = '';
    // Generate product cards with a JavaScript loop.
    for (const p of products) {
        if ($('details') && selected && selected !== p.id) continue;
        const card = document.createElement('article');
        card.className = 'product-card';
        card.innerHTML = `<span class="eyebrow">${p.genre}</span><h2>${p.title}</h2><p>${p.description}</p><p>By ${p.author}</p><p>${code ? `<del>${money(p.price)}</del> ` : ''}<strong>${money(price(p))}</strong> · ${available(p)} in stock</p><a class="button secondary" href="product-details.html#${p.id}">View details</a> <button class="button" type="button">Add to cart</button>`;
        const button = card.querySelector('button');
        if (available(p) === 0) {
            card.classList.add('out-of-stock');
            card.title = 'Out of Stock';
            button.disabled = true;
            button.textContent = 'Out of Stock';
        }
        button.addEventListener('click', () => {
            if (available(p) <= 0) { $('cart-status').textContent = 'Stock limit reached.'; return; }
            cart[p.id] = (cart[p.id] || 0) + 1;
            save(); renderProducts(); updateCartCount(); $('cart-status').textContent = `${p.title} added to cart.`;
        });
        target.append(card);
    }
    if (!target.children.length) target.textContent = 'Product not found. Return to the catalog.';
}
function renderCart() {
    const target = $('cart-items') || $('order-items');
    if (!target) return;
    target.innerHTML = '';
    let subtotal = 0, total = 0;
    for (const p of products) {
        if (!cart[p.id]) continue;
        subtotal += p.price * cart[p.id]; total += price(p) * cart[p.id];
        const line = document.createElement('div'); line.className = 'cart-line';
        line.textContent = `${p.title} — ${cart[p.id]} × ${money(price(p))} = ${money(price(p)*cart[p.id])}`;
        if ($('cart-items')) {
            const label = document.createElement('label'); label.textContent = `Quantity for ${p.title}`;
            const input = document.createElement('input'); input.type = 'number'; input.min = 1; input.max = capacity(p); input.value = cart[p.id];
            label.append(input); line.append(label);
            input.addEventListener('change', () => { if (!input.checkValidity() || !input.value) { input.value = cart[p.id]; return; } cart[p.id] = Number(input.value); save(); renderCart(); updateCartCount(); });
            const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'button'; remove.textContent = `Remove ${p.title}`;
            remove.addEventListener('click', () => { delete cart[p.id]; save(); renderCart(); updateCartCount(); }); line.append(remove);
        }
        target.append(line);
    }
    if (!Object.keys(cart).length) target.textContent = 'Your cart is empty.';
    $('total').textContent = `Subtotal: ${money(subtotal)} | Discount: ${money(subtotal-total)} | Total: ${money(total)}`;
}
// Apply discounts from original prices; invalid codes reset the discount.
function applyCoupon() {
    const entered = $('coupon').value.trim().toUpperCase();
    code = coupons.has(entered) ? entered : '';
    $('coupon-status').textContent = code ? `${code} applied: ${coupons.get(code)}% off.` : entered ? 'Invalid coupon. Original prices restored.' : 'Coupon removed.';
    save(); renderProducts(); renderCart();
}
if ($('coupon')) { $('coupon').value = code; $('apply-coupon').addEventListener('click', applyCoupon); }
// Keep the navigation count and clear-cart control synchronized.
function updateCartCount() {
    const count = Object.values(cart).reduce((a,b) => a+b,0);
    document.querySelectorAll('nav a[href="cart.html"]').forEach(a => a.textContent = `Cart (${count})`);
    if ($('clear-cart')) $('clear-cart').disabled = !count;
}
if ($('clear-cart')) $('clear-cart').addEventListener('click', () => {
    cart = {};
    save(); renderCart(); updateCartCount();
    $('cart-status').textContent = 'Cart cleared. Reserved stock restored.';
});
renderProducts(); renderCart(); updateCartCount();
window.addEventListener('hashchange', renderProducts);
// Field-specific validation rules for fictional US checkout data.
const nameOK = v => /\p{L}/u.test(v) && /^[\p{L}\p{M} .'-]+$/u.test(v);
function cardOK(v) {
    const digits = v.replace(/[ -]/g,'');
    if (digits !== '4242424242424242') return false;
    let sum = 0;
    for (let i = digits.length - 1, double = false; i >= 0; i--, double = !double) {
        let n = Number(digits[i]); if (double) { n *= 2; if (n > 9) n -= 9; } sum += n;
    }
    return sum % 10 === 0;
}
function expiryOK(v) {
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(v)) return false;
    const [m,y] = v.split('/').map(Number); const now = new Date();
    return 2000+y > now.getFullYear() || (2000+y === now.getFullYear() && m >= now.getMonth()+1);
}
const states = 'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');
const rules = {
    'contact-name': [nameOK,'Enter a valid name.'], email: [v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),'Enter a valid email address.'],
    message: [v => v.length > 0,'Enter a message.'], 'full-name': [nameOK,'Enter a valid name.'],
    street: [v => /[\p{L}]/u.test(v) && v.length >= 3,'Enter a street address.'], city: [nameOK,'Enter a valid city.'],
    state: [v => states.includes(v.toUpperCase()),'Enter a valid US state abbreviation.'], zip: [v => /^\d{5}(-\d{4})?$/.test(v),'Enter a valid ZIP code.'],
    phone: [v => /^(?:\+?1[ .-]?)?(?:\(\d{3}\)|\d{3})[ .-]?\d{3}[ .-]?\d{4}$/.test(v),'Enter a valid US phone number.'],
    'card-name': [nameOK,'Enter a valid cardholder name.'], 'card-number': [cardOK,'Enter a valid demo card number.'], expiry: [expiryOK,'Enter a current or future MM/YY.'], cvv: [v => /^\d{3,4}$/.test(v),'Enter 3 or 4 digits.']
};
function validate(form) {
    let first = null;
    for (const field of form.querySelectorAll('input, textarea')) {
        const rule = rules[field.id]; if (!rule) continue;
        const v = field.value.trim();
        const error = !v ? (field.required ? 'This field is required.' : '') : (!rule[0](v) ? rule[1] : '');
        $(field.id+'-error').textContent = error;
        field.setAttribute('aria-describedby',field.id+'-error'); field.setAttribute('aria-invalid',String(Boolean(error)));
        if (error && !first) first = field;
    }
    if (first) first.focus();
    return !first;
}
function onSubmit(id, handler) { if ($(id)) $(id).addEventListener('submit', e => { e.preventDefault(); handler(e.currentTarget); }); }
onSubmit('contact-form', form => { const ok = validate(form); $('contact-status').textContent = ok ? 'Demo message validated. Nothing was sent.' : 'Correct the highlighted fields.'; if (ok) form.reset(); });
onSubmit('shipping-form', form => { $('shipping-status').textContent = validate(form) ? 'Shipping information validated.' : 'Correct the shipping fields.'; });
onSubmit('purchase-form', form => {
    const paymentOK = validate(form); const shippingOK = validate($('shipping-form'));
    if (!paymentOK || !shippingOK) { $('purchase-status').textContent = 'Correct the required fields.'; return; }
    if ($('coupon').value.trim().toUpperCase() !== code) applyCoupon();
    if ($('coupon').value.trim() && !code) { $('purchase-status').textContent = 'Remove or correct the invalid coupon.'; return; }
    if (!Object.keys(cart).length) { $('purchase-status').textContent = 'Add a product before checkout.'; return; }
    // Complete a simulated sale without restoring purchased stock.
    const count = Object.values(cart).reduce((a,b) => a+b,0);
    const total = products.reduce((sum,p) => sum + price(p)*(cart[p.id] || 0),0);
    const order = `DEMO-${Date.now()}`;
    for (const p of products) sold[p.id] = (sold[p.id] || 0) + (cart[p.id] || 0);
    cart = {}; code = ''; save(); form.reset(); $('shipping-form').reset(); renderCart(); updateCartCount(); $('coupon-status').textContent = ''; $('shipping-status').textContent = '';
    $('purchase-status').textContent = `Order ${order} confirmed. ${count} items purchased. Total: ${money(total)}. No payment was processed.`;
});
