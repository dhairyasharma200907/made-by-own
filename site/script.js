// Data for Hero Carousel
const heroSlides = [
    {
        title: "Experience the <br> Next Generation",
        subtitle: "Discover the latest in VR technology, AI assistants, and high-performance computing.",
        bgGradient: "radial-gradient(circle at 70% 50%, #1c1c2e, #0a0a0f)",
        img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80"
    },
    {
        title: "Quantum Speed <br> Gaming",
        subtitle: "Unleash 8K resolution with the new RTX 6090 Ti. Power beyond imagination.",
        bgGradient: "radial-gradient(circle at 70% 50%, #2e1c1c, #0f0a0a)",
        img: "https://images.unsplash.com/photo-1598425260636-b78302534571?auto=format&fit=crop&q=80"
    },
    {
        title: "Smart Living <br> Redefined",
        subtitle: "Connect your entire home with the new Echo Sphere Holographic Assistant.",
        bgGradient: "radial-gradient(circle at 70% 50%, #1c2e28, #0a0f0d)",
        img: "https://images.unsplash.com/photo-1563770095-39d468f9a51d?auto=format&fit=crop&q=80"
    }
];

// --- 1. Hero Carousel Logic ---
let currentSlide = 0;
const heroSection = document.querySelector('.hero');
const heroContent = document.querySelector('.hero-content');
const heroVisual = document.querySelector('.hero-visual');

function updateHero(index) {
    const slide = heroSlides[index];
    heroSection.style.opacity = 0.8;

    setTimeout(() => {
        heroSection.style.background = slide.bgGradient;
        heroVisual.style.backgroundImage = `url('${slide.img}')`;

        heroContent.innerHTML = `
            <div style="animation: fadeInUp 0.5s ease forwards">
                <h1 class="text-gradient">${slide.title}</h1>
                <p>${slide.subtitle}</p>
                <a href="#" class="cta-btn">Shop Now</a>
            </div>
        `;

        heroSection.style.opacity = 1;
    }, 200);
}

// Auto slide every 5 seconds
setInterval(() => {
    currentSlide = (currentSlide + 1) % heroSlides.length;
    updateHero(currentSlide);
}, 5000);

// --- 2. Countdown Timer ---
const dealDate = new Date();
dealDate.setHours(dealDate.getHours() + 24);

function updateTimer() {
    const now = new Date();
    const diff = dealDate - now;

    if (diff <= 0) return;

    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const timerElement = document.getElementById('deal-timer');
    if (timerElement) {
        timerElement.innerHTML = `
            <div class="time-unit"><span class="time-val">${hours}</span><span class="time-label">HRS</span></div>
            <div class="time-unit"><span class="time-val">${minutes}</span><span class="time-label">MIN</span></div>
            <div class="time-unit"><span class="time-val">${seconds}</span><span class="time-label">SEC</span></div>
        `;
    }
}
setInterval(updateTimer, 1000);

// --- 3. Toast Notification Function ---
function showToast(message) {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.innerHTML = `<i class="fa-solid fa-check-circle"></i> ${message}`;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// --- 4. Shopping Cart State ---
let cart = [];

// --- 5. 3D Tilt Effect on Cards ---
const cards = document.querySelectorAll('.product-card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// --- 6. Quick View Modal ---
const modalHTML = `
<div class="modal-overlay" id="quickViewModal">
    <div class="modal-content">
        <button class="close-modal" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
        <img class="modal-image" src="" alt="Product">
        <div class="modal-details">
            <span class="product-category" style="margin-bottom:0.5rem">category</span>
            <h2 id="modalTitle" style="margin-bottom:1rem; font-size: 2rem;">Product Title</h2>
            <p style="color:var(--text-secondary); margin-bottom:1.5rem;">
                Experience the bleeding edge of technology with this device. 
                Featuring quantum-ready architecture and bio-sync capabilities.
            </p>
            <div class="price" id="modalPrice" style="margin-bottom:2rem; font-size:2rem;">$999</div>
            <button class="cta-btn" id="modalAddBtn" style="width:100%">Add to Cart</button>
        </div>
    </div>
</div>
`;
document.body.insertAdjacentHTML('beforeend', modalHTML);

const modal = document.getElementById('quickViewModal');
const modalImg = modal.querySelector('.modal-image');
const modalTitle = modal.querySelector('#modalTitle');
const modalPrice = modal.querySelector('#modalPrice');
const modalCategory = modal.querySelector('.product-category');
const modalAddBtn = document.getElementById('modalAddBtn');

// Open Modal on Card Click
cards.forEach(card => {
    card.querySelector('.product-image').addEventListener('click', () => {
        const title = card.querySelector('.product-title').innerText;
        const price = card.querySelector('.price').innerText;
        const category = card.querySelector('.product-category').innerText;
        const img = card.querySelector('img').src;

        modalTitle.innerText = title;
        modalPrice.innerText = price;
        modalCategory.innerText = category;
        modalImg.src = img;

        modal.classList.add('open');
    });
});

function closeModal() {
    modal.classList.remove('open');
}

// Close on outside click
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// Modal Add to Cart
modalAddBtn.addEventListener('click', () => {
    const product = {
        title: modalTitle.innerText,
        price: modalPrice.innerText,
        category: modalCategory.innerText,
        img: modalImg.src
    };
    addToCart(product);
    closeModal();
});

// --- 7. Category Filtering ---
const categoryCards = document.querySelectorAll('.category-card');
const productCards = document.querySelectorAll('.product-card');

categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        categoryCards.forEach(c => c.classList.remove('active-filter'));
        card.classList.add('active-filter');

        const category = card.getAttribute('data-category');

        productCards.forEach(product => {
            const productCategory = product.getAttribute('data-category');

            if (category === null || category === 'all' || productCategory === category) {
                product.style.display = 'block';
                product.style.animation = 'none';
                product.offsetHeight;
                product.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                product.style.display = 'none';
            }
        });
    });
});

// --- 8. Newsletter Subscription ---
const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('input');

        if (input.value) {
            showToast('Subscribed Successfully!');
            input.value = '';

            const btn = newsletterForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Subscribed!';
            btn.style.backgroundColor = 'var(--accent-primary)';

            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = '';
            }, 2000);
        }
    });
}

// --- 9. Search Functionality ---
const searchInput = document.getElementById('searchInput');

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();

        productCards.forEach(card => {
            const title = card.querySelector('.product-title').innerText.toLowerCase();
            const category = card.getAttribute('data-category');

            if (title.includes(query) || category.includes(query)) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// --- 10. Shopping Cart Drawer Logic ---
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartBtn = document.getElementById('closeCart');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartTotalCount = document.getElementById('cartTotalCount');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const cartBadge = document.querySelector('.nav-item .badge');
const navCartIcon = document.querySelector('.fa-cart-shopping')?.parentElement;

function toggleCart() {
    cartDrawer.classList.toggle('open');
    cartOverlay.classList.toggle('open');
    updateCartUI();
}

if (navCartIcon) {
    navCartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        toggleCart();
    });
}

if (closeCartBtn) {
    closeCartBtn.addEventListener('click', toggleCart);
}

if (cartOverlay) {
    cartOverlay.addEventListener('click', toggleCart);
}

function updateCartUI() {
    if (!cartBadge || !cartTotalCount || !cartTotalPrice || !cartItemsContainer) return;

    cartBadge.innerText = cart.length;
    cartTotalCount.innerText = cart.length;

    const total = cart.reduce((sum, item) => {
        const priceVal = parseFloat(item.price.replace(/[^0-9.]/g, ''));
        return sum + priceVal;
    }, 0);

    cartTotalPrice.innerText = '$' + total.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty.</div>';
        return;
    }

    cart.forEach((item, index) => {
        const itemHTML = `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${item.price}</div>
                    <button class="remove-item-btn" data-index="${index}">Remove</button>
                </div>
            </div>
        `;
        cartItemsContainer.insertAdjacentHTML('beforeend', itemHTML);
    });

    document.querySelectorAll('.remove-item-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.target.getAttribute('data-index'));
            removeFromCart(index);
        });
    });
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
    showToast('Item removed from cart');
}

function addToCart(product) {
    cart.push(product);
    updateCartUI();

    if (cartBadge) {
        cartBadge.classList.add('cart-pulse');
        setTimeout(() => cartBadge.classList.remove('cart-pulse'), 400);
    }

    showToast('Added to Cart Successfully!');
}

// --- 11. Add to Cart Buttons ---
const addButtons = document.querySelectorAll('.add-btn');

addButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();

        const card = btn.closest('.product-card');
        const title = card.querySelector('.product-title').innerText;
        const price = card.querySelector('.price').innerText;
        const category = card.getAttribute('data-category') || 'General';
        const img = card.querySelector('img').src;

        const originalIcon = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-check"></i>';
        btn.style.background = 'var(--accent-primary)';

        addToCart({ title, price, category, img });

        setTimeout(() => {
            btn.innerHTML = originalIcon;
            btn.style.background = '';
        }, 1500);
    });
});// --- 10. Wishlist Feature ---
const wishlistBadge = document.querySelector('.nav-item .wishlist-badge');
const wishlistButtons = document.querySelectorAll('.wishlist-btn');
let wishlistCount = 0;
let wishlistItems = [];

wishlistButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();

        const card = btn.closest('.product-card');
        const title = card.querySelector('.product-title').innerText;
        const price = card.querySelector('.price').innerText;
        const img = card.querySelector('img').src;

        // Add to wishlist array
        const product = { title, price, img };
        wishlistItems.push(product);

        // Update badge
        wishlistCount++;
        wishlistBadge.innerText = wishlistCount;

        // Animate button
        btn.classList.add('wish-added');
        btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
        setTimeout(() => {
            btn.classList.remove('wish-added');
            btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
        }, 1500);

        // Show toast
        showToast(`${title} added to Wishlist!`);
    });
});

// Optional: function to render wishlist items in a modal or dropdown
function renderWishlist() {
    const listContainer = document.getElementById('wishlistContainer');
    if (!listContainer) return;

    listContainer.innerHTML = '';
    wishlistItems.forEach(item => {
        const div = document.createElement('div');
        div.className = 'wishlist-item';
        div.innerHTML = `
            <img src="${item.img}" alt="${item.title}" />
            <span>${item.title}</span>
            <span>${item.price}</span>
        `;
        listContainer.appendChild(div);
    });
}

// Initialize cart UI
updateCartUI();
