// ───────────────────────────────────────────────────────────────
// 1.  Product data (Legal-Metrology compliant)
// ───────────────────────────────────────────────────────────────
const products = [
  {
    id: 1,
    title: "Organic Basmati Rice 1kg Pack Premium Quality",
    images: [
      "images/Rice_bag.webp",
      "images/Rice_bag2.webp",
      "images/Rice_bag.web3.webp",
      "images/Rice_bag4.webp",
      "images/Rice_bag5.webp"
    ],
    price: "₹299",
    originalPrice: "₹350",
    discount: "15% off",
    manufacturer: "ABC Rice Mills Pvt Ltd, Delhi",
    netQuantity: "1 kg",
    mrp: "₹299 (Inclusive of all taxes)",
    countryOrigin: "India",
    manufactureDate: "March 2025",
    consumerCare: "1800-123-4567"
  },
  {
    id: 2,
    title: "Himalayan Pink Salt 500g Natural Rock Salt",
    images: ['images/sal1.jpg','images/sal2.jpg','images/sal3.jpg','images/sal4.jpg'],
    price: "₹199",
    originalPrice: "₹250",
    discount: "20% off",
    manufacturer: "Salt Co. Industries, Mumbai",
    netQuantity: "500 grams",
    mrp: "₹199 (Inclusive of all taxes)",
    countryOrigin: "Pakistan",
    manufactureDate: "January 2025",
    consumerCare: "support@saltco.com"
  },
  {
    id: 3,
    title: "Cold Pressed Coconut Oil 1L Glass Bottle",
    images: ['images/oil1.jpg','images/oil2.jpg','images/oil3.jpg','images/oil14.jpg'],
    price: "₹449",
    originalPrice: "₹599",
    discount: "25% off",
    manufacturer: "Coconut Products Ltd, Kerala",
    netQuantity: "1 Litre",
    mrp: "₹449 (Inclusive of all taxes)",
    countryOrigin: "India",
    manufactureDate: "February 2025",
    consumerCare: "0484-234-5678"
  },
  {
    id: 4,
    title: "Premium Almonds 250g Vacuum Packed",
    images: ['images/al1.jpg','images/al2.jpg','images/al3.jpg','images/al4.jpg'],
    price: "₹599",
    originalPrice: "₹750",
    discount: "20% off",
    manufacturer: "Dry Fruits International, California USA",
    netQuantity: "250 grams",
    mrp: "₹599 (Inclusive of all taxes)",
    countryOrigin: "USA",
    manufactureDate: "December 2024",
    consumerCare: "1800-987-6543"
  },
  {
    id: 5,
    title: "Organic Green Tea Bags 25 Count Box",
    images: ['images/t1.jpg','images/t2.jpg','images/t3.jpg','images/t4.jpg'],
    price: "₹149",
    originalPrice: "₹199",
    discount: "25% off",
    manufacturer: "Tea Gardens Pvt Ltd, Assam",
    netQuantity: "25 Tea Bags (50g)",
    mrp: "₹149 (Inclusive of all taxes)",
    countryOrigin: "India",
    manufactureDate: "April 2025",
    consumerCare: "teacare@gardens.com"
  },
  {
    id: 6,
    title: "Wheat Flour Atta 5kg Premium Quality",
    images: ['images/at1.webp','images/at2.webp','images/at3.webp','images/at4.webp'],
    price: "₹275",
    originalPrice: "₹320",
    discount: "14% off",
    manufacturer: "Flour Mills India, Punjab",
    netQuantity: "5 kg",
    mrp: "₹275 (Inclusive of all taxes)",
    countryOrigin: "India",
    manufactureDate: "March 2025",
    consumerCare: "0161-234-5678"
  },
  {
    id: 7,
    title: "Dark Chocolate 100g Belgian Premium",
    images: ['images/dl1.jpg','images/dl2.jpg',],
    price: "₹399",
    originalPrice: "₹499",
    discount: "20% off",
    manufacturer: "Chocolate Factory Belgium",
    netQuantity: "100 grams",
    mrp: "₹399 (Inclusive of all taxes)",
    countryOrigin: "Belgium",
    manufactureDate: "January 2025",
    consumerCare: "+32-123-456789"
  },
  {
    id: 8,
    title: "Corn flakes ",
    images: ['images/cor_1.webp','images/cor2.webp','images/cor3.webp','images/cor4.jpeg','images/cor5.jpeg',],
    price: "₹89",
    originalPrice: "₹120",
    discount: "26% off",
    manufacturer: "Spice Master Ltd, Tamil Nadu",
    netQuantity: "200 grams",
    mrp: "₹89 (Inclusive of all taxes)",
    countryOrigin: "India",
    manufactureDate: "February 2025",
    consumerCare: "044-987-6543"
  }
];

// ───────────────────────────────────────────────────────────────
// 2.  UI builders
// ───────────────────────────────────────────────────────────────
function createProductCard(product) {
  // Accept images[] (gallery) or single image
  const imgs  = product.images || [product.image];
  const hero  = imgs[0];

  const thumbs = imgs
    .map(
      (src, i) =>
        `<img src="${src}" class="thumb ${i === 0 ? "active" : ""}" data-idx="${i}">`
    )
    .join("");

  return `
    <div class="product-card" data-id="${product.id}">
      <img class="product-image" src="${hero}" alt="${product.title}">
      <div class="thumb-strip">${thumbs}</div>

      <h3 class="product-title">${product.title}</h3>
      <div class="product-price">
        ${product.price}
        <span class="original-price">${product.originalPrice}</span>
        <span class="discount">${product.discount}</span>
      </div>
      <div class="product-details">
        <div class="manufacturer">Manufacturer: ${product.manufacturer}</div>
        <div>Net Quantity: ${product.netQuantity}</div>
        <div class="mrp">MRP: ${product.mrp}</div>
        <div class="country-origin">Country of Origin: ${product.countryOrigin}</div>
        <div>Manufacture Date: ${product.manufactureDate}</div>
        <div>Consumer Care: ${product.consumerCare}</div>
      </div>
    </div>
  `;
}

function renderProducts(list = products) {
  const grid = document.getElementById("products-grid");
  grid.innerHTML = list.map(createProductCard).join("");
}

// ───────────────────────────────────────────────────────────────
// 3.  Search / filter
// ───────────────────────────────────────────────────────────────
function filterProducts(term) {
  const t = term.toLowerCase();
  const filtered = products.filter(
    p =>
      p.title.toLowerCase().includes(t) ||
      p.manufacturer.toLowerCase().includes(t) ||
      p.countryOrigin.toLowerCase().includes(t)
  );
  renderProducts(filtered);
}

// ───────────────────────────────────────────────────────────────
// 4.  DOM events (on page load)
// ───────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();

  // Search box events
  const searchInput  = document.querySelector(".search-box input");
  const searchButton = document.querySelector(".search-box button");

  searchButton.addEventListener("click", () => filterProducts(searchInput.value));
  searchInput.addEventListener("keypress", e => e.key === "Enter" && filterProducts(searchInput.value));
  searchInput.addEventListener("input", () => !searchInput.value && renderProducts());
});

// Gallery thumbnail click (event delegation)
document.addEventListener("click", e => {
  if (!e.target.classList.contains("thumb")) return;

  const card = e.target.closest(".product-card");
  card.querySelector(".product-image").src = e.target.src;

  card.querySelectorAll(".thumb").forEach(t => t.classList.remove("active"));
  e.target.classList.add("active");
});

// ───────────────────────────────────────────────────────────────
// 5.  Export data for scraping practice
// ───────────────────────────────────────────────────────────────
window.productsData = products;