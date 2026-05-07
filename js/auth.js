/* ============================================
   DRIPKART - Auth Module (localStorage)
   ============================================ */

const Auth = {
    KEY: 'dripkart_users',
    SESSION: 'dripkart_session',

    getUsers() {
        return JSON.parse(localStorage.getItem(this.KEY) || '[]');
    },

    saveUsers(users) {
        localStorage.setItem(this.KEY, JSON.stringify(users));
    },

    signup(name, email, password) {
        const users = this.getUsers();
        if (users.find(u => u.email === email)) {
            return { success: false, message: 'Email already registered' };
        }
        const user = { id: Date.now(), name, email, password, createdAt: new Date().toISOString() };
        users.push(user);
        this.saveUsers(users);
        this.setSession(user);
        return { success: true, message: 'Account created successfully!' };
    },

    login(email, password) {
        const users = this.getUsers();
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            this.setSession(user);
            return { success: true, message: 'Welcome back, ' + user.name + '!' };
        }
        return { success: false, message: 'Invalid email or password' };
    },

    logout() {
        localStorage.removeItem(this.SESSION);
        window.dispatchEvent(new Event('authChanged'));
    },

    setSession(user) {
        localStorage.setItem(this.SESSION, JSON.stringify({ id: user.id, name: user.name, email: user.email }));
        window.dispatchEvent(new Event('authChanged'));
    },

    getSession() {
        return JSON.parse(localStorage.getItem(this.SESSION));
    },

    isLoggedIn() {
        return !!this.getSession();
    },

    updateNavbar() {
        const session = this.getSession();
        const userBtns = document.querySelectorAll('.user-action-btn');
        userBtns.forEach(btn => {
            if (session) {
                btn.title = session.name;
                btn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>`;
            }
        });
    }
};
