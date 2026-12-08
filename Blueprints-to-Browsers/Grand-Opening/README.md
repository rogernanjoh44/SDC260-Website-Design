# Collectible Books & Comics Store
SDC260 5.5 Grand Opening | Roger Nguang Nanjoh | ROGNAN5104 | December 8, 2026

## Features
Eight responsive pages, ten sample products, product details, cart quantities/removal, clear cart, inventory limits, READ10 and COMIC15 coupons, demo checkout and contact validation. Cart, coupon and sold inventory persist in localStorage under `collectible-grand-opening`. The Network Test page displays hostname, port, protocol and previous/current launch timestamps using a 30-day cookie. The cart count updates immediately after checkout.

## Structure
- `index.html`: home
- `products.html`: catalog
- `product-details.html`: details
- `cart.html`: cart
- `checkout.html`: demo checkout
- `about.html`: store information
- `contact.html`: demo contact
- `network-test.html`: hosting telemetry
- `styles.css`: shared responsive styling
- `script.js`: store logic
- `network-test.js`: telemetry and cookie logic

## Run locally
Open this folder in VS Code and use Microsoft Live Preview on index.html, or run `python -m http.server 8000` from this folder and open http://localhost:8000/. Navigate to Network Test and refresh twice to verify previous launch history. Use the same hostname throughout testing.

## Roadmap
- 1.9: planning and wireframes.
- 2.6: seven pages and responsive styling.
- 3.6: catalog, cart, coupons and form validation.
- 4.7: inventory, clear cart, persistent sold quantities and demo confirmation.
- 5.5: network telemetry, cookie history, integrated navigation, checkout count fix, demo card restriction and accessibility refinements. Final browser acceptance testing and screenshots remain to be completed by the student.
- Future production work: server-side validation, database and secure payment integration; not implemented.

## Demo testing
Use fictional data only, demo card 4242 4242 4242 4242, future expiry and 123. No payments or messages are transmitted. Browser storage is not shared inventory or secure payment storage. Network status describes URL hosting, not real-time internet reachability. Record actual development hours and test results in the course progress report.

## Repository
https://github.com/rogernanjoh44/SDC260-Website-Design/tree/main/Blueprints-to-Browsers/Grand-Opening
