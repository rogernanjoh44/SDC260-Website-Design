/*
    Assignment: 4.5 Guided Practice - Storing Locally
    Author: Roger Nugang Nanjoh
    Student ID: ROGNAN5104
    Date: December 7, 2026
    Purpose: Renders reserved items and restores inventory when reservations expire.
*/

/* =========================================
     CART PAGE SCRIPT
     ---------------------------------------
     This file manages:
     - Cart rendering
     - Timer synchronization
     - Stock restoration
     - Page redirection
========================================= */


/* =========================================
     LOAD DATA FROM LOCAL STORAGE
     ---------------------------------------
     (These values are shared from index.html)
========================================= */

// Stored cart items from shopping page
const cart = JSON.parse(localStorage.getItem("cart")) || [];

// Product inventory with stock values
const products = JSON.parse(localStorage.getItem("products")) || [];

// Cart expiration timestamp (milliseconds)
let cartEndTime = localStorage.getItem("cartEndTime");


/* =========================================
    DOM REFERENCES
========================================= */
// Cart item container
const cartItems = document.getElementById("cart-items");

// Total price display
const cartTotal = document.getElementById("cart-total");

// Countdown timer display
const countdown = document.getElementById("countdown");


/* =========================================
     RENDER CART CONTENTS
========================================= */

// STEP 12
function displayCart() {
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
        total += item.price;
        const section = document.createElement("section");
        section.classList.add("cart-item");
        section.innerHTML = `<p>${item.name}</p><p>$${item.price.toFixed(2)}</p>`;
        cartItems.appendChild(section);
    });
    if (!cart.length) cartItems.textContent = "Your cart is empty.";
    cartTotal.textContent = `Total: $${total.toFixed(2)}`;
}


/* =========================================
     EXPIRE CART SESSION
========================================= */

// STEP 13
function expireCart() {
    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (product) product.stock++;
    });
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.removeItem("cart");
    localStorage.removeItem("cartEndTime");
    cartEndTime = null;
    alert("Your item reservations have ended. Stock availability may have changed.");
    window.location.href = "index.html";
}


/* =========================================
     SYNCHONIZE TIMER TO REAL-TIME
========================================= */
function updateTimer() {

    // Default display when no timer exists
    if (!cartEndTime) {
        countdown.textContent = "15:00";
        return;
    }

    const remaining = cartEndTime - Date.now();

    // If time has expired, trigger cleanup
    if (remaining <= 0) {
        expireCart();
        return;
    }

    const minutes = Math.floor(remaining / 1000 / 60);

    const seconds = Math.floor((remaining / 1000) % 60);

    // Format and display remaining time
    countdown.textContent =
        `${minutes}:${seconds
            .toString()
            .padStart(2, "0")}`;
}


/* =========================================
     INITIALIZATION
========================================= */

// Render cart on page load
displayCart();

// Initialize timer display
updateTimer();

// Update countdown every second
setInterval(updateTimer, 1000);
