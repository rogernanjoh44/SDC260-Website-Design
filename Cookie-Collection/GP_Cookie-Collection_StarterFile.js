
/*
    Assignment: Guided Practice - Cookie Collection
    Author: Roger Nugang Nanjoh
    Student ID: ROGNAN5104
    Date: December 6, 2026
    Purpose: Creates bakery product cards, manages the
    shopping cart, saves and restores cart data using
    cookies, and provides cart animation.
*/

/* =========================================
   GLOBAL VARIABLES
========================================= */

// STEP 4 - Product Array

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
        alt: "Fresh apple pie"
    },
    {
        name: "Cinnamon Roll",
        description: "Soft cinnamon pastry drizzled with icing.",
        price: 4.25,
        image: "images/cinnamon.png",
        alt: "Cinnamon roll with icing"
    },
    {
        name: "Butter Croissant Duo",
        description: "Two flaky butter croissants.",
        price: 8.50,
        image: "images/croissant.png",
        alt: "Butter croissant"
    },
    {
        name: "Cookie Gift Box",
        description: "A gift box of chocolate chip cookies.",
        price: 12.00,
        image: "images/cookies.png",
        alt: "Chocolate chip cookies"
    },
    {
        name: "Cinnamon Roll Duo",
        description: "Two soft cinnamon rolls with icing.",
        price: 8.00,
        image: "images/cinnamon.png",
        alt: "Cinnamon roll with icing"
    }
];

/* =========================================
   SHOPPING CART ARRAY
========================================= */

// STEP 5

let cart = [];

/* =========================================
   DOM ELEMENT REFERENCES
========================================= */

// STEP 6

const productGrid = document.getElementById("menu");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const toggleCart = document.getElementById("toggle-cart");
const cartContent = document.getElementById("cart-content");
const cartWindow = document.querySelector(".cart-window");

/* =========================================
   DISPLAY PRODUCT CARDS
========================================= */

// STEP 7

function displayProducts() {

    productGrid.innerHTML = "";

    products.forEach((product, index) => {

        const card = document.createElement("article");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.alt;

        const details = document.createElement("div");
        details.className = "product-info product-details product-content";

        const title = document.createElement("h3");
        title.textContent = product.name;

        const description = document.createElement("p");
        description.textContent = product.description;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = `$${product.price.toFixed(2)}`;

        const button = document.createElement("button");
        button.type = "button";
        button.className = "add-to-cart add-to-cart-btn add-btn";
        button.textContent = "Add to Cart";

        button.setAttribute(
            "aria-label",
            `Add ${product.name} to cart`
        );

        button.addEventListener("click", () => {
            addToCart(index);
        });

        details.append(title, description, price, button);
        card.append(image, details);
        productGrid.appendChild(card);
    });
}

/* =========================================
   ADD PRODUCTS TO CART
========================================= */

// STEP 8

function addToCart(index) {

    const product = products[index];

    if (!product) {
        return;
    }

    const existingItem = cart.find(
        item => item.name === product.name
    );

    if (existingItem) {
        existingItem.quantity += 1;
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

        removeButton.type = "button";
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

    if (index < 0 || index >= cart.length) {
        return;
    }

    cart.splice(index, 1);

    updateCartDisplay();
    saveCartToCookies();
}

/* =========================================
   SAVE CART USING COOKIES
========================================= */

// STEP 11

function saveCartToCookies() {

    const cartString = JSON.stringify(cart);

    const encodedCart = encodeURIComponent(cartString);

    document.cookie =
        `bakeryCart=${encodedCart}; path=/; max-age=604800; SameSite=Lax`;
}

/* =========================================
   LOAD CART FROM COOKIE
========================================= */

// STEP 12

function loadCartFromCookies() {

    const cookies = document.cookie.split(";");

    const savedCookie = cookies.find(cookie =>
        cookie.trim().startsWith("bakeryCart=")
    );

    if (!savedCookie) {
        return;
    }

    const cookieValue = savedCookie
        .trim()
        .substring("bakeryCart=".length);

    try {

        const saved = JSON.parse(
            decodeURIComponent(cookieValue)
        );

        if (!Array.isArray(saved)) {
            cart = [];
            return;
        }

        // Validate saved data against the product catalog.

        cart = saved.flatMap(item => {

            const product = products.find(
                p => p.name === item?.name
            );

            if (
                product &&
                Number.isSafeInteger(item.quantity) &&
                item.quantity > 0
            ) {
                return [{
                    name: product.name,
                    price: product.price,
                    quantity: item.quantity
                }];
            }

            return [];
        });

    } catch (error) {

        console.warn("Unable to restore saved cart.", error);
        cart = [];
    }
}

/* =========================================
   COLLAPSIBLE CART WINDOW
========================================= */

let cartOpen = true;

/* =========================================
   TOGGLE CART OPEN AND CLOSED
========================================= */

toggleCart.setAttribute("aria-expanded", "true");
toggleCart.setAttribute("aria-controls", "cart-content");

toggleCart.addEventListener("click", () => {

    cartOpen = !cartOpen;

    if (cartOpen) {
        cartContent.style.display = "block";
    } else {
        cartContent.style.display = "none";
    }

    toggleCart.setAttribute(
        "aria-expanded",
        String(cartOpen)
    );
});

/* =========================================
   BOUNCE ANIMATION FUNCTION
========================================= */

// STEP 13

function bounceCart() {

    if (!cartWindow) {
        return;
    }

    // Respect reduced-motion accessibility preferences.

    if (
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
   INITIALIZE WEBSITE
========================================= */

// STEP 14

function initializeWebsite() {

    loadCartFromCookies();
    displayProducts();
    updateCartDisplay();

    console.log("Golden Crumb Bakery initialized successfully.");
}

initializeWebsite();

/* =========================================
   END OF JAVASCRIPT FILE
========================================= */
