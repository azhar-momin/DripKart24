/* ============================================
   DRIPKART - Cart Module (localStorage)
   ============================================ */

const Cart = {
    KEY: 'dripkart_cart',

    getItems() {
        return JSON.parse(localStorage.getItem(this.KEY) || '[]');
    },

    save(items) {
        localStorage.setItem(this.KEY, JSON.stringify(items));
        this.updateBadge();
        window.dispatchEvent(new Event('cartUpdated'));
    },

    addItem(productId, size, color, qty = 1) {
        const items = this.getItems();
        const existing = items.find(i => i.productId === productId && i.size === size && i.color === color);
        if (existing) {
            existing.qty += qty;
        } else {
            items.push({ productId, size, color, qty });
        }
        this.save(items);
        showToast('Added to cart', 'success');
    },

    removeItem(productId, size, color) {
        let items = this.getItems();
        items = items.filter(i => !(i.productId === productId && i.size === size && i.color === color));
        this.save(items);
    },

    updateQty(productId, size, color, qty) {
        const items = this.getItems();
        const item = items.find(i => i.productId === productId && i.size === size && i.color === color);
        if (item) {
            item.qty = Math.max(1, qty);
            this.save(items);
        }
    },

    getTotal() {
        return this.getItems().reduce((total, item) => {
            const product = getProductById(item.productId);
            return total + (product ? product.price * item.qty : 0);
        }, 0);
    },

    getCount() {
        return this.getItems().reduce((count, item) => count + item.qty, 0);
    },

    clear() {
        localStorage.removeItem(this.KEY);
        this.updateBadge();
        window.dispatchEvent(new Event('cartUpdated'));
    },

    updateBadge() {
        const badges = document.querySelectorAll('.cart-badge');
        const count = this.getCount();
        badges.forEach(badge => {
            if (count > 0) {
                badge.textContent = count;
                badge.style.display = 'flex';
                badge.classList.remove('badge-cart');
                void badge.offsetWidth;
                badge.classList.add('badge-cart');
            } else {
                badge.style.display = 'none';
            }
        });
    }
};
