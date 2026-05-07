/* ============================================
   DRIPKART - Mannequin Module (CSS 3D)
   ============================================ */

const Mannequin = {
    outfitMap: {
        minimal:     { top: '#D4C4A8', topLabel: 'Linen Shirt',    bottom: '#1A1A1A', bottomLabel: 'Tailored Trousers', shoe: '#8B4513' },
        classic:     { top: '#4A5043', topLabel: 'Polo Shirt',     bottom: '#1A1A1A', bottomLabel: 'Wool Trousers',     shoe: '#8B4513' },
        streetwear:  { top: '#0A0A0A', topLabel: 'Graphic Tee',    bottom: '#333333', bottomLabel: 'Cargo Pants',       shoe: '#F0F0F0' },
        korean:      { top: '#F0F0F0', topLabel: 'Layered Tee',    bottom: '#0A0A0A', bottomLabel: 'Wide Pants',        shoe: '#0A0A0A' },
    },

    bodyScales: {
        slim:     { width: '50%', torsoH: '32%', legH: '38%' },
        athletic: { width: '65%', torsoH: '35%', legH: '38%' },
        average:  { width: '58%', torsoH: '33%', legH: '38%' },
        plus:     { width: '72%', torsoH: '36%', legH: '37%' },
    },

    init() {
        this.render();
    },

    render() {
        const container = document.getElementById('mannequin-container');
        if (!container) return;

        container.innerHTML = `
            <div class="mannequin-stage" id="mannequin-stage">
                <div class="mannequin-body" id="mannequin-body">
                    <div class="mannequin-head" id="mannequin-head"></div>
                    <div class="mannequin-torso" id="mannequin-torso">Top</div>
                    <div class="mannequin-legs" id="mannequin-legs">Bottom</div>
                    <div class="mannequin-shoes" id="mannequin-shoes">
                        <div class="mannequin-shoe"></div>
                        <div class="mannequin-shoe"></div>
                    </div>
                </div>
            </div>
            <div style="text-align:center;margin-top:1rem;">
                <span style="font-size:0.7rem;color:var(--text-tertiary);text-transform:uppercase;letter-spacing:0.1em;">Hover to pause rotation</span>
            </div>
        `;
    },

    update(selections) {
        const body = document.getElementById('mannequin-body');
        const torso = document.getElementById('mannequin-torso');
        const legs = document.getElementById('mannequin-legs');
        const shoes = document.querySelectorAll('.mannequin-shoe');

        if (selections.bodyType && body) {
            const scale = this.bodyScales[selections.bodyType];
            body.style.width = scale.width;
            body.style.transition = 'all 0.5s ease';
            if (torso) torso.style.height = scale.torsoH;
            if (legs) legs.style.height = scale.legH;
        }

        if (selections.style) {
            const outfit = this.outfitMap[selections.style];
            if (torso) {
                torso.style.background = outfit.top;
                torso.textContent = outfit.topLabel;
                torso.style.color = this.getContrast(outfit.top);
                torso.style.transition = 'all 0.5s ease';
            }
            if (legs) {
                legs.style.background = outfit.bottom;
                legs.textContent = outfit.bottomLabel;
                legs.style.color = this.getContrast(outfit.bottom);
                legs.style.transition = 'all 0.5s ease';
            }
            shoes.forEach(s => {
                s.style.background = outfit.shoe;
                s.style.transition = 'all 0.5s ease';
            });
        }
    },

    reset() {
        this.render();
    },

    getContrast(hex) {
        const r = parseInt(hex.slice(1,3), 16);
        const g = parseInt(hex.slice(3,5), 16);
        const b = parseInt(hex.slice(5,7), 16);
        const brightness = (r * 299 + g * 587 + b * 114) / 1000;
        return brightness > 128 ? '#1A1A1A' : '#F0F0F0';
    }
};
