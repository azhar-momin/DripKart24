/* ============================================
   DRIPKART - Wishlist Module (localStorage)
   ============================================ */

const Wishlist = {
    KEY: 'dripkart_wishlist',

    getItems() {
        return JSON.parse(localStorage.getItem(this.KEY) || '[]');
    },

    save(items) {
        localStorage.setItem(this.KEY, JSON.stringify(items));
        this.updateBadge();
        window.dispatchEvent(new Event('wishlistUpdated'));
    },

    toggle(productId) {
        const items = this.getItems();
        const index = items.indexOf(productId);
        if (index > -1) {
            items.splice(index, 1);
            showToast('Removed from wishlist', 'success');
        } else {
            items.push(productId);
            showToast('Added to wishlist ♥', 'success');
        }
        this.save(items);
        this.updateButtons();
    },

    has(productId) {
        return this.getItems().includes(productId);
    },

    remove(productId) {
        let items = this.getItems();
        items = items.filter(id => id !== productId);
        this.save(items);
        this.updateButtons();
    },

    getCount() {
        return this.getItems().length;
    },

    updateBadge() {
        const badges = document.querySelectorAll('.wishlist-badge');
        const count = this.getCount();
        badges.forEach(badge => {
            if (count > 0) {
                badge.textContent = count;
                badge.style.display = 'flex';
            } else {
                badge.style.display = 'none';
            }
        });
    },

    updateButtons() {
        document.querySelectorAll('[data-wishlist]').forEach(btn => {
            const id = parseInt(btn.dataset.wishlist);
            if (this.has(id)) {
                btn.classList.add('active');
                btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
            } else {
                btn.classList.remove('active');
                btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
            }
        });
    }
};
