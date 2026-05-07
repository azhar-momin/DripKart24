/* ============================================
   DRIPKART - AI Stylist Module
   ============================================ */

const AIStylist = {
    currentStep: 0,
    selections: { bodyType: null, style: null, occasion: null },

    bodyTypes: [
        { id: 'slim', name: 'Slim', desc: 'Lean build, narrow shoulders', icon: '🧍' },
        { id: 'athletic', name: 'Athletic', desc: 'Broad shoulders, fit build', icon: '💪' },
        { id: 'average', name: 'Average', desc: 'Standard proportions', icon: '🙂' },
        { id: 'plus', name: 'Plus', desc: 'Fuller build, wider frame', icon: '😎' }
    ],

    styles: [
        { id: 'minimal', name: 'Minimal', desc: 'Clean lines, neutral tones' },
        { id: 'streetwear', name: 'Streetwear', desc: 'Bold, urban, oversized' },
        { id: 'korean', name: 'Korean', desc: 'Layered, textured, trendy' },
        { id: 'classic', name: 'Classic', desc: 'Timeless, tailored, refined' }
    ],

    occasions: [
        { id: 'casual', name: 'Casual', desc: 'Everyday relaxed looks' },
        { id: 'office', name: 'Office', desc: 'Smart casual workwear' },
        { id: 'party', name: 'Party', desc: 'Night out ready' },
        { id: 'date', name: 'Date Night', desc: 'Impressive yet effortless' }
    ],

    init() {
        this.renderQuiz();
        this.showStep(0);
    },

    renderQuiz() {
        const quizEl = document.getElementById('stylist-quiz');
        if (!quizEl) return;

        quizEl.innerHTML = `
            <div class="quiz-step active" id="quiz-step-0">
                <h3>What's your body type?</h3>
                <p>This helps us recommend the best fits for you.</p>
                <div class="quiz-options">
                    ${this.bodyTypes.map(bt => `
                        <div class="quiz-option" onclick="AIStylist.select('bodyType','${bt.id}',this)">
                            <div style="font-size:2rem;margin-bottom:0.5rem;">${bt.icon}</div>
                            <h4>${bt.name}</h4>
                            <p>${bt.desc}</p>
                        </div>
                    `).join('')}
                </div>
                <div class="quiz-nav">
                    <div></div>
                    <button class="btn btn-primary" onclick="AIStylist.nextStep()" id="quiz-next-0" disabled>Next →</button>
                </div>
            </div>
            <div class="quiz-step" id="quiz-step-1">
                <h3>What's your style?</h3>
                <p>Pick the aesthetic that speaks to you.</p>
                <div class="quiz-options">
                    ${this.styles.map(s => `
                        <div class="quiz-option" onclick="AIStylist.select('style','${s.id}',this)">
                            <h4>${s.name}</h4>
                            <p>${s.desc}</p>
                        </div>
                    `).join('')}
                </div>
                <div class="quiz-nav">
                    <button class="btn btn-secondary" onclick="AIStylist.prevStep()">← Back</button>
                    <button class="btn btn-primary" onclick="AIStylist.nextStep()" id="quiz-next-1" disabled>Next →</button>
                </div>
            </div>
            <div class="quiz-step" id="quiz-step-2">
                <h3>What's the occasion?</h3>
                <p>We'll tailor recommendations to where you're headed.</p>
                <div class="quiz-options">
                    ${this.occasions.map(o => `
                        <div class="quiz-option" onclick="AIStylist.select('occasion','${o.id}',this)">
                            <h4>${o.name}</h4>
                            <p>${o.desc}</p>
                        </div>
                    `).join('')}
                </div>
                <div class="quiz-nav">
                    <button class="btn btn-secondary" onclick="AIStylist.prevStep()">← Back</button>
                    <button class="btn btn-accent" onclick="AIStylist.showResults()">Get Recommendations ✨</button>
                </div>
            </div>
        `;
    },

    select(field, value, el) {
        this.selections[field] = value;
        el.parentElement.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
        el.classList.add('selected');
        const nextBtn = document.getElementById('quiz-next-' + this.currentStep);
        if (nextBtn) nextBtn.disabled = false;
        if (typeof Mannequin !== 'undefined') {
            Mannequin.update(this.selections);
        }
    },

    showStep(step) {
        this.currentStep = step;
        document.querySelectorAll('.quiz-step').forEach(el => el.classList.remove('active'));
        const stepEl = document.getElementById('quiz-step-' + step);
        if (stepEl) {
            stepEl.classList.add('active');
            stepEl.classList.add('page-transition');
        }
    },

    nextStep() {
        if (this.currentStep < 2) {
            this.showStep(this.currentStep + 1);
        }
    },

    prevStep() {
        if (this.currentStep > 0) {
            this.showStep(this.currentStep - 1);
        }
    },

    showResults() {
        if (!this.selections.bodyType || !this.selections.style || !this.selections.occasion) {
            showToast('Please complete all steps', 'error');
            return;
        }
        const recommended = this.getRecommendations();
        const resultsEl = document.getElementById('stylist-results');
        const quizEl = document.getElementById('stylist-quiz');
        if (quizEl) quizEl.style.display = 'none';
        if (resultsEl) {
            resultsEl.style.display = 'block';
            resultsEl.innerHTML = `
                <div class="page-transition">
                    <div style="text-align:center;margin-bottom:3rem;">
                        <h2>Your Curated Outfit</h2>
                        <p style="color:var(--text-secondary);">Based on your ${this.selections.bodyType} build, ${this.selections.style} style, for ${this.selections.occasion}</p>
                    </div>
                    <div class="outfit-preview">
                        <h4 style="margin-bottom:1.5rem;font-family:var(--font-body);font-size:0.8rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;">Recommended Look</h4>
                        <div class="product-grid">
                            ${recommended.map(p => createProductCard(p)).join('')}
                        </div>
                    </div>
                    <div style="text-align:center;margin-top:2rem;display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;">
                        <button class="btn btn-accent" onclick="AIStylist.addAllToCart(${JSON.stringify(recommended.map(p=>p.id))})">Add Full Outfit to Cart</button>
                        <button class="btn btn-secondary" onclick="AIStylist.restart()">Try Again</button>
                    </div>
                </div>
            `;
            initProductCardEvents();
        }
    },

    getRecommendations() {
        const { style, occasion } = this.selections;
        let theme = style === 'minimal' || style === 'classic' ? 'old-money' : 'gen-z';
        let products = getProductsByTheme(theme);

        // Pick complementary items: top, bottom, shoes, accessory
        const tops = products.filter(p => ['shirts', 'tees', 'sweaters', 'hoodies'].includes(p.category));
        const bottoms = products.filter(p => p.category === 'pants');
        const shoes = products.filter(p => p.category === 'footwear');
        const accessories = products.filter(p => p.category === 'accessories');

        const pick = arr => arr[Math.floor(Math.random() * arr.length)];
        const outfit = [];
        if (tops.length) outfit.push(pick(tops));
        if (bottoms.length) outfit.push(pick(bottoms));
        if (shoes.length) outfit.push(pick(shoes));
        if (accessories.length) outfit.push(pick(accessories));

        return outfit;
    },

    addAllToCart(ids) {
        ids.forEach(id => {
            const p = getProductById(id);
            if (p) Cart.addItem(id, p.sizes[1] || p.sizes[0], p.colors[0]);
        });
        showToast('Full outfit added to cart!', 'success');
    },

    restart() {
        this.selections = { bodyType: null, style: null, occasion: null };
        const resultsEl = document.getElementById('stylist-results');
        const quizEl = document.getElementById('stylist-quiz');
        if (resultsEl) resultsEl.style.display = 'none';
        if (quizEl) quizEl.style.display = 'block';
        this.renderQuiz();
        this.showStep(0);
        if (typeof Mannequin !== 'undefined') Mannequin.reset();
    }
};
