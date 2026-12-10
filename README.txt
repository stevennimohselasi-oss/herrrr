The Locals Market
2526404183-steven selasi nimoh


STEP 1 — Create/open the folder
1. Extract this ZIP file.
2. Open the made-in-Ghana-market folder in Visual Studio Code.
3. Keep the folders and file names exactly as they are.

Folder structure:
The locals-market/
  index.html
  shop.html
  css/styles.css
  js/products.js
  js/cart.js
  js/home.js
  js/shop.js

STEP 2 — Open the home page
Open index.html in a browser. Recommended: install the Live Server extension in VS Code,
right-click index.html and choose "Open with Live Server".

STEP 3 — Understand the HTML
index.html is the landing page. It contains the navigation, welcome banner, popular products,
category area, about section, footer and cart drawer.
shop.html is the second page. It contains the product catalogue, category filters, search and sort.

STEP 4 — Understand the CSS
css/styles.css controls colors, spacing, buttons, cards, cart drawer and phone layout.
Try changing --accent and --gold near the top to change the theme colors.

STEP 5 — Understand the product data
js/products.js contains the sample Ghana-inspired products. Each product has an id, name,
category, price (Ghana cedis), emoji, description and featured setting.
To add a product, copy one object and give it a unique id. Prices are examples.

STEP 6 — Home page products
js/home.js automatically displays featured products and category tiles.
The category tiles open the shop with the selected category already filtered.

STEP 7 — Shop filters
js/shop.js handles category filtering, product search and sorting.
Try searching for "soap", filtering by "Food", and sorting by price.

STEP 8 — Cart and mobile layout
js/cart.js handles Add to cart, quantity controls, the sliding cart and saving cart contents
in browser local Storage. The checkout button is only a demonstration; it does not process
payments or place a real order.
The bottom of css/styles.css contains responsive rules for tablets and phones.

CHECK YOUR WORK
- Home page shows featured local products and categories.
- Shop page lists the catalogue.
- Category filters, search and sorting work.
- Add to cart updates the cart count.
- Cart contents remain after refreshing the page.
- Menu button works on a narrow/mobile screen.

NOTE
All products and prices are sample content for a learning project. Replace them with accurate
details and your own product photos before using this as a real shop.
