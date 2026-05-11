const clothingImages = [
    "https://m.media-amazon.com/images/I/61QgrWZXCkL._SY879_.jpg",
    "https://m.media-amazon.com/images/I/71rYY0mkHgL._AC_UY1100_.jpg",
    "https://veirdo.in/cdn/shop/files/Artboard_7_31.jpg?v=1758348679"
];

const footwearImages = [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
];

const accessoryImages = [
    "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
    "https://images.unsplash.com/photo-1585386959984-a4155224a1ad"
];

const categories = ["Clothing", "Footwear", "Accessories"];

const products = Array.from({ length: 100 }, (_, i) => {
    const category = categories[i % 3];

    let images;
    if (category === "Clothing") images = clothingImages;
    if (category === "Footwear") images = footwearImages;
    if (category === "Accessories") images = accessoryImages;

    return {
        id: i + 1,
        name: `${category} ${i + 1}`,
        price: Math.floor(Math.random() * 2000) + 200,
        category,
        image: images[i % images.length]
    };
});

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let filteredProducts = [...products];
let currentPage = 1;
const itemsPerPage = 8;

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function displayProducts() {
    const list = document.getElementById("productList");
    list.innerHTML = "";

    const start = (currentPage - 1) * itemsPerPage;
    const paginated = filteredProducts.slice(start, start + itemsPerPage);

    paginated.forEach(p => {
        list.innerHTML += `
        <div class="card">
            <img src="${p.image}" onclick="openModal('${p.image}')">
            <h4>${p.name}</h4>
            <p>₹${p.price}</p>
            <button onclick="addToCart(${p.id})">Add</button>
        </div>`;
    });

    setupPagination();
}

function addToCart(id) {
    const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        const product = products.find(p => p.id === id);
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    displayCart();
}

function displayCart() {
    const cartDiv = document.getElementById("cartItems");
    cartDiv.innerHTML = "";

    cart.forEach(item => {
        cartDiv.innerHTML += `
        <div class="cart-item">
            <span>${item.name} (₹${item.price})</span>
            <div>
                <button onclick="decreaseQty(${item.id})">-</button>
                ${item.quantity}
                <button onclick="increaseQty(${item.id})">+</button>
            </div>
        </div>`;
    });

    document.getElementById("total").innerText = getTotal();
}

function increaseQty(id) {
    cart = cart.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );

    saveCart();
    displayCart();
}

function decreaseQty(id) {
    cart = cart
        .map(item =>
            item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter(item => item.quantity > 0);

    saveCart();
    displayCart();
}

function getTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

document.getElementById("search").addEventListener("input", e => {
    const value = e.target.value.toLowerCase();

    filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(value)
    );

    currentPage = 1;
    displayProducts();
});

document.getElementById("filter").addEventListener("change", e => {
    const cat = e.target.value;

    filteredProducts = cat === "all"
        ? [...products]
        : products.filter(p => p.category === cat);

    currentPage = 1;
    displayProducts();
});

function setupPagination() {
    const pageDiv = document.getElementById("pagination");
    pageDiv.innerHTML = "";

    const pageCount = Math.ceil(filteredProducts.length / itemsPerPage);

    for (let i = 1; i <= pageCount; i++) {
        pageDiv.innerHTML += `<button onclick="changePage(${i})">${i}</button>`;
    }
}

function changePage(page) {
    currentPage = page;
    displayProducts();
}

function openModal(src) {
    document.getElementById("imageModal").style.display = "block";
    document.getElementById("modalImg").src = src;
}

function closeModal() {
    document.getElementById("imageModal").style.display = "none";
}

window.onclick = function (e) {
    const modal = document.getElementById("imageModal");
    if (e.target === modal) {
        modal.style.display = "none";
    }
};

function goToCheckout() {
    if (cart.length === 0) {
        alert("Cart is empty");
        return;
    }

    saveCart();
    window.location.href = "checkout.html";
}

displayProducts();
displayCart();