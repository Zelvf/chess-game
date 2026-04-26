
class ChessAI {
    constructor(engine) { this.engine = engine; this.nodes = 0; }

    static PIECE_VAL = { pawn:100, knight:320, bishop:330, rook:500, queen:900, king:20000 };

    static PST = {
        pawn: [[0,0,0,0,0,0,0,0],[50,50,50,50,50,50,50,50],[10,10,20,30,30,20,10,10],[5,5,10,25,25,10,5,5],[0,0,0,20,20,0,0,0],[5,-5,-10,0,0,-10,-5,5],[5,10,10,-20,-20,10,10,5],[0,0,0,0,0,0,0,0]],
        knight: [[-50,-40,-30,-30,-30,-30,-40,-50],[-40,-20,0,0,0,0,-20,-40],[-30,0,10,15,15,10,0,-30],[-30,5,15,20,20,15,5,-30],[-30,0,15,20,20,15,0,-30],[-30,5,10,15,15,10,5,-30],[-40,-20,0,5,5,0,-20,-40],[-50,-40,-30,-30,-30,-30,-40,-50]],
        bishop: [[-20,-10,-10,-10,-10,-10,-10,-20],[-10,0,0,0,0,0,0,-10],[-10,0,5,10,10,5,0,-10],[-10,5,5,10,10,5,5,-10],[-10,0,10,10,10,10,0,-10],[-10,10,10,10,10,10,10,-10],[-10,5,0,0,0,0,5,-10],[-20,-10,-10,-10,-10,-10,-10,-20]],
        rook: [[0,0,0,0,0,0,0,0],[5,10,10,10,10,10,10,5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[0,0,0,5,5,0,0,0]],
        queen: [[-20,-10,-10,-5,-5,-10,-10,-20],[-10,0,0,0,0,0,0,-10],[-10,0,5,5,5,5,0,-10],[-5,0,5,5,5,5,0,-5],[0,0,5,5,5,5,0,-5],[-10,5,5,5,5,5,0,-10],[-10,0,5,0,0,0,0,-10],[-20,-10,-10,-5,-5,-10,-10,-20]],
        king: [[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-20,-30,-30,-40,-40,-30,-30,-20],[-10,-20,-20,-20,-20,-20,-20,-10],[20,20,0,0,0,0,20,20],[20,30,10,0,0,10,30,20]]
    };

    pstValue(piece, row, col) {
        const table = ChessAI.PST[piece.type];
        if (!table) return 0;
        return piece.color === 'white' ? table[row][col] : table[7-row][col];
    }

    evaluate() {
        let score = 0;
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
            const p = this.engine.board[r][c];
            if (!p) continue;
            const val = ChessAI.PIECE_VAL[p.type] + this.pstValue(p, r, c);
            score += p.color === 'white' ? val : -val;
        }
        return score;
    }

    minimax(depth, alpha, beta, maximizing) {
        this.nodes++;
        const gs = this.engine.gameState;
        if (gs === 'checkmate') return maximizing ? -50000 : 50000;
        if (gs === 'stalemate' || gs === 'draw50') return 0;
        if (depth === 0) return this.evaluate();

        const color = this.engine.currentTurn;
        const allMoves = this.engine.getAllMovesForColor(color);
        if (allMoves.length === 0) return 0;

        // Move ordering: captures first
        allMoves.sort((a, b) => {
            const ac = this.engine.board[a.to.row][a.to.col] ? 1 : 0;
            const bc = this.engine.board[b.to.row][b.to.col] ? 1 : 0;
            return bc - ac;
        });

        if (maximizing) {
            let best = -Infinity;
            for (const mv of allMoves) {
                const snap = this.snapshot();
                const result = this.engine.makeMove(mv.from.row, mv.from.col, mv.to.row, mv.to.col);
                if (!result) { this.restore(snap); continue; }
                const score = this.minimax(depth-1, alpha, beta, false);
                this.restore(snap);
                best = Math.max(best, score);
                alpha = Math.max(alpha, best);
                if (beta <= alpha) break;
            }
            return best;
        } else {
            let best = Infinity;
            for (const mv of allMoves) {
                const snap = this.snapshot();
                const result = this.engine.makeMove(mv.from.row, mv.from.col, mv.to.row, mv.to.col);
                if (!result) { this.restore(snap); continue; }
                const score = this.minimax(depth-1, alpha, beta, true);
                this.restore(snap);
                best = Math.min(best, score);
                beta = Math.min(beta, best);
                if (beta <= alpha) break;
            }
            return best;
        }
    }

    snapshot() {
        return {
            board: this.engine.board.map(r => r.map(c => c ? {...c} : null)),
            turn: this.engine.currentTurn,
            ep: this.engine.enPassantTarget ? {...this.engine.enPassantTarget} : null,
            cr: JSON.parse(JSON.stringify(this.engine.castlingRights)),
            history: [...this.engine.moveHistory],
            captured: { white: [...this.engine.capturedPieces.white], black: [...this.engine.capturedPieces.black] },
            halfClock: this.engine.halfMoveClock,
            fullNum: this.engine.fullMoveNumber,
            gameState: this.engine.gameState,
            winner: this.engine.winner
        };
    }

    restore(snap) {
        this.engine.board = snap.board;
        this.engine.currentTurn = snap.turn;
        this.engine.enPassantTarget = snap.ep;
        this.engine.castlingRights = snap.cr;
        this.engine.moveHistory = snap.history;
        this.engine.capturedPieces = snap.captured;
        this.engine.halfMoveClock = snap.halfClock;
        this.engine.fullMoveNumber = snap.fullNum;
        this.engine.gameState = snap.gameState;
        this.engine.winner = snap.winner;
    }

    getBestMove(color, difficulty) {
        const depths = { beginner: 1, intermediate: 2, advanced: 3, master: 4 };
        const depth = depths[difficulty] || 2;
        this.nodes = 0;

        if (difficulty === 'beginner') {
            // Random move with slight preference for captures
            const all = this.engine.getAllMovesForColor(color);
            if (all.length === 0) return null;
            const captures = all.filter(m => this.engine.board[m.to.row][m.to.col]);
            const pool = captures.length > 0 && Math.random() > 0.4 ? captures : all;
            return pool[Math.floor(Math.random() * pool.length)];
        }

        const allMoves = this.engine.getAllMovesForColor(color);
        if (allMoves.length === 0) return null;

        // Move ordering
        allMoves.sort((a, b) => {
            const ac = this.engine.board[a.to.row][a.to.col] ? 1 : 0;
            const bc = this.engine.board[b.to.row][b.to.col] ? 1 : 0;
            return bc - ac;
        });

        const isMax = color === 'white';
        let bestMove = null; let bestScore = isMax ? -Infinity : Infinity;

        for (const mv of allMoves) {
            const snap = this.snapshot();
            const result = this.engine.makeMove(mv.from.row, mv.from.col, mv.to.row, mv.to.col);
            if (!result) { this.restore(snap); continue; }
            const score = this.minimax(depth-1, -Infinity, Infinity, !isMax);
            this.restore(snap);
            if (isMax ? score > bestScore : score < bestScore) { bestScore = score; bestMove = mv; }
        }

        return bestMove;
    }
}
