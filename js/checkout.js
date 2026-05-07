/* ============================================
   DRIPKART - Checkout Module
   Fake UPI Payment Gateway
   ============================================ */

const Checkout = {
    currentStep: 1,
    shippingData: {},
    paymentMethod: 'upi',

    init() {
        this.renderSteps();
        this.showStep(1);
    },

    renderSteps() {
        const stepsEl = document.getElementById('checkout-steps');
        if (!stepsEl) return;
        stepsEl.innerHTML = `
            <div class="checkout-step active" data-step="1">
                <span class="checkout-step-num">1</span>
                <span>Shipping</span>
            </div>
            <div class="checkout-step" data-step="2">
                <span class="checkout-step-num">2</span>
                <span>Payment</span>
            </div>
            <div class="checkout-step" data-step="3">
                <span class="checkout-step-num">3</span>
                <span>Confirmation</span>
            </div>
        `;
    },

    showStep(step) {
        this.currentStep = step;
        document.querySelectorAll('.checkout-step').forEach((el, i) => {
            el.classList.remove('active', 'completed');
            if (i + 1 < step) el.classList.add('completed');
            if (i + 1 === step) el.classList.add('active');
        });
        document.querySelectorAll('.checkout-form-step').forEach(el => {
            el.classList.remove('active');
        });
        const activeStep = document.getElementById('step-' + step);
        if (activeStep) activeStep.classList.add('active');
    },

    submitShipping() {
        const form = document.getElementById('shipping-form');
        const name = form.querySelector('[name="fullname"]').value;
        const address = form.querySelector('[name="address"]').value;
        const city = form.querySelector('[name="city"]').value;
        const pincode = form.querySelector('[name="pincode"]').value;
        const phone = form.querySelector('[name="phone"]').value;

        if (!name || !address || !city || !pincode || !phone) {
            showToast('Please fill all fields', 'error');
            return;
        }

        this.shippingData = { name, address, city, pincode, phone };
        this.showStep(2);
    },

    selectPayment(method) {
        this.paymentMethod = method;
        document.querySelectorAll('.payment-option').forEach(el => {
            el.classList.remove('active');
        });
        event.currentTarget.classList.add('active');
    },

    processPayment() {
        const upiInput = document.getElementById('upi-id');
        if (this.paymentMethod === 'upi' && upiInput) {
            if (!upiInput.value || !upiInput.value.includes('@')) {
                showToast('Enter a valid UPI ID', 'error');
                return;
            }
        }

        const processingEl = document.getElementById('payment-processing');
        const formEl = document.getElementById('payment-form');
        if (formEl) formEl.style.display = 'none';
        if (processingEl) processingEl.style.display = 'flex';

        setTimeout(() => {
            if (processingEl) processingEl.style.display = 'none';
            this.showStep(3);
            this.showSuccess();
            Cart.clear();
        }, 3000);
    },

    showSuccess() {
        const orderId = 'DK' + Date.now().toString().slice(-8);
        const successEl = document.getElementById('step-3');
        if (successEl) {
            successEl.innerHTML = `
                <div class="payment-success page-transition">
                    <div class="checkmark">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                            <path d="M20 6L9 17l-5-5"/>
                        </svg>
                    </div>
                    <h2>Order Confirmed!</h2>
                    <p style="color:var(--text-secondary);margin:1rem 0;">Your order <strong>#${orderId}</strong> has been placed successfully.</p>
                    <p style="color:var(--text-secondary);font-size:0.9rem;">Estimated delivery: 5-7 business days</p>
                    <div style="margin-top:2rem;">
                        <a href="../index.html" class="btn btn-primary">Continue Shopping</a>
                    </div>
                </div>
            `;
            this.createConfetti();
        }
    },

    createConfetti() {
        const colors = ['#39FF14', '#C9A96E', '#FF4500', '#87CEEB', '#FFD700', '#FF69B4'];
        const container = document.createElement('div');
        container.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;overflow:hidden;';
        document.body.appendChild(container);

        for (let i = 0; i < 80; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.cssText = `
                left: ${Math.random() * 100}%;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                animation-delay: ${Math.random() * 2}s;
                animation-duration: ${2 + Math.random() * 2}s;
                width: ${4 + Math.random() * 8}px;
                height: ${4 + Math.random() * 8}px;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            `;
            container.appendChild(piece);
        }

        setTimeout(() => container.remove(), 5000);
    }
};
