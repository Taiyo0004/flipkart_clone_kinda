// Sample product data for Legal Metrology compliance testing
const products = [
    {
        id: 1,
        title: "Organic Basmati Rice 1kg Pack Premium Quality",
        image: "https://via.placeholder.com/300x200/e3f2fd/2196f3?text=Basmati+Rice+1kg",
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
        image: "https://via.placeholder.com/300x200/fce4ec/e91e63?text=Pink+Salt+500g",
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
        image: "https://via.placeholder.com/300x200/e8f5e8/4caf50?text=Coconut+Oil+1L",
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
        image: "https://via.placeholder.com/300x200/fff3e0/ff9800?text=Almonds+250g",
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
        image: "https://via.placeholder.com/300x200/e0f2f1/009688?text=Green+Tea+25pcs",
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
        image: "https://via.placeholder.com/300x200/fafafa/795548?text=Wheat+Flour+5kg",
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
        image: "https://via.placeholder.com/300x200/3e2723/8d6e63?text=Chocolate+100g",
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
        title: "Turmeric Powder 200g Organic Certified",
        image: "https://via.placeholder.com/300x200/fff8e1/ffc107?text=Turmeric+200g",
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

// Function to create product card HTML
function createProductCard(product) {
    return `
        <div class="product-card" data-product-id="${product.id}">
            <img src="${product.image}" alt="${product.title}" class="product-image">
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

// Function to render all products
function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    const productsHTML = products.map(product => createProductCard(product)).join('');
    productsGrid.innerHTML = productsHTML;
}

// Function to filter products (for search functionality)
function filterProducts(searchTerm) {
    const filteredProducts = products.filter(product => 
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.manufacturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.countryOrigin.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    const productsGrid = document.getElementById('products-grid');
    const productsHTML = filteredProducts.map(product => createProductCard(product)).join('');
    productsGrid.innerHTML = productsHTML;
}

// Add search functionality
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    
    const searchInput = document.querySelector('.search-box input');
    const searchButton = document.querySelector('.search-box button');
    
    searchButton.addEventListener('click', function() {
        filterProducts(searchInput.value);
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            filterProducts(searchInput.value);
        }
    });
    
    // Reset search when input is empty
    searchInput.addEventListener('input', function() {
        if (this.value === '') {
            renderProducts();
        }
    });
});

// Export products data for scraping practice
window.productsData = products;

