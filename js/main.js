
class GameController {
    constructor() {
        this.engine = new ChessEngine();
        this.ai = new ChessAI(this.engine);
        this.skinManager = new SkinManager();
        this.board = null;
        this.mode = 'pvp'; // 'pvp', 'pva'
        this.playerColor = 'white';
        this.aiColor = 'black';
        this.difficulty = 'intermediate';
        this.aiThinking = false;
        this.timers = { white: null, black: null };
        this.timeLeft = { white: 0, black: 0 };
        this.timeIncrement = 0;
        this.clockActive = false;
        this.clockEnabled = false;
        this.soundEnabled = true;
        this.audioCtx = null;
        this.gameStarted = false;
    }

    init() {
        this.board = new ChessBoard(this.engine, (move) => this.onMove(move), (fr, fc, tr, tc) => this.showPromoDialog(fr, fc, tr, tc));
        this.skinManager.buildSkinSelector('skin-selector');
        this.skinManager.apply('classic-wood');
        this.setupEventListeners();
        this.renderMoveHistory();
        this.renderCaptured();
        this.updateStatus();
        this.updatePlayerInfo();
        this.showScreen('menu-screen');
    }

    setupEventListeners() {
        document.getElementById('btn-pvp').onclick = () => { this.mode = 'pvp'; this.updateModeUI(); };
        document.getElementById('btn-pva').onclick = () => { this.mode = 'pva'; this.updateModeUI(); };
        document.getElementById('btn-analysis').onclick = () => { this.mode = 'analysis'; this.updateModeUI(); };
        document.getElementById('btn-play-white').onclick = () => { this.playerColor = 'white'; this.aiColor = 'black'; document.querySelectorAll('.side-btn').forEach(b=>b.classList.remove('active')); document.getElementById('btn-play-white').classList.add('active'); };
        document.getElementById('btn-play-black').onclick = () => { this.playerColor = 'black'; this.aiColor = 'white'; document.querySelectorAll('.side-btn').forEach(b=>b.classList.remove('active')); document.getElementById('btn-play-black').classList.add('active'); };
        document.getElementById('btn-start-game').onclick = () => this.startGame();
        document.getElementById('btn-resign').onclick = () => this.resign();
        document.getElementById('btn-draw').onclick = () => this.offerDraw();
        document.getElementById('btn-undo').onclick = () => this.undo();
        document.getElementById('btn-flip').onclick = () => { this.board.flip(); };
        document.getElementById('btn-new-game').onclick = () => this.showScreen('menu-screen');
        document.getElementById('btn-modal-new').onclick = () => { this.closeModal(); this.showScreen('menu-screen'); };
        document.getElementById('btn-modal-close').onclick = () => this.closeModal();
        document.getElementById('btn-sound').onclick = () => { this.soundEnabled = !this.soundEnabled; document.getElementById('btn-sound').textContent = this.soundEnabled ? '🔊' : '🔇'; };

        // Difficulty
        document.querySelectorAll('.diff-btn').forEach(btn => {
            btn.onclick = () => { document.querySelectorAll('.diff-btn').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); this.difficulty = btn.dataset.diff; };
        });

        // Time controls
        document.querySelectorAll('.time-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.time-btn').forEach(b=>b.classList.remove('active'));
                btn.classList.add('active');
                const [mins, inc] = btn.dataset.time.split('+').map(Number);
                this.timeLeft = { white: mins * 60, black: mins * 60 };
                this.timeIncrement = inc || 0;
                this.clockEnabled = mins > 0;
            };
        });

        // Promo buttons
        document.querySelectorAll('.promo-btn').forEach(btn => {
            btn.onclick = () => {
                const piece = btn.dataset.piece;
                if (this._promoCallback) { this._promoCallback(piece); this._promoCallback = null; }
                document.getElementById('promo-dialog').classList.add('hidden');
            };
        });
    }

    updateModeUI() {
        document.querySelectorAll('.mode-btn').forEach(b=>b.classList.remove('active'));
        document.getElementById('btn-' + (this.mode === 'pvp' ? 'pvp' : this.mode === 'pva' ? 'pva' : 'analysis')).classList.add('active');
        document.getElementById('ai-options').style.display = this.mode === 'pva' ? 'flex' : 'none';
    }

    startGame() {
        this.engine.reset();
        this.board.clearHighlights();
        this.board.flipped = this.mode === 'pva' && this.playerColor === 'black';
        this.board.updateCoordinates();
        this.board.render();
        this.gameStarted = true;
        this.aiThinking = false;
        this.renderMoveHistory();
        this.renderCaptured();
        this.stopClocks();
        if (this.clockEnabled) { this.startClock(); }
        this.updateStatus();
        this.updatePlayerInfo();
        this.showScreen('game-screen');
        // Rebuild game-screen skin selector
        this.skinManager.buildSkinSelector('skin-selector-game');
        if (this.mode === 'pva' && this.aiColor === 'white') setTimeout(() => this.triggerAI(), 300);
    }

    onMove(moveRecord) {
        this.playSound(moveRecord);
        this.renderMoveHistory();
        this.renderCaptured();
        this.updateStatus();
        this.updatePlayerInfo();
        if (this.clockEnabled) { this.switchClock(moveRecord.color); }
        const gs = this.engine.gameState;
        if (gs === 'checkmate' || gs === 'stalemate' || gs === 'draw50') {
            setTimeout(() => this.showEndModal(gs), 400);
            return;
        }
        if (this.mode === 'pva' && this.engine.currentTurn === this.aiColor) {
            setTimeout(() => this.triggerAI(), 300);
        }
    }

    triggerAI() {
        if (this.aiThinking || (this.engine.gameState !== 'playing' && this.engine.gameState !== 'check')) return;
        this.aiThinking = true;
        document.getElementById('ai-thinking').style.display = 'flex';
        setTimeout(() => {
            const best = this.ai.getBestMove(this.aiColor, this.difficulty);
            document.getElementById('ai-thinking').style.display = 'none';
            this.aiThinking = false;
            if (best) {
                this.board.executeMove(best.from.row, best.from.col, best.to.row, best.to.col, 'queen');
            }
        }, 80);
    }

    resign() {
        if (!this.gameStarted) return;
        const color = this.engine.currentTurn;
        this.engine.gameState = 'resign';
        this.engine.winner = color === 'white' ? 'black' : 'white';
        this.stopClocks();
        this.showEndModal('resign');
    }

    offerDraw() {
        if (!this.gameStarted) return;
        if (this.mode === 'pvp') { this.engine.gameState = 'draw'; this.stopClocks(); this.showEndModal('draw'); }
        else { this.showToast('Draw offer declined by AI'); }
    }

    undo() {
        if (this.engine.moveHistory.length === 0) return;
        // Simple undo: restart and replay
        const history = [...this.engine.moveHistory];
        const undoCount = this.mode === 'pva' ? 2 : 1;
        const targetLen = Math.max(0, history.length - undoCount);
        this.engine.reset();
        for (let i = 0; i < targetLen; i++) {
            const m = history[i];
            this.engine.makeMove(m.from.row, m.from.col, m.to.row, m.to.col, m.promoPiece || 'queen');
        }
        this.board.lastMove = this.engine.moveHistory.length > 0 ? this.engine.moveHistory[this.engine.moveHistory.length-1] : null;
        this.board.selectedCell = null; this.board.legalMoves = [];
        this.board.render();
        this.renderMoveHistory(); this.renderCaptured(); this.updateStatus(); this.updatePlayerInfo();
    }

    showPromoDialog(fromRow, fromCol, toRow, toCol) {
        const color = this.engine.board[fromRow][fromCol]?.color || 'white';
        const dialog = document.getElementById('promo-dialog');
        dialog.querySelector('.promo-color-label').textContent = color.charAt(0).toUpperCase() + color.slice(1) + ' — Choose promotion:';
        ['queen','rook','bishop','knight'].forEach(p => {
            const btn = dialog.querySelector(`[data-piece="${p}"]`);
            const pieceSvg = PIECES_SVG[p](color);
            btn.innerHTML = pieceSvg;
        });
        dialog.classList.remove('hidden');
        this._promoCallback = (piece) => { this.board.executeMove(fromRow, fromCol, toRow, toCol, piece); };
    }

    renderMoveHistory() {
        const container = document.getElementById('move-history');
        const moves = this.engine.moveHistory;
        let html = '';
        for (let i = 0; i < moves.length; i += 2) {
            const num = Math.floor(i/2) + 1;
            const white = moves[i] ? `<span class="notation white-move">${moves[i].notation}</span>` : '';
            const black = moves[i+1] ? `<span class="notation black-move">${moves[i+1].notation}</span>` : '';
            html += `<div class="move-row ${i === moves.length-1 || i === moves.length-2 ? 'current' : ''}"><span class="move-num">${num}.</span>${white}${black}</div>`;
        }
        container.innerHTML = html || '<div class="no-moves">No moves yet</div>';
        container.scrollTop = container.scrollHeight;
    }

    renderCaptured() {
        const order = ['queen','rook','bishop','knight','pawn'];
        ['white','black'].forEach(color => {
            const pieces = this.engine.capturedPieces[color];
            const sorted = [...pieces].sort((a,b) => order.indexOf(a.type) - order.indexOf(b.type));
            const el = document.getElementById(`captured-${color}`);
            el.innerHTML = sorted.map(p => `<span class="cap-piece">${PIECES_SVG[p.type](p.color)}</span>`).join('');
            // Material advantage
            const myVal = this.engine.getBoardMaterialValue(color);
            const oppVal = this.engine.getBoardMaterialValue(color === 'white' ? 'black' : 'white');
            const adv = myVal - oppVal;
            const advEl = document.getElementById(`adv-${color}`);
            if (advEl) advEl.textContent = adv > 0 ? `+${adv}` : '';
        });
    }

    updateStatus() {
        const el = document.getElementById('game-status');
        const gs = this.engine.gameState;
        const turn = this.engine.currentTurn;
        const msgs = {
            playing: `${turn.charAt(0).toUpperCase()+turn.slice(1)}'s turn`,
            check: `⚠️ ${turn.charAt(0).toUpperCase()+turn.slice(1)} is in CHECK!`,
            checkmate: `♟️ Checkmate! ${this.engine.winner?.charAt(0).toUpperCase()+this.engine.winner?.slice(1)} wins!`,
            stalemate: '🤝 Stalemate — Draw!',
            draw50: '🤝 Draw by 50-move rule!',
            resign: `🏳️ ${this.engine.winner?.charAt(0).toUpperCase()+this.engine.winner?.slice(1)} wins by resignation!`,
            draw: '🤝 Draw agreed!'
        };
        el.textContent = msgs[gs] || '';
        el.className = 'game-status ' + gs;
    }

    updatePlayerInfo() {
        const turn = this.engine.currentTurn;
        document.getElementById('white-indicator').classList.toggle('active-turn', turn === 'white');
        document.getElementById('black-indicator').classList.toggle('active-turn', turn === 'black');
        document.getElementById('move-count').textContent = `Move ${this.engine.fullMoveNumber}`;
    }

    startClock() {
        this.clockActive = true;
        this.runClock('white');
    }

    switchClock(justMoved) {
        clearInterval(this.timers.white); clearInterval(this.timers.black);
        if (!this.clockActive) return;
        this.timeLeft[justMoved] += this.timeIncrement;
        this.updateClockDisplay();
        const next = justMoved === 'white' ? 'black' : 'white';
        if (this.engine.gameState === 'playing' || this.engine.gameState === 'check') this.runClock(next);
    }

    runClock(color) {
        clearInterval(this.timers[color]);
        this.timers[color] = setInterval(() => {
            this.timeLeft[color]--;
            this.updateClockDisplay();
            if (this.timeLeft[color] <= 0) {
                clearInterval(this.timers[color]);
                this.engine.gameState = 'timeout';
                this.engine.winner = color === 'white' ? 'black' : 'white';
                this.showEndModal('timeout');
            }
        }, 1000);
    }

    stopClocks() { clearInterval(this.timers.white); clearInterval(this.timers.black); this.clockActive = false; }

    updateClockDisplay() {
        ['white','black'].forEach(c => {
            const el = document.getElementById(`clock-${c}`);
            if (!el) return;
            const t = Math.max(0, this.timeLeft[c]);
            const mins = Math.floor(t/60).toString().padStart(2,'0');
            const secs = (t%60).toString().padStart(2,'0');
            el.textContent = `${mins}:${secs}`;
            el.classList.toggle('clock-urgent', t < 30);
        });
    }

    showEndModal(type) {
        this.stopClocks();
        const modal = document.getElementById('end-modal');
        const title = document.getElementById('modal-title');
        const msg = document.getElementById('modal-message');
        const winner = this.engine.winner;
        const wName = winner ? winner.charAt(0).toUpperCase()+winner.slice(1) : '';
        const labels = {
            checkmate: [`♟️ Checkmate!`, `${wName} wins the game!`],
            stalemate: [`🤝 Stalemate!`, `The game is a draw.`],
            draw50: [`🤝 Draw!`, `50-move rule — no progress.`],
            resign: [`🏳️ Resignation!`, `${wName} wins!`],
            draw: [`🤝 Draw Agreed!`, `The players agreed to a draw.`],
            timeout: [`⏱️ Time's Up!`, `${wName} wins on time!`]
        };
        [title.textContent, msg.textContent] = labels[type] || ['Game Over', ''];
        modal.classList.remove('hidden');
        if (type === 'checkmate') this.launchConfetti();
    }

    closeModal() { document.getElementById('end-modal').classList.add('hidden'); }

    launchConfetti() {
        const canvas = document.getElementById('confetti-canvas');
        canvas.width = window.innerWidth; canvas.height = window.innerHeight;
        canvas.style.display = 'block';
        const ctx = canvas.getContext('2d');
        const pieces = Array.from({length:120},()=>({x:Math.random()*canvas.width,y:Math.random()*-canvas.height,w:8+Math.random()*8,h:12+Math.random()*10,color:`hsl(${Math.random()*360},90%,60%)`,vx:(Math.random()-0.5)*4,vy:3+Math.random()*4,rot:Math.random()*360,rotV:(Math.random()-0.5)*6}));
        let frame = 0;
        const animate = () => {
            ctx.clearRect(0,0,canvas.width,canvas.height);
            pieces.forEach(p=>{p.y+=p.vy;p.x+=p.vx;p.rot+=p.rotV;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot*Math.PI/180);ctx.fillStyle=p.color;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore();});
            frame++;
            if (frame < 180) requestAnimationFrame(animate); else canvas.style.display='none';
        };
        animate();
    }

    showToast(msg) {
        const t = document.getElementById('toast');
        t.textContent = msg; t.classList.add('show');
        setTimeout(()=>t.classList.remove('show'), 2500);
    }

    showScreen(id) {
        document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
        document.getElementById(id).classList.add('active');
    }

    playSound(move) {
        if (!this.soundEnabled) return;
        if (!this.audioCtx) this.audioCtx = new (window.AudioContext||window.webkitAudioContext)();
        const ctx = this.audioCtx;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        if (move.special === 'castleK' || move.special === 'castleQ') { osc.frequency.value = 523; gain.gain.setValueAtTime(0.15,ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.4); }
        else if (move.captured) { osc.frequency.value = 300; gain.gain.setValueAtTime(0.2,ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.25); }
        else { osc.frequency.value = 420; gain.gain.setValueAtTime(0.1,ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.18); }
        osc.start(ctx.currentTime); osc.stop(ctx.currentTime+0.4);
    }
}

let game;
document.addEventListener('DOMContentLoaded', () => { game = new GameController(); game.init(); });
