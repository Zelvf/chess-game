
const SKINS = {
    'classic-wood': {
        name: 'Classic Wood',
        icon: '🪵',
        vars: {
            '--board-bg': '#3d1c02',
            '--cell-light': '#f0d9b5',
            '--cell-dark': '#b58863',
            '--cell-selected': '#f6f669cc',
            '--cell-last': '#cdd26a88',
            '--cell-check': '#ff3333cc',
            '--move-dot': '#00000066',
            '--move-capture': '#00000033',
            '--piece-light': '#fffff0',
            '--piece-light-stroke': '#333',
            '--piece-dark': '#2c1a0e',
            '--piece-dark-stroke': '#aaa',
            '--piece-cross': '#555',
            '--ui-bg': '#1a0a00',
            '--ui-panel': '#2d1505',
            '--ui-border': '#6b3a1f',
            '--ui-accent': '#c8872a',
            '--ui-text': '#f5deb3',
            '--ui-text-muted': '#a08060',
            '--ui-btn': '#7a3e14',
            '--ui-btn-hover': '#a05820',
            '--font': "'Cinzel', serif",
            '--board-border': '12px solid #5c2e00',
            '--body-bg': 'radial-gradient(ellipse at center, #3d1c02 0%, #1a0800 100%)'
        }
    },
    'neon-cyber': {
        name: 'Neon Cyber',
        icon: '⚡',
        vars: {
            '--board-bg': '#0a0a1a',
            '--cell-light': '#1a1a3a',
            '--cell-dark': '#0d0d25',
            '--cell-selected': '#00ffff55',
            '--cell-last': '#ff00ff33',
            '--cell-check': '#ff003399',
            '--move-dot': '#00ffff99',
            '--move-capture': '#ff00ff44',
            '--piece-light': '#e0e8ff',
            '--piece-light-stroke': '#00ffff',
            '--piece-dark': '#0a0a2a',
            '--piece-dark-stroke': '#ff00ff',
            '--piece-cross': '#00ffff',
            '--ui-bg': '#050510',
            '--ui-panel': '#0d0d22',
            '--ui-border': '#00ffff44',
            '--ui-accent': '#00ffff',
            '--ui-text': '#e0e8ff',
            '--ui-text-muted': '#6677aa',
            '--ui-btn': '#0a1a3a',
            '--ui-btn-hover': '#001a44',
            '--font': "'Orbitron', monospace",
            '--board-border': '2px solid #00ffff',
            '--body-bg': 'radial-gradient(ellipse at center, #0d0d2a 0%, #020208 100%)'
        }
    },
    'galaxy': {
        name: 'Galaxy',
        icon: '🌌',
        vars: {
            '--board-bg': '#0b0015',
            '--cell-light': '#1e0a3c',
            '--cell-dark': '#0d0022',
            '--cell-selected': '#a855f7aa',
            '--cell-last': '#7c3aed55',
            '--cell-check': '#ef444499',
            '--move-dot': '#c084fc99',
            '--move-capture': '#a855f744',
            '--piece-light': '#f3e8ff',
            '--piece-light-stroke': '#c084fc',
            '--piece-dark': '#100020',
            '--piece-dark-stroke': '#7c3aed',
            '--piece-cross': '#c084fc',
            '--ui-bg': '#05000f',
            '--ui-panel': '#0f0020',
            '--ui-border': '#7c3aed44',
            '--ui-accent': '#a855f7',
            '--ui-text': '#f3e8ff',
            '--ui-text-muted': '#7c3aed',
            '--ui-btn': '#1e0a3c',
            '--ui-btn-hover': '#2d1050',
            '--font': "'Exo 2', sans-serif",
            '--board-border': '2px solid #7c3aed',
            '--body-bg': 'radial-gradient(ellipse at 30% 40%, #1e0a3c 0%, #05000f 60%)'
        }
    },
    'marble-luxury': {
        name: 'Marble Luxury',
        icon: '💎',
        vars: {
            '--board-bg': '#1a1a1a',
            '--cell-light': '#f5f5f0',
            '--cell-dark': '#2a2a2a',
            '--cell-selected': '#d4af3799',
            '--cell-last': '#d4af3744',
            '--cell-check': '#cc000099',
            '--move-dot': '#d4af3788',
            '--move-capture': '#d4af3733',
            '--piece-light': '#ffffff',
            '--piece-light-stroke': '#d4af37',
            '--piece-dark': '#111111',
            '--piece-dark-stroke': '#d4af37',
            '--piece-cross': '#d4af37',
            '--ui-bg': '#0d0d0d',
            '--ui-panel': '#1a1a1a',
            '--ui-border': '#d4af3766',
            '--ui-accent': '#d4af37',
            '--ui-text': '#f5f5f0',
            '--ui-text-muted': '#888',
            '--ui-btn': '#222',
            '--ui-btn-hover': '#333',
            '--font': "'Cormorant Garamond', serif",
            '--board-border': '3px solid #d4af37',
            '--body-bg': 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)'
        }
    },
    'forest': {
        name: 'Forest',
        icon: '🌲',
        vars: {
            '--board-bg': '#1a2e1a',
            '--cell-light': '#a8c898',
            '--cell-dark': '#3a5a3a',
            '--cell-selected': '#ffff0099',
            '--cell-last': '#aaff0044',
            '--cell-check': '#ff330099',
            '--move-dot': '#00660099',
            '--move-capture': '#00440033',
            '--piece-light': '#f5ffe5',
            '--piece-light-stroke': '#2d5a1e',
            '--piece-dark': '#1a2e0a',
            '--piece-dark-stroke': '#8fbe6a',
            '--piece-cross': '#4a8a3a',
            '--ui-bg': '#0d1a0d',
            '--ui-panel': '#1a2e1a',
            '--ui-border': '#4a7a3a55',
            '--ui-accent': '#6ab04c',
            '--ui-text': '#d4f0b8',
            '--ui-text-muted': '#5a8a4a',
            '--ui-btn': '#2a4a2a',
            '--ui-btn-hover': '#3a6a3a',
            '--font': "'Lato', sans-serif",
            '--board-border': '8px solid #1a2e1a',
            '--body-bg': 'radial-gradient(ellipse at center, #1a2e1a 0%, #0a1a0a 100%)'
        }
    },
    'ice-crystal': {
        name: 'Ice Crystal',
        icon: '❄️',
        vars: {
            '--board-bg': '#0a1a2e',
            '--cell-light': '#cce8f8',
            '--cell-dark': '#4a8ab0',
            '--cell-selected': '#ffffff99',
            '--cell-last': '#88ccff55',
            '--cell-check': '#ff444499',
            '--move-dot': '#ffffff99',
            '--move-capture': '#ffffff44',
            '--piece-light': '#f0faff',
            '--piece-light-stroke': '#5588aa',
            '--piece-dark': '#0a1a2e',
            '--piece-dark-stroke': '#88ccff',
            '--piece-cross': '#88ccff',
            '--ui-bg': '#050f1a',
            '--ui-panel': '#0a1a2e',
            '--ui-border': '#4488aa55',
            '--ui-accent': '#66ccff',
            '--ui-text': '#e8f4ff',
            '--ui-text-muted': '#4488aa',
            '--ui-btn': '#0a1a2e',
            '--ui-btn-hover': '#102a40',
            '--font': "'Raleway', sans-serif",
            '--board-border': '2px solid #66ccffaa',
            '--body-bg': 'linear-gradient(135deg, #0a1a2e 0%, #050f1a 100%)'
        }
    },
    'lava': {
        name: 'Lava',
        icon: '🌋',
        vars: {
            '--board-bg': '#1a0000',
            '--cell-light': '#3a1000',
            '--cell-dark': '#1a0000',
            '--cell-selected': '#ff660099',
            '--cell-last': '#ff330044',
            '--cell-check': '#ff0000cc',
            '--move-dot': '#ff660099',
            '--move-capture': '#ff440044',
            '--piece-light': '#ffe0c0',
            '--piece-light-stroke': '#ff4400',
            '--piece-dark': '#1a0000',
            '--piece-dark-stroke': '#ff6600',
            '--piece-cross': '#ff6600',
            '--ui-bg': '#0d0000',
            '--ui-panel': '#1a0800',
            '--ui-border': '#ff440033',
            '--ui-accent': '#ff4400',
            '--ui-text': '#ffe0c0',
            '--ui-text-muted': '#883300',
            '--ui-btn': '#2a0800',
            '--ui-btn-hover': '#3a1000',
            '--font': "'Rajdhani', sans-serif",
            '--board-border': '2px solid #ff4400',
            '--body-bg': 'radial-gradient(ellipse at center, #2a0000 0%, #0d0000 100%)'
        }
    },
    'royal-gold': {
        name: 'Royal Gold',
        icon: '👑',
        vars: {
            '--board-bg': '#0d1b3e',
            '--cell-light': '#e8d5a3',
            '--cell-dark': '#1a3060',
            '--cell-selected': '#ffd70099',
            '--cell-last': '#ffd70044',
            '--cell-check': '#ff222299',
            '--move-dot': '#ffd70099',
            '--move-capture': '#ffd70044',
            '--piece-light': '#fff8e7',
            '--piece-light-stroke': '#b8860b',
            '--piece-dark': '#0d1b3e',
            '--piece-dark-stroke': '#ffd700',
            '--piece-cross': '#ffd700',
            '--ui-bg': '#080f22',
            '--ui-panel': '#0d1b3e',
            '--ui-border': '#ffd70044',
            '--ui-accent': '#ffd700',
            '--ui-text': '#fff8e7',
            '--ui-text-muted': '#8899cc',
            '--ui-btn': '#1a3060',
            '--ui-btn-hover': '#243d7a',
            '--font': "'Cinzel', serif",
            '--board-border': '3px solid #ffd700',
            '--body-bg': 'linear-gradient(135deg, #0d1b3e 0%, #080f22 100%)'
        }
    }
};

class SkinManager {
    constructor() {
        this.current = 'classic-wood';
        this.root = document.documentElement;
    }

    apply(skinId) {
        const skin = SKINS[skinId];
        if (!skin) return;
        this.current = skinId;
        for (const [prop, val] of Object.entries(skin.vars)) {
            this.root.style.setProperty(prop, val);
        }
        // Apply body background
        document.body.style.background = skin.vars['--body-bg'];
        document.body.style.fontFamily = skin.vars['--font'];
        // Special effects per skin
        this.applySpecialEffects(skinId);
    }

    applySpecialEffects(skinId) {
        const board = document.getElementById('chess-board');
        board.className = 'chess-board skin-' + skinId;
    }

    buildSkinSelector(containerId) {
        const container = document.getElementById(containerId);
        container.innerHTML = '';
        for (const [id, skin] of Object.entries(SKINS)) {
            const btn = document.createElement('button');
            btn.className = 'skin-btn' + (id === this.current ? ' active' : '');
            btn.title = skin.name;
            btn.innerHTML = `<span class="skin-icon">${skin.icon}</span><span class="skin-name">${skin.name}</span>`;
            btn.onclick = () => {
                document.querySelectorAll('.skin-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.apply(id);
            };
            container.appendChild(btn);
        }
    }
}
