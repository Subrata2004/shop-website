// select 
let searchForm = document.querySelector('.search-form');
let shoppingCart = document.querySelector('.shopping-cart');
let cartItemsContainer = document.getElementById('cart-items');
let totalPriceElement = document.getElementById('total-price');
let loginForm = document.querySelector('.login-form');
let navbar = document.querySelector('.navbar');


// Toggle Search Form
document.querySelector('#search-btn').onclick = () => {
    searchForm.classList.toggle('active');
    shoppingCart.classList.remove('active');
    navbar.classList.remove('active');
    loginForm.classList.remove('active');
};

// Toggle Shopping Cart
document.querySelector('#cart-btn').onclick = () => {
    shoppingCart.classList.toggle('active');
    searchForm.classList.remove('active');
    navbar.classList.remove('active');
    loginForm.classList.remove('active');
};

// Toggle Login Form
document.querySelector('#login-btn').onclick = () => {
    loginForm.classList.toggle('active');
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    navbar.classList.remove('active');
};

// Toggle Navbar
document.querySelector('#menu-btn').onclick = () => {
    navbar.classList.toggle('active');
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
};

// Remove active classes on scroll
window.onscroll = () => {
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    navbar.classList.remove('active');
    loginForm.classList.remove('active');
};

let cart = []; // Cart array
// cart function
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.onclick = (event) => {
        event.preventDefault();

        let productBox = button.closest('.swiper-slide');
        let productName = productBox.getAttribute('data-name');
        let productPrice = parseFloat(productBox.getAttribute('data-price'));
        let productImg = productBox.getAttribute('data-img');

        // Check if product already in cart
        let existingProduct = cart.find(item => item.name === productName);
        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({ name: productName, price: productPrice, img: productImg, quantity: 1 });
        }

        updateCartDisplay();
    };
});

//  CART DISPLAY & MANAGEMENT 
function updateCartDisplay() {
    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        cartItemsContainer.innerHTML += `
            <div class="box">
                <img src="${item.img}" alt="${item.name}">
                <div class="content">
                    <h3>${item.name}</h3>
                    <span class="price">₹${item.price}/-</span>
                    <span class="quantity">qty: ${item.quantity}</span>
                    <button class="increase-quantity" onclick="increaseQuantity('${item.name}')" > +</button>
                    <button class="decrease-quantity" onclick="decreaseQuantity('${item.name}')"> -</button>
                    <button class="remove-item" onclick="removeItem('${item.name}')">Remove</button>
                </div>
            </div>
        `;
    });

    totalPriceElement.textContent = total.toFixed(2);
}

// Remove item
function removeItem(productName) {
    const itemIndex = cart.findIndex(item => item.name === productName);
    if (itemIndex > -1) {
        cart.splice(itemIndex, 1);
        updateCartDisplay();
    }
}

// Increase quantity
function increaseQuantity(productName) {
    const item = cart.find(item => item.name === productName);
    if (item) {
        item.quantity += 1;
        updateCartDisplay();
    }
}

// Decrease quantity
function decreaseQuantity(productName) {
    const item = cart.find(item => item.name === productName);
    if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) {
            removeItem(productName);
        } else {
            updateCartDisplay();
        }
    }
}

// Clear all items from cart
function clearCart() {
    cart = [];
    updateCartDisplay();
}

// product
var swiper = new Swiper(".product-slider", {
    loop: true,
    spaceBetween: 20,
    autoplay: {
        delay: 7500,
        disableOnInteraction: false,
    },
    centeredSlides: true,
    breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1020: { slidesPerView: 3 },
    },
});

//review
var swiper = new Swiper(".review-slider", {
    loop: true,
    spaceBetween: 20,
    autoplay: {
        delay: 7500,
        disableOnInteraction: false,
    },
    centeredSlides: true,
    breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1020: { slidesPerView: 3 },
    },
});
 