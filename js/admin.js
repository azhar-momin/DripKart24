/* ============================================
   DRIPKART - Admin Panel Module
   ============================================ */

const Admin = {
    PASSWORD: 'admin123',
    isAuthenticated: false,

    init() {
        const stored = sessionStorage.getItem('dripkart_admin');
        if (stored === 'true') {
            this.isAuthenticated = true;
            this.showDashboard();
        } else {
            this.showLogin();
        }
    },

    showLogin() {
        const content = document.getElementById('admin-main');
        if (!content) return;
        content.innerHTML = `
            <div class="login-page" style="min-height:calc(100vh - 70px);">
                <div class="login-card">
                    <h2>Admin Access</h2>
                    <p class="login-subtitle">Enter admin password to continue</p>
                    <div class="form-group">
                        <label class="form-label">Password</label>
                        <input type="password" class="form-input" id="admin-password" placeholder="Enter admin password">
                    </div>
                    <button class="btn btn-primary btn-full" onclick="Admin.authenticate()">Access Dashboard</button>
                    <p style="text-align:center;margin-top:1rem;font-size:0.8rem;color:var(--text-tertiary);">Hint: admin123</p>
                </div>
            </div>
        `;
        const input = document.getElementById('admin-password');
        if (input) input.addEventListener('keydown', e => { if (e.key === 'Enter') Admin.authenticate(); });
    },

    authenticate() {
        const pwd = document.getElementById('admin-password').value;
        if (pwd === this.PASSWORD) {
            this.isAuthenticated = true;
            sessionStorage.setItem('dripkart_admin', 'true');
            this.showDashboard();
        } else {
            showToast('Wrong password', 'error');
        }
    },

    showDashboard() {
        const content = document.getElementById('admin-main');
        if (!content) return;

        const users = Auth.getUsers();
        const orders = JSON.parse(localStorage.getItem('dripkart_orders') || '[]');
        const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);

        content.innerHTML = `
            <div class="admin-page">
                <aside class="admin-sidebar">
                    <div class="navbar-logo">DRIPKART</div>
                    <div class="admin-role">Admin Panel</div>
                    <nav class="admin-nav">
                        <a href="#" class="active" onclick="Admin.showSection('dashboard',this)">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
                            Dashboard
                        </a>
                        <a href="#" onclick="Admin.showSection('products',this)">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
                            Products
                        </a>
                        <a href="#" onclick="Admin.showSection('orders',this)">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
                            Orders
                        </a>
                        <a href="#" onclick="Admin.showSection('users',this)">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
                            Users
                        </a>
                        <a href="#" onclick="Admin.logout()" style="margin-top:2rem;color:var(--error);">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                            Logout
                        </a>
                    </nav>
                </aside>
                <main class="admin-content" id="admin-content">
                    <div id="section-dashboard">
                        <h2 style="margin-bottom:2rem;">Dashboard</h2>
                        <div class="admin-stats">
                            <div class="admin-stat-card counter-anim">
                                <div class="stat-label">Total Products</div>
                                <div class="stat-value">${PRODUCTS.length}</div>
                            </div>
                            <div class="admin-stat-card counter-anim" style="animation-delay:0.1s">
                                <div class="stat-label">Orders</div>
                                <div class="stat-value">${orders.length}</div>
                            </div>
                            <div class="admin-stat-card counter-anim" style="animation-delay:0.2s">
                                <div class="stat-label">Revenue</div>
                                <div class="stat-value">${formatPrice(totalRevenue)}</div>
                            </div>
                            <div class="admin-stat-card counter-anim" style="animation-delay:0.3s">
                                <div class="stat-label">Users</div>
                                <div class="stat-value">${users.length}</div>
                            </div>
                        </div>
                        <h3 style="margin:2rem 0 1rem;font-family:var(--font-body);font-size:0.85rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;">Recent Products</h3>
                        <table class="admin-table">
                            <thead><tr><th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>Theme</th></tr></thead>
                            <tbody>
                                ${PRODUCTS.slice(0, 10).map(p => `
                                    <tr><td>#${p.id}</td><td>${p.name}</td><td>${p.category}</td><td>${formatPrice(p.price)}</td><td><span class="tag">${p.theme}</span></td></tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                    <div id="section-products" style="display:none;">
                        <h2 style="margin-bottom:2rem;">All Products (${PRODUCTS.length})</h2>
                        <table class="admin-table">
                            <thead><tr><th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>Theme</th><th>Sizes</th></tr></thead>
                            <tbody>
                                ${PRODUCTS.map(p => `
                                    <tr><td>#${p.id}</td><td>${p.name}</td><td>${p.category}</td><td>${formatPrice(p.price)}</td><td><span class="tag">${p.theme}</span></td><td>${p.sizes.join(', ')}</td></tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                    <div id="section-orders" style="display:none;">
                        <h2 style="margin-bottom:2rem;">Orders</h2>
                        ${orders.length ? `<table class="admin-table"><thead><tr><th>Order ID</th><th>Date</th><th>Total</th><th>Status</th></tr></thead><tbody>${orders.map(o => `<tr><td>${o.id}</td><td>${o.date}</td><td>${formatPrice(o.total)}</td><td><span class="tag">Delivered</span></td></tr>`).join('')}</tbody></table>` : '<div class="empty-state"><h3>No orders yet</h3><p>Orders will appear here after customers checkout.</p></div>'}
                    </div>
                    <div id="section-users" style="display:none;">
                        <h2 style="margin-bottom:2rem;">Registered Users (${users.length})</h2>
                        ${users.length ? `<table class="admin-table"><thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Joined</th></tr></thead><tbody>${users.map(u => `<tr><td>#${u.id}</td><td>${u.name}</td><td>${u.email}</td><td>${new Date(u.createdAt).toLocaleDateString()}</td></tr>`).join('')}</tbody></table>` : '<div class="empty-state"><h3>No users yet</h3><p>Users will appear here after registration.</p></div>'}
                    </div>
                </main>
            </div>
        `;
    },

    showSection(section, el) {
        document.querySelectorAll('[id^="section-"]').forEach(s => s.style.display = 'none');
        const sectionEl = document.getElementById('section-' + section);
        if (sectionEl) { sectionEl.style.display = 'block'; sectionEl.classList.add('page-transition'); }
        document.querySelectorAll('.admin-nav a').forEach(a => a.classList.remove('active'));
        if (el) el.classList.add('active');
    },

    logout() {
        sessionStorage.removeItem('dripkart_admin');
        this.isAuthenticated = false;
        this.showLogin();
    }
};
