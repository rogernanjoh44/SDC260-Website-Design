
/*
    Assignment: Guided Practice - Cookie Collection
    Author: Roger Nugang Nanjoh
    Student ID: ROGNAN5104
    Date: December 6, 2026
    Purpose: Creates product cards, updates the shopping cart
    and saves cart data in a seven-day cookie.
*/

/* =========================================
     GLOBAL VARIABLES
========================================= */

// STEP 4

// Products
const products = [
    {
        name: "Butter Croissant",
        description: "Flaky layers baked with rich European butter.",
        price: 4.50,
        image: "images/croissant.png",
        alt: "Fresh buttery croissant"
    },
    {
        name: "Vanilla Cupcake",
        description: "Classic vanilla cake topped with creamy frosting.",
        price: 3.75,
        image: "images/cupcake.png",
        alt: "Vanilla cupcake with frosting"
    },
    {
        name: "Artisan Bread",
        description: "Handcrafted sourdough with a crispy crust.",
        price: 6.25,
        image: "images/bread.png",
        alt: "Fresh artisan bread loaf"
    },
    {
        name: "Chocolate Chip Cookies",
        description: "Soft baked cookies filled with chocolate chunks.",
        price: 5.00,
        image: "images/cookies.png",
        alt: "Chocolate chip cookies"
    },
    {
        name: "Apple Pie Slice",
        description: "Classic cinnamon apple pie with flaky crust.",
        price: 4.95,
        image: "images/pie.png",
        alt: "Apple pie slice"
    },
    {
        name: "Cinnamon Roll",
        description: "Soft cinnamon pastry drizzled with icing.",
        price: 4.25,
        image: "images/cinnamon-roll.png",
        alt: "Warm cinnamon roll"
    },
    {
        name: "Butter Croissant Duo",
        description: "Two flaky butter croissants.",
        price: 8.50,
        image: "images/croissant.png",
        alt: "Butter croissant representing the two-piece offer"
    },
    {
        name: "Cookie Gift Box",
        description: "A gift box of chocolate chip cookies.",
        price: 12.00,
        image: "images/cookies.png",
        alt: "Chocolate chip cookies representing the gift box"
    },
    {
        name: "Cinnamon Roll Duo",
        description: "Two soft cinnamon rolls with icing.",
        price: 8.00,
        image: "images/cinnamon-roll.png",
        alt: "Iced cinnamon roll representing the two-piece offer"
    }
];

// Cart array
let cart = [];

// STEP 5
const productGrid = document.querySelector(".product-grid");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const toggleCart = document.getElementById("toggle-cart");
const cartContent = document.getElementById("cart-content");
const cartWindow = document.querySelector(".cart-window");


/* =========================================
     LOAD PAGE CONTENT
========================================= */

// STEP 6
window.addEventListener("DOMContentLoaded", () => {
    toggleCart.setAttribute("aria-expanded", "true");
    toggleCart.setAttribute("aria-controls", "cart-content");

    displayProducts();
    loadCartFromCookies();
    updateCartDisplay();
});


/* =========================================
     DYNAMICALLY CREATE PRODUCT CARDS
========================================= */

// STEP 7
function displayProducts() {
    products.forEach(product => {
        const article = document.createElement("article");

        article.classList.add("card");

        article.innerHTML = `
            <img src="${product.image}" alt="${product.alt}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <span>$${product.price.toFixed(2)}</span>
            <button class="add-cart">Add to Cart</button>
        `;

        const button = article.querySelector(".add-cart");

        button.addEventListener("click", () => {
            addToCart(product);
        });

        productGrid.appendChild(article);
    });
}


/* =========================================
     ADD PRODUCT TO CART
========================================= */

// STEP 8
function addToCart(product) {
    const existingItem = cart.find(
        item => item.name === product.name
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    updateCartDisplay();
    saveCartToCookies();
    bounceCart();
}


/* =========================================
     UPDATE CART DISPLAY
========================================= */

// STEP 9
function updateCartDisplay() {
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        const li = document.createElement("li");

        const itemTotal = item.price * item.quantity;

        total += itemTotal;
        count += item.quantity;

        const span = document.createElement("span");

        span.textContent =
            `${item.name} x${item.quantity} ($${itemTotal.toFixed(2)})`;

        const removeButton = document.createElement("button");

        removeButton.className = "remove-btn";
        removeButton.textContent = "Remove";

        removeButton.setAttribute(
            "aria-label",
            `Remove ${item.name}`
        );

        removeButton.addEventListener("click", () => {
            removeItem(index);
        });

        li.append(span, removeButton);
        cartItems.appendChild(li);
    });

    cartTotal.textContent = `Total: $${total.toFixed(2)}`;
    cartCount.textContent = count;
}


/* =========================================
     REMOVE ITEMS FROM CART
========================================= */

// STEP 10
function removeItem(index) {
    cart.splice(index, 1);

    updateCartDisplay();
    saveCartToCookies();
}


/* =========================================
     SAVE CART USING COOKIES
========================================= */

// STEP 11
function saveCartToCookies() {
    const cartString = encodeURIComponent(
        JSON.stringify(cart)
    );

    // 604800 seconds equals seven days.
    document.cookie =
        `bakeryCart=${cartString}; path=/; max-age=604800; SameSite=Lax`;
}


/* =========================================
     LOAD CART FROM COOKIE
========================================= */

// STEP 12
function loadCartFromCookies() {
    const cookies = document.cookie.split(";");

    cookies.forEach(cookie => {
        const trimmedCookie = cookie.trim();

        if (trimmedCookie.startsWith("bakeryCart=")) {
            const cookieValue = trimmedCookie.substring(
                "bakeryCart=".length
            );

            try {
                const saved = JSON.parse(
                    cookieValue.startsWith("%")
                        ? decodeURIComponent(cookieValue)
                        : cookieValue
                );

                if (!Array.isArray(saved)) {
                    return;
                }

                // Validate saved cookie data against
                // the known product catalog.
                cart = saved.flatMap(item => {
                    const product = products.find(
                        p => p.name === item?.name
                    );

                    return product &&
                        Number.isSafeInteger(item.quantity) &&
                        item.quantity > 0
                        ? [{
                            name: product.name,
                            price: product.price,
                            quantity: item.quantity
                        }]
                        : [];
                });

            } catch (error) {
                cart = [];
            }
        }
    });
}


/* =========================================
     COLLAPSIBLE CART WINDOW
========================================= */

let cartOpen = true;


/* =========================================
     TOGGLE CART OPEN/CLOSED
========================================= */

toggleCart.addEventListener("click", () => {

    // Flip cart visibility state on click.
    cartOpen = !cartOpen;

    toggleCart.setAttribute(
        "aria-expanded",
        String(cartOpen)
    );

    // Display or hide the shopping cart.
    if (cartOpen) {
        cartContent.style.display = "block";
    } else {
        cartContent.style.display = "none";
    }
});


/* =========================================
     BOUNCE ANIMATION FUNCTION
========================================= */

// STEP 13
function bounceCart() {

    // Respect reduced-motion accessibility preferences.
    if (
        !cartWindow ||
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {
        return;
    }

    cartWindow.classList.remove("bounce");

    // Force reflow so the animation can restart.
    void cartWindow.offsetWidth;

    cartWindow.classList.add("bounce");
}


/* =========================================
     END OF JAVASCRIPT FILE
========================================= */
