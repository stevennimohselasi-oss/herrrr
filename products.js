// Product catalogue. Prices are sample amounts and can be adjusted to match your store.
const PRODUCTS = [
  { id: 1, name: "Ghana Football Jersey — Yellow", category: "Jerseys", price: 45, hue: 48, featured: true, image: "img/j1.jpg", description: "Ghana football shirt in a bold yellow-and-black design." },
  { id: 2, name: "Ghana Football Jersey — White", category: "Jerseys", price: 45, hue: 0, featured: false, image: "img/j2.jpg", description: "White Ghana football shirt with a colorful graphic print." },
  { id: 3, name: "Ghana Football Jersey — Gold", category: "Jerseys", price: 45, hue: 42, featured: false, image: "img/j3.jpg", description: "Gold Ghana football shirt with a patterned finish." },
  { id: 4, name: "Colorful Kente Cloth", category: "Kente Cloth", price: 50, hue: 48, featured: true, image: "img/kente1.jpg", description: "Vibrant woven cloth featuring geometric patterns." },
  { id: 5, name: "Bright Pattern Kente Cloth", category: "Kente Cloth", price: 50, hue: 45, featured: false, image: "img/kente2.jpg", description: "A colorful mix of bold patterns and bright shades." },
  { id: 6, name: "Orange Pattern Kente Cloth", category: "Kente Cloth", price: 45, hue: 28, featured: false, image: "img/kente3.jpg", description: "Warm orange, green and cream woven patterns." },
  { id: 7, name: "Painted Bead Strands", category: "Beads", price: 25, hue: 35, featured: true, image: "img/Beads1.jpg", description: "Colorful strands of patterned beads in assorted designs." },
  { id: 8, name: "Assorted Craft Beads", category: "Beads", price: 12, hue: 320, featured: false, image: "img/Beads2.jpg", description: "A bright assortment of beads for crafts and jewelry." },
  { id: 9, name: "Black & Amber Bracelet Pair", category: "Beads", price: 20, hue: 24, featured: false, image: "img/Beads3.jpg", description: "Two beaded bracelets in dark and amber tones." },
  { id: 10, name: "Plum Turban Headwrap", category: "Headwraps", price: 20, hue: 290, featured: true, image: "img/scarf1.jpg", description: "A ready-styled turban wrap in deep plum." },
  { id: 11, name: "Braided Mustard Headwrap", category: "Headwraps", price: 22, hue: 45, featured: false, image: "img/scarf2.jpg", description: "A bold mustard headwrap with a braided detail." },
  { id: 12, name: "Embellished Gold Headwrap", category: "Headwraps", price: 25, hue: 42, featured: false, image: "img/scarf3.jpg", description: "A gold-toned headwrap finished with decorative details." },
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "$" + n.toFixed(2);
}

// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}
