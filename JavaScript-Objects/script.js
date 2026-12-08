
/*
    Assignment: 5.2 In-Class Activity - JavaScript Objects
    Author: Roger Nguang Nanjoh
    Student ID: ROGNAN5104
    Date: December 8, 2026
    Purpose: Store book information and dynamically update
             the webpage using JavaScript object properties.
*/

"use strict";

// Book product object
const book = {
    id: 101,
    title: "Atomic Habits",
    author: "James Clear",
    price: 26.00,
    category: "Self-Improvement",
    format: "Hardcover",
    stock: 10,
    inStock: true,
    description: "A guide to building better habits.",
    rating: 4.8
};

let cartQuantity = 0;

// Update the DOM using object properties
function displayBook() {

    book.inStock = book.stock > 0;

    document.getElementById("book-title").textContent =
        book.title;

    document.getElementById("book-author").textContent =
        `Author: ${book.author}`;

    document.getElementById("book-category").textContent =
        `Category: ${book.category}`;

    document.getElementById("book-format").textContent =
        `Format: ${book.format}`;

    document.getElementById("book-description").textContent =
        book.description;

    document.getElementById("book-price").textContent =
        `Price: $${book.price.toFixed(2)}`;

    document.getElementById("book-stock").textContent =
        `Available stock: ${book.stock}`;

    document.getElementById("cart-count").textContent =
        `Cart quantity: ${cartQuantity}`;

    document.getElementById("cart-total").textContent =
        `Cart total: $${(cartQuantity * book.price).toFixed(2)}`;

    const addButton = document.getElementById("add-to-cart");

    addButton.disabled = !book.inStock;

    addButton.textContent =
        book.inStock ? "Add to Cart" : "Out of Stock";

    addButton.title =
        book.inStock ? "Add book to cart" : "Out of Stock";

    document.getElementById("remove-item").disabled =
        cartQuantity === 0;
}

// Add an item and update inventory
document.getElementById("add-to-cart")
    .addEventListener("click", function () {

        if (book.stock > 0) {
            book.stock--;
            cartQuantity++;

            displayBook();

            document.getElementById("status").textContent =
                "Book added to cart successfully!";
        }
    });

// Remove an item and restore inventory
document.getElementById("remove-item")
    .addEventListener("click", function () {

        if (cartQuantity > 0) {
            cartQuantity--;
            book.stock++;

            displayBook();

            document.getElementById("status").textContent =
                "Book removed. Inventory restored.";
        }
    });

// Initial webpage display
displayBook();

// Display object information in the browser console
console.log("Book object:", book);
console.table(book);
