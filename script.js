var restaurants = [
    {
        id: 1,
        name: "Spice Garden",
        cuisine: "indian",
        rating: 4.5,
        deliveryTime: "25-30 min",
        priceRange: "₹200 - ₹500",
        emoji: "🍛",
        gradient: "linear-gradient(135deg, #f7971e, #ffd200)",
        menu: [
            { name: "Butter Chicken", price: 320, emoji: "🍗" },
            { name: "Paneer Tikka", price: 250, emoji: "🧀" },
            { name: "Biryani", price: 280, emoji: "🍚" },
            { name: "Naan Bread", price: 60, emoji: "🫓" }
        ]
    },
    {
        id: 2,
        name: "Pizza Palace",
        cuisine: "pizza",
        rating: 4.3,
        deliveryTime: "20-25 min",
        priceRange: "₹150 - ₹600",
        emoji: "🍕",
        gradient: "linear-gradient(135deg, #e44d26, #f16529)",
        menu: [
            { name: "Margherita Pizza", price: 250, emoji: "🍕" },
            { name: "Pepperoni Pizza", price: 350, emoji: "🍕" },
            { name: "Garlic Bread", price: 120, emoji: "🍞" },
            { name: "Pasta Alfredo", price: 220, emoji: "🍝" }
        ]
    },
    {
        id: 3,
        name: "Dragon Wok",
        cuisine: "chinese",
        rating: 4.1,
        deliveryTime: "30-35 min",
        priceRange: "₹180 - ₹450",
        emoji: "🥡",
        gradient: "linear-gradient(135deg, #c62828, #ff5252)",
        menu: [
            { name: "Fried Rice", price: 180, emoji: "🍚" },
            { name: "Manchurian", price: 200, emoji: "🥘" },
            { name: "Spring Rolls", price: 150, emoji: "🥟" },
            { name: "Chilli Chicken", price: 280, emoji: "🍗" }
        ]
    },
    {
        id: 4,
        name: "Sushi Master",
        cuisine: "japanese",
        rating: 4.7,
        deliveryTime: "35-40 min",
        priceRange: "₹400 - ₹900",
        emoji: "🍣",
        gradient: "linear-gradient(135deg, #0f2027, #2c5364)",
        menu: [
            { name: "Salmon Sushi", price: 450, emoji: "🍣" },
            { name: "Ramen Bowl", price: 380, emoji: "🍜" },
            { name: "Tempura", price: 320, emoji: "🍤" },
            { name: "Miso Soup", price: 180, emoji: "🥣" }
        ]
    },
    {
        id: 5,
        name: "Burger Barn",
        cuisine: "burger",
        rating: 4.4,
        deliveryTime: "15-20 min",
        priceRange: "₹120 - ₹400",
        emoji: "🍔",
        gradient: "linear-gradient(135deg, #f7b733, #fc4a1a)",
        menu: [
            { name: "Classic Burger", price: 180, emoji: "🍔" },
            { name: "Cheese Burger", price: 220, emoji: "🧀" },
            { name: "French Fries", price: 120, emoji: "🍟" },
            { name: "Milkshake", price: 150, emoji: "🥤" }
        ]
    },
    {
        id: 6,
        name: "Taco Fiesta",
        cuisine: "indian",
        rating: 4.2,
        deliveryTime: "25-30 min",
        priceRange: "₹150 - ₹350",
        emoji: "🌮",
        gradient: "linear-gradient(135deg, #56ab2f, #a8e063)",
        menu: [
            { name: "Chicken Tacos", price: 200, emoji: "🌮" },
            { name: "Burrito Bowl", price: 280, emoji: "🥗" },
            { name: "Nachos", price: 180, emoji: "🫔" },
            { name: "Quesadilla", price: 220, emoji: "🧀" }
        ]
    },
    {
        id: 7,
        name: "The Grill House",
        cuisine: "burger",
        rating: 4.6,
        deliveryTime: "30-35 min",
        priceRange: "₹300 - ₹700",
        emoji: "🥩",
        gradient: "linear-gradient(135deg, #3a1c71, #d76d77)",
        menu: [
            { name: "Grilled Chicken", price: 350, emoji: "🍗" },
            { name: "BBQ Ribs", price: 520, emoji: "🥩" },
            { name: "Corn on Cob", price: 120, emoji: "🌽" },
            { name: "Coleslaw", price: 100, emoji: "🥬" }
        ]
    },
    {
        id: 8,
        name: "Pasta Paradise",
        cuisine: "pizza",
        rating: 4.3,
        deliveryTime: "25-30 min",
        priceRange: "₹200 - ₹500",
        emoji: "🍝",
        gradient: "linear-gradient(135deg, #11998e, #38ef7d)",
        menu: [
            { name: "Spaghetti", price: 280, emoji: "🍝" },
            { name: "Mac & Cheese", price: 250, emoji: "🧀" },
            { name: "Bruschetta", price: 180, emoji: "🍞" },
            { name: "Tiramisu", price: 200, emoji: "🍰" }
        ]
    },
    {
        id: 9,
        name: "Green Bowl",
        cuisine: "healthy",
        rating: 4.5,
        deliveryTime: "20-25 min",
        priceRange: "₹180 - ₹400",
        emoji: "🥗",
        gradient: "linear-gradient(135deg, #0cebeb, #20e3b2)",
        menu: [
            { name: "Caesar Salad", price: 220, emoji: "🥗" },
            { name: "Quinoa Bowl", price: 280, emoji: "🥣" },
            { name: "Smoothie", price: 150, emoji: "🥤" },
            { name: "Avocado Toast", price: 200, emoji: "🥑" }
        ]
    },
    {
        id: 10,
        name: "Dessert Dreams",
        cuisine: "dessert",
        rating: 4.8,
        deliveryTime: "20-25 min",
        priceRange: "₹100 - ₹350",
        emoji: "🍰",
        gradient: "linear-gradient(135deg, #ff6a88, #ff99ac)",
        menu: [
            { name: "Chocolate Cake", price: 250, emoji: "🎂" },
            { name: "Ice Cream Sundae", price: 180, emoji: "🍨" },
            { name: "Gulab Jamun", price: 120, emoji: "🍩" },
            { name: "Brownie", price: 150, emoji: "🍫" }
        ]
    }
];

// ==========================================
// CART DATA (starts empty)
// ==========================================
var cart = [];

// ==========================================
// RENDER RESTAURANTS ON PAGE
// ==========================================
// This function creates HTML cards for each restaurant and inserts them into the page

function renderRestaurants(restaurantList) {
    var grid = document.getElementById("restaurantGrid");
    grid.innerHTML = "";  // Clear existing cards

    // Loop through each restaurant and create a card
    for (var i = 0; i < restaurantList.length; i++) {
        var rest = restaurantList[i];
        var cardHTML = createRestaurantCard(rest);
        grid.innerHTML += cardHTML;
    }
}

// Creates the HTML string for one restaurant card
function createRestaurantCard(rest) {
    // Build menu items HTML using template literals
    var menuHTML = "";
    for (var j = 0; j < rest.menu.length; j++) {
        var item = rest.menu[j];
        menuHTML += `
            <div class="menu-item">
                <div class="menu-item-left">
                    <span>${item.emoji}</span>
                    <span class="menu-item-name">${item.name}</span>
                </div>
                <div>
                    <span class="menu-item-price">₹${item.price}</span>
                    <button class="add-to-cart-btn" onclick="addToCart('${rest.name}', '${item.name}', ${item.price})">+ Add</button>
                </div>
            </div>`;
    }

    // Build full card HTML using template literal
    var card = `
        <div class="restaurant-card" id="restaurant-${rest.id}">
            <div class="restaurant-banner" style="background: ${rest.gradient}">
                <span style="font-size: 4rem;">${rest.emoji}</span>
                <span class="rating-badge">⭐ ${rest.rating}</span>
            </div>
            <div class="restaurant-info">
                <h3>${rest.name}</h3>
                <div class="restaurant-meta">
                    <span>🕐 ${rest.deliveryTime}</span>
                    <span>💰 ${rest.priceRange}</span>
                </div>
                <div class="menu-list">
                    ${menuHTML}
                </div>
            </div>
        </div>`;

    return card;
}

// ==========================================
// FILTER RESTAURANTS BY CATEGORY
// ==========================================
function filterRestaurants(category) {
    // Remove 'active' class from all category cards
    var allCards = document.querySelectorAll(".category-card");
    for (var i = 0; i < allCards.length; i++) {
        allCards[i].classList.remove("active");
    }

    // Add 'active' class to clicked category
    // We use event to find the clicked card
    if (event && event.currentTarget) {
        event.currentTarget.classList.add("active");
    }

    // Filter restaurants based on category
    if (category === "all") {
        renderRestaurants(restaurants);
    } else {
        var filtered = [];
        for (var i = 0; i < restaurants.length; i++) {
            if (restaurants[i].cuisine === category) {
                filtered.push(restaurants[i]);
            }
        }
        renderRestaurants(filtered);
    }
}

// ==========================================
// ADD TO CART
// ==========================================
function addToCart(restaurantName, itemName, price) {
    // Check if item already exists in cart
    var found = false;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name === itemName && cart[i].restaurant === restaurantName) {
            cart[i].quantity += 1;   // Increase quantity if already in cart
            found = true;
            break;
        }
    }

    // If not found, add as new item
    if (!found) {
        cart.push({
            name: itemName,
            restaurant: restaurantName,
            price: price,
            quantity: 1
        });
    }

    updateCartUI();                   // Refresh the cart display
    showToast(`${itemName} added to cart! 🛒`);  // Show notification
}

// ==========================================
// REMOVE FROM CART
// ==========================================
function removeFromCart(index) {
    cart.splice(index, 1);  // Remove item at given index
    updateCartUI();         // Refresh the cart display
}

// ==========================================
// CHANGE ITEM QUANTITY IN CART
// ==========================================
function changeQuantity(index, change) {
    cart[index].quantity += change;

    // If quantity drops to 0, remove the item
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
    } else {
        updateCartUI();
    }
}

// ==========================================
// UPDATE CART UI (Re-renders the cart sidebar)
// ==========================================
function updateCartUI() {
    var cartItemsDiv = document.getElementById("cartItems");
    var cartCountSpan = document.getElementById("cartCount");
    var cartTotalSpan = document.getElementById("cartTotal");
    var emptyMsg = document.getElementById("emptyCartMsg");
    var cartFooter = document.getElementById("cartFooter");

    // Calculate total items count
    var totalItems = 0;
    for (var i = 0; i < cart.length; i++) {
        totalItems += cart[i].quantity;
    }
    cartCountSpan.textContent = totalItems;

    // If cart is empty, show empty message
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = `<p class="empty-cart-msg">Your cart is empty. Add some tasty food!</p>`;
        cartFooter.style.display = "none";
        return;
    }

    // Build cart items HTML
    cartFooter.style.display = "block";
    var html = "";
    var grandTotal = 0;

    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        var itemTotal = item.price * item.quantity;
        grandTotal += itemTotal;

        html += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.restaurant} • ₹${item.price} each</p>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="changeQuantity(${i}, -1)">−</button>
                    <span class="cart-item-qty">${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${i}, 1)">+</button>
                </div>
            </div>`;
    }

    cartItemsDiv.innerHTML = html;
    cartTotalSpan.textContent = `₹${grandTotal}`;
}

// ==========================================
// TOGGLE CART SIDEBAR (Open / Close)
// ==========================================
function toggleCart() {
    var sidebar = document.getElementById("cartSidebar");
    var overlay = document.getElementById("cartOverlay");

    sidebar.classList.toggle("open");
    overlay.classList.toggle("show");
}

// ==========================================
// TOGGLE MOBILE MENU (Hamburger)
// ==========================================
function toggleMenu() {
    var navLinks = document.getElementById("navLinks");
    navLinks.classList.toggle("show");
}

// ==========================================
// SHOW TOAST NOTIFICATION
// ==========================================
// Creates a small popup message at the bottom of the screen

function showToast(message) {
    // Check if a toast already exists, remove it
    var existingToast = document.querySelector(".toast");
    if (existingToast) {
        existingToast.remove();
    }

    // Create new toast element
    var toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.body.appendChild(toast);

    // Show the toast (with slight delay for animation)
    setTimeout(function () {
        toast.classList.add("show");
    }, 50);

    // Hide and remove the toast after 2 seconds
    setTimeout(function () {
        toast.classList.remove("show");
        setTimeout(function () {
            toast.remove();
        }, 400);
    }, 2000);
}

// ==========================================
// CHECKOUT FUNCTION
// ==========================================
function checkout() {
    if (cart.length === 0) {
        showToast("Your cart is empty!");
        return;
    }

    // Calculate total
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
        total += cart[i].price * cart[i].quantity;
    }

    alert(`Order placed successfully! 🎉\nTotal: ₹${total}\nThank you for ordering with FoodExpress!`);

    // Clear the cart
    cart = [];
    updateCartUI();
    toggleCart();
}

// ==========================================
// INITIALIZE THE PAGE
// ==========================================
// When the page loads, render all restaurants

document.addEventListener("DOMContentLoaded", function () {
    renderRestaurants(restaurants);

    // Set "All" category as active by default
    var allCategoryCard = document.querySelector(".category-card");
    if (allCategoryCard) {
        allCategoryCard.classList.add("active");
    }

    // Hide cart footer initially (cart is empty)
    var cartFooter = document.getElementById("cartFooter");
    if (cartFooter) {
        cartFooter.style.display = "none";
    }
});
