document.addEventListener("DOMContentLoaded", () => {
  const featured = document.getElementById("featured-grid");
  featured.innerHTML = PRODUCTS.filter(p => p.featured).slice(0, 4).map(productCard).join("");

  const cats = document.getElementById("category-grid");
  const categoryImages = {
    Jerseys: "img/j1.jpg",
    "Kente Cloth": "img/t1.jpg",
    Beads: "img/t3.jpg",
    Headwraps: "img/t2.jpg",
  };
  cats.innerHTML = CATEGORIES.map(cat => {
    const sample = PRODUCTS.find(p => p.category === cat);
    const count = PRODUCTS.filter(p => p.category === cat).length;
    return `
      <a class="category" href="shop.html?category=${encodeURIComponent(cat)}" style="--h:${sample.hue};--category-image:url('${categoryImages[cat]}')">
        <span class="category-name">${cat}</span>
        <span class="category-count">${count} items</span>
      </a>`;
  }).join("");
});
