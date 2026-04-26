
// SVG piece paths — clean, professional
const PIECES_SVG = {
    king: (color) => `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
        <g class="piece-svg" fill="${color==='white'?'var(--piece-light)':'var(--piece-dark)'}" stroke="${color==='white'?'var(--piece-light-stroke)':'var(--piece-dark-stroke)'}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M 22.5,11.63 L 22.5,6" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M 20,8 L 25,8" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25"/>
        <path d="M 11.5,37 C 17,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 L 22.5,27 L 22.5,23.5 C 20,16 10.5,13 6.5,19.5 C 3.5,25.5 12.5,30 12.5,30 L 11.5,37"/>
        <path d="M 11.5,30 C 17,27 27,27 32.5,30" fill="none" stroke-width="1"/>
        <path d="M 11.5,33.5 C 17,30.5 27,30.5 32.5,33.5" fill="none" stroke-width="1"/>
        <path d="M 11.5,37 C 17,34 27,34 32.5,37" fill="none" stroke-width="1"/>
        </g></svg>`,

    queen: (color) => `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
        <g fill="${color==='white'?'var(--piece-light)':'var(--piece-dark)'}" stroke="${color==='white'?'var(--piece-light-stroke)':'var(--piece-dark-stroke)'}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M 9,26 C 17.5,24.5 30,24.5 36,26 L 38.5,13.5 L 31,25 L 30.7,10.9 L 22.5,24.5 L 14.3,10.9 L 14,25 L 6.5,13.5 Z" stroke-linejoin="miter"/>
        <path d="M 9,26 C 9,28 10.5,28 11.5,30 C 12.5,31.5 12.5,31 12,33.5 C 10.5,34.5 11,36 11,36 C 9.5,37.5 11.5,38.5 11.5,38.5 C 17.5,40.5 27.5,40.5 33.5,38.5 C 33.5,38.5 35.5,37.5 34,36 C 34,36 34.5,34.5 33,33.5 C 32.5,31 32.5,31.5 33.5,30 C 34.5,28 36,28 36,26 C 27.5,24.5 17.5,24.5 9,26 Z"/>
        <path d="M 11.5,30 C 15,29 30,29 33.5,30" fill="none" stroke-width="1"/>
        <path d="M 12,33.5 C 15,32.5 30,32.5 33,33.5" fill="none" stroke-width="1"/>
        <circle cx="6" cy="12" r="2"/>
        <circle cx="14" cy="9" r="2"/>
        <circle cx="22.5" cy="8" r="2"/>
        <circle cx="31" cy="9" r="2"/>
        <circle cx="39" cy="12" r="2"/>
        </g></svg>`,

    rook: (color) => `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
        <g fill="${color==='white'?'var(--piece-light)':'var(--piece-dark)'}" stroke="${color==='white'?'var(--piece-light-stroke)':'var(--piece-dark-stroke)'}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M 9,39 L 36,39 L 36,36 L 9,36 Z"/>
        <path d="M 12,36 L 12,32 L 33,32 L 33,36 Z"/>
        <path d="M 11,14 L 11,9 L 15,9 L 15,11 L 20,11 L 20,9 L 25,9 L 25,11 L 30,11 L 30,9 L 34,9 L 34,14"/>
        <path d="M 34,14 L 31,17 L 14,17 L 11,14"/>
        <path d="M 31,17 L 31,32 L 14,32 L 14,17"/>
        <path d="M 9,39 L 9,36 L 36,36 L 36,39 Z" fill="none" stroke-width="1"/>
        </g></svg>`,

    bishop: (color) => `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
        <g fill="${color==='white'?'var(--piece-light)':'var(--piece-dark)'}" stroke="${color==='white'?'var(--piece-light-stroke)':'var(--piece-dark-stroke)'}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M 9,36 C 12.39,35.03 19.11,36.43 22.5,34 C 25.89,36.43 32.61,35.03 36,36 C 36,36 37.65,36.54 39,38 C 38.32,38.97 37.35,38.99 36,38.5 C 32.61,37.53 25.89,38.96 22.5,37.5 C 19.11,38.96 12.39,37.53 9,38.5 C 7.65,38.99 6.68,38.97 6,38 C 7.35,36.54 9,36 9,36 Z"/>
        <path d="M 15,32 C 17.5,34.5 27.5,34.5 30,32 C 30.5,30.5 30,30 30,30 C 30,27.5 27.5,26 27.5,26 C 33,24.5 33.5,14.5 22.5,10.5 C 11.5,14.5 12,24.5 17.5,26 C 17.5,26 15,27.5 15,30 C 15,30 14.5,30.5 15,32 Z"/>
        <path d="M 25,8 A 2.5,2.5 0 1 1 20,8 A 2.5,2.5 0 1 1 25,8 Z"/>
        <path d="M 17.5,26 L 27.5,26" stroke-width="1" fill="none"/>
        <path d="M 15,30 L 30,30" stroke-width="1" fill="none"/>
        <path d="M 22.5,15.5 L 22.5,20.5 M 20,18 L 25,18" stroke-width="1.5" stroke="var(--piece-cross)"/>
        </g></svg>`,

    knight: (color) => `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
        <g fill="${color==='white'?'var(--piece-light)':'var(--piece-dark)'}" stroke="${color==='white'?'var(--piece-light-stroke)':'var(--piece-dark-stroke)'}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,30 25,32.5 23,18"/>
        <path d="M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.958,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 5.997,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.506 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.008 21,7 C 22,7 22,10 22,10"/>
        <path d="M 9.5,25.5 A 0.5,0.5 0 1 1 8.5,25.5 A 0.5,0.5 0 1 1 9.5,25.5 Z" fill="${color==='white'?'var(--piece-dark)':'var(--piece-light)'}" stroke="none"/>
        <path d="M 15,15.5 A 0.5,1.5 0 1 1 14,15.5 A 0.5,1.5 0 1 1 15,15.5 Z" fill="${color==='white'?'var(--piece-dark)':'var(--piece-light)'}" stroke="none" transform="rotate(30,14.5,15.5)"/>
        </g></svg>`,

    pawn: (color) => `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg">
        <g fill="${color==='white'?'var(--piece-light)':'var(--piece-dark)'}" stroke="${color==='white'?'var(--piece-light-stroke)':'var(--piece-dark-stroke)'}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M 22.5,9 C 20.29,9 18.5,10.79 18.5,13 C 18.5,15.21 20.29,17 22.5,17 C 24.71,17 26.5,15.21 26.5,13 C 26.5,10.79 24.71,9 22.5,9 Z"/>
        <path d="M 11.5,37 C 17,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,25 26,19 22.5,19 C 19,19 12.5,25 12.5,30 L 11.5,37 Z"/>
        <path d="M 11.5,30 C 17,27 27,27 32.5,30" fill="none" stroke-width="1"/>
        </g></svg>`
};

class ChessBoard {
    constructor(engine, onMoveCallback, onPromoCallback) {
        this.engine = engine;
        this.onMove = onMoveCallback;
        this.onPromo = onPromoCallback;
        this.selectedCell = null;
        this.legalMoves = [];
        this.flipped = false;
        this.lastMove = null;
        this.animating = false;
        this.boardEl = document.getElementById('chess-board');
        this.cells = [];
        this.buildBoard();
    }

    buildBoard() {
        this.boardEl.innerHTML = '';
        this.cells = [];
        for (let r = 0; r < 8; r++) {
            const row = [];
            for (let c = 0; c < 8; c++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.dataset.row = r; cell.dataset.col = c;
                cell.addEventListener('click', (e) => this.handleClick(parseInt(cell.dataset.row), parseInt(cell.dataset.col)));
                this.boardEl.appendChild(cell);
                row.push(cell);
            }
            this.cells.push(row);
        }
        this.updateCoordinates();
        this.render();
    }

    getDisplayRow(r) { return this.flipped ? 7 - r : r; }
    getDisplayCol(c) { return this.flipped ? 7 - c : c; }

    updateCoordinates() {
        const files = this.flipped ? 'hgfedcba' : 'abcdefgh';
        const ranks = this.flipped ? '12345678' : '87654321';
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
            const cell = this.cells[r][c];
            cell.removeAttribute('data-file'); cell.removeAttribute('data-rank');
            if (r === 7) cell.setAttribute('data-file', files[c]);
            if (c === 0) cell.setAttribute('data-rank', ranks[r]);
        }
    }

    render() {
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
            const dispR = this.getDisplayRow(r), dispC = this.getDisplayCol(c);
            const cell = this.cells[r][c];
            const actualR = this.flipped ? 7-r : r, actualC = this.flipped ? 7-c : c;
            const piece = this.engine.board[actualR][actualC];

            // Base color
            cell.className = 'cell ' + ((r + c) % 2 === 0 ? 'cell-light' : 'cell-dark');

            // Highlights
            const isSelected = this.selectedCell && this.selectedCell.row === actualR && this.selectedCell.col === actualC;
            const isLegal = this.legalMoves.some(m => m.row === actualR && m.col === actualC);
            const isLastFrom = this.lastMove && this.lastMove.from.row === actualR && this.lastMove.from.col === actualC;
            const isLastTo = this.lastMove && this.lastMove.to.row === actualR && this.lastMove.to.col === actualC;
            const isInCheck = this.engine.gameState === 'check' || this.engine.gameState === 'checkmate';

            if (isSelected) cell.classList.add('cell-selected');
            if (isLastFrom || isLastTo) cell.classList.add('cell-last-move');

            // Check highlight on king
            if (isInCheck && piece && piece.type === 'king' && piece.color === this.engine.currentTurn)
                cell.classList.add('cell-check');

            // Piece
            cell.innerHTML = '';
            if (piece) {
                const pieceEl = document.createElement('div');
                pieceEl.className = 'piece';
                pieceEl.innerHTML = PIECES_SVG[piece.type](piece.color);
                cell.appendChild(pieceEl);
            }

            // Legal move dot/capture ring
            if (isLegal) {
                const dot = document.createElement('div');
                const targetPiece = this.engine.board[actualR][actualC];
                dot.className = targetPiece ? 'move-capture' : 'move-dot';
                cell.appendChild(dot);
            }
        }
    }

    handleClick(displayRow, displayCol) {
        if (this.animating) return;
        const actualR = this.flipped ? 7-displayRow : displayRow;
        const actualC = this.flipped ? 7-displayCol : displayCol;
        const piece = this.engine.board[actualR][actualC];

        if (this.selectedCell) {
            const isLegal = this.legalMoves.find(m => m.row === actualR && m.col === actualC);
            if (isLegal) {
                const from = this.selectedCell;
                const isPromotion = this.engine.board[from.row][from.col]?.type === 'pawn' && (actualR === 0 || actualR === 7);
                if (isPromotion) {
                    this.selectedCell = null; this.legalMoves = [];
                    this.onPromo(from.row, from.col, actualR, actualC);
                    return;
                }
                this.executeMove(from.row, from.col, actualR, actualC);
                return;
            }
            // Reselect
            this.selectedCell = null; this.legalMoves = [];
        }

        if (piece && piece.color === this.engine.currentTurn) {
            this.selectedCell = { row: actualR, col: actualC };
            this.legalMoves = this.engine.getLegalMoves(actualR, actualC);
        }
        this.render();
    }

    executeMove(fromRow, fromCol, toRow, toCol, promo = 'queen') {
        const result = this.engine.makeMove(fromRow, fromCol, toRow, toCol, promo);
        if (result) {
            this.lastMove = result;
            this.selectedCell = null; this.legalMoves = [];
            this.render();
            this.onMove(result);
        }
    }

    flip() {
        this.flipped = !this.flipped;
        this.updateCoordinates();
        this.render();
    }

    highlightLastMove(move) { this.lastMove = move; this.render(); }
    clearHighlights() { this.selectedCell = null; this.legalMoves = []; this.lastMove = null; this.render(); }
}
