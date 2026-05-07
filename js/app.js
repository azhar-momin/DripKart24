/* ============================================
   DRIPKART - Main App Module
   Theme switcher, nav, global helpers
   ============================================ */

// ---- Toast Notification ----
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            ${type === 'success' ? '<path d="M20 6L9 17l-5-5"/>' : '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>'}
        </svg>
        <span>${message}</span>
    `;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// ---- Theme System ----
function getCurrentTheme() {
    return localStorage.getItem('dripkart_theme') || 'old-money';
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dripkart_theme', theme);
    document.body.classList.add('theme-transitioning');
    setTimeout(() => document.body.classList.remove('theme-transitioning'), 600);
}

function toggleTheme() {
    const current = getCurrentTheme();
    setTheme(current === 'old-money' ? 'gen-z' : 'old-money');
}

// ---- Product Card HTML Generator ----
function createProductCard(product) {
    const isWished = typeof Wishlist !== 'undefined' && Wishlist.has(product.id);
    const basePath = window.location.pathname.includes('/pages/') ? '' : 'pages/';
    return `
        <div class="product-card" data-id="${product.id}" onclick="navigateToProduct(${product.id})">
            <div class="product-card-image">
                ${product.badge ? `<span class="product-card-badge">${product.badge}</span>` : ''}
                <button class="product-card-wishlist ${isWished ? 'active' : ''}" data-wishlist="${product.id}" onclick="event.stopPropagation();Wishlist.toggle(${product.id})">
                    <svg viewBox="0 0 24 24" fill="${isWished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                </button>
                <img src="${basePath ? basePath + '../' : ''}${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-card-overlay">
                    <button class="btn btn-sm" onclick="event.stopPropagation();quickAdd(${product.id})">Quick Add</button>
                </div>
            </div>
            <div class="product-card-info">
                <div class="product-card-name">${product.name}</div>
                <div class="product-card-price">${formatPrice(product.price)}</div>
            </div>
        </div>
    `;
}

function navigateToProduct(id) {
    const basePath = window.location.pathname.includes('/pages/') ? '' : 'pages/';
    window.location.href = `${basePath}product.html?id=${id}`;
}

function quickAdd(productId) {
    const p = getProductById(productId);
    if (p) {
        Cart.addItem(productId, p.sizes[1] || p.sizes[0], p.colors[0]);
    }
}

function initProductCardEvents() {
    if (typeof Wishlist !== 'undefined') Wishlist.updateButtons();
}

// ---- Navbar ----
function initNavbar() {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    // Scroll effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
    });
    // Active link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar-menu a, .mobile-menu a').forEach(link => {
        const href = link.getAttribute('href');
        if (href && (href.includes(currentPage) || (currentPage === 'index.html' && href === '../index.html'))) {
            link.classList.add('active');
        }
    });
}

// ---- Search Modal ----
function initSearch() {
    const searchBtns = document.querySelectorAll('.search-action-btn');
    searchBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            let overlay = document.querySelector('.search-overlay');
            if (!overlay) {
                overlay = document.createElement('div');
                overlay.className = 'modal-overlay search-overlay';
                overlay.innerHTML = `
                    <div class="modal" style="max-width:600px;">
                        <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem;">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                            <input type="text" class="form-input" placeholder="Search products..." id="search-input" style="border:none;font-size:1.1rem;padding:0;">
                        </div>
                        <div id="search-results"></div>
                    </div>
                `;
                document.body.appendChild(overlay);
                overlay.addEventListener('click', (e) => {
                    if (e.target === overlay) overlay.classList.remove('active');
                });
                const input = document.getElementById('search-input');
                input.addEventListener('input', (e) => {
                    const q = e.target.value.trim();
                    const results = document.getElementById('search-results');
                    if (q.length < 2) { results.innerHTML = ''; return; }
                    const found = searchProducts(q).slice(0, 6);
                    results.innerHTML = found.length ? found.map(p => `
                        <a href="${window.location.pathname.includes('/pages/') ? '' : 'pages/'}product.html?id=${p.id}" style="display:flex;align-items:center;gap:1rem;padding:0.75rem;border-radius:var(--radius-md);transition:background 0.2s;">
                            <img src="${window.location.pathname.includes('/pages/') ? '../' : ''}${p.image}" alt="${p.name}" style="width:50px;height:65px;object-fit:cover;border-radius:4px;">
                            <div><div style="font-weight:600;font-size:0.9rem;">${p.name}</div><div style="font-size:0.85rem;color:var(--text-secondary);">${formatPrice(p.price)}</div></div>
                        </a>
                    `).join('') : '<p style="text-align:center;color:var(--text-tertiary);padding:2rem;">No products found</p>';
                });
            }
            overlay.classList.add('active');
            setTimeout(() => document.getElementById('search-input').focus(), 100);
        });
    });
}

// ---- Global Navbar HTML ----
function getNavbarHTML(isSubpage) {
    const prefix = isSubpage ? '../' : '';
    const pagePrefix = isSubpage ? '' : 'pages/';
    return `
    <nav class="navbar" id="navbar">
        <div class="navbar-inner">
            <a href="${prefix}index.html" class="navbar-logo">DRIPKART</a>
            <div class="navbar-menu">
                <a href="${pagePrefix}collections.html">New In</a>
                <a href="${pagePrefix}collections.html">Clothing</a>
                <a href="${pagePrefix}collections.html?cat=footwear">Footwear</a>
                <a href="${pagePrefix}collections.html?cat=accessories">Accessories</a>
                <a href="${pagePrefix}collections.html">Collections</a>
                <a href="${pagePrefix}ai-stylist.html">AI Stylist</a>
            </div>
            <div class="navbar-actions">
                <div class="theme-toggle" onclick="toggleTheme()">
                    <div class="theme-toggle-slider"></div>
                    <span class="theme-toggle-label label-old">Classic</span>
                    <span class="theme-toggle-label label-genz">Street</span>
                </div>
                <button class="navbar-action-btn search-action-btn" title="Search">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                </button>
                <a href="${pagePrefix}login.html" class="navbar-action-btn user-action-btn" title="Account">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </a>
                <a href="${pagePrefix}wishlist.html" class="navbar-action-btn" title="Wishlist" style="position:relative;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                    <span class="badge badge-cart wishlist-badge" style="display:none;">0</span>
                </a>
                <a href="${pagePrefix}cart.html" class="navbar-action-btn" title="Cart" style="position:relative;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
                    <span class="badge badge-cart cart-badge" style="display:none;">0</span>
                </a>
                <div class="hamburger" id="hamburger">
                    <span></span><span></span><span></span>
                </div>
            </div>
        </div>
    </nav>
    <div class="mobile-menu" id="mobile-menu">
        <a href="${prefix}index.html">Home</a>
        <a href="${pagePrefix}collections.html">Collections</a>
        <a href="${pagePrefix}collections.html?cat=footwear">Footwear</a>
        <a href="${pagePrefix}collections.html?cat=accessories">Accessories</a>
        <a href="${pagePrefix}ai-stylist.html">AI Stylist</a>
        <a href="${pagePrefix}about.html">About</a>
        <a href="${pagePrefix}cart.html">Cart</a>
        <a href="${pagePrefix}wishlist.html">Wishlist</a>
        <a href="${pagePrefix}login.html">Account</a>
        <a href="${pagePrefix}admin.html">Admin</a>
    </div>
    `;
}

// ---- Global Footer HTML ----
function getFooterHTML(isSubpage) {
    const prefix = isSubpage ? '../' : '';
    const pagePrefix = isSubpage ? '' : 'pages/';
    return `
    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-brand">
                    <div class="navbar-logo">DRIPKART</div>
                    <p>By Daulat</p>
                    <p style="margin-top:0.5rem;">Curated fashion.<br>Timeless quality.<br>Made for you.</p>
                    <div class="footer-social">
                        <a href="#"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.557a9.93 9.93 0 01-2.828.775 4.932 4.932 0 002.165-2.724 9.864 9.864 0 01-3.127 1.195 4.916 4.916 0 00-8.38 4.482A13.944 13.944 0 011.671 3.149a4.916 4.916 0 001.523 6.574 4.897 4.897 0 01-2.229-.616v.062a4.916 4.916 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.917 4.917 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.054 0 13.999-7.496 13.999-13.986 0-.209 0-.42-.015-.63a9.936 9.936 0 002.46-2.548l-.047-.02z"/></svg></a>
                        <a href="#"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg></a>
                        <a href="#"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.11v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48 6.34 6.34 0 001.86-4.48V8.76a8.26 8.26 0 004.84 1.55V6.87a4.84 4.84 0 01-1.12-.18z"/></svg></a>
                        <a href="#"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>
                    </div>
                </div>
                <div class="footer-col">
                    <h4>Shop</h4>
                    <a href="${pagePrefix}collections.html">New In</a>
                    <a href="${pagePrefix}collections.html">Clothing</a>
                    <a href="${pagePrefix}collections.html?cat=accessories">Accessories</a>
                    <a href="${pagePrefix}collections.html?cat=footwear">Footwear</a>
                    <a href="${pagePrefix}collections.html">Collections</a>
                </div>
                <div class="footer-col">
                    <h4>Info</h4>
                    <a href="${pagePrefix}about.html">About Us</a>
                    <a href="#">Our Journey</a>
                    <a href="#">Shipping</a>
                    <a href="#">Returns</a>
                </div>
                <div class="footer-col">
                    <h4>Stay Updated</h4>
                    <div class="footer-newsletter">
                        <div class="footer-newsletter-form">
                            <input type="email" placeholder="Enter your email">
                            <button onclick="showToast('Thanks for subscribing!')">→</button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <span>© DRIPKART BY DAULAT</span>
                <span>ALL RIGHTS RESERVED</span>
            </div>
        </div>
    </footer>
    `;
}

// ---- Global Init ----
document.addEventListener('DOMContentLoaded', () => {
    // Apply saved theme
    setTheme(getCurrentTheme());

    // Init components
    initNavbar();
    initSearch();

    // Update badges
    if (typeof Cart !== 'undefined') Cart.updateBadge();
    if (typeof Wishlist !== 'undefined') Wishlist.updateBadge();
    if (typeof Auth !== 'undefined') Auth.updateNavbar();

    // Accordion click handler
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            header.parentElement.classList.toggle('active');
        });
    });
});
