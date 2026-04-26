
class ChessEngine {
    constructor() {
        this.board = [];
        this.currentTurn = 'white';
        this.enPassantTarget = null;
        this.castlingRights = { white: { kingside: true, queenside: true }, black: { kingside: true, queenside: true } };
        this.moveHistory = [];
        this.capturedPieces = { white: [], black: [] };
        this.halfMoveClock = 0;
        this.fullMoveNumber = 1;
        this.gameState = 'playing';
        this.winner = null;
        this.initBoard();
    }

    initBoard() {
        this.board = Array(8).fill(null).map(() => Array(8).fill(null));
        const backRank = ['rook','knight','bishop','queen','king','bishop','knight','rook'];
        for (let c = 0; c < 8; c++) {
            this.board[0][c] = { type: backRank[c], color: 'black', hasMoved: false };
            this.board[1][c] = { type: 'pawn', color: 'black', hasMoved: false };
            this.board[7][c] = { type: backRank[c], color: 'white', hasMoved: false };
            this.board[6][c] = { type: 'pawn', color: 'white', hasMoved: false };
        }
    }

    inBounds(r, c) { return r >= 0 && r < 8 && c >= 0 && c < 8; }

    copyBoard() { return this.board.map(row => row.map(cell => cell ? { ...cell } : null)); }

    getPawnMoves(board, row, col, color, epTarget) {
        const moves = []; const dir = color === 'white' ? -1 : 1; const startRow = color === 'white' ? 6 : 1;
        if (this.inBounds(row+dir, col) && !board[row+dir][col]) {
            moves.push({ row: row+dir, col, special: null });
            if (row === startRow && !board[row+2*dir][col]) moves.push({ row: row+2*dir, col, special: 'doublePush' });
        }
        for (const dc of [-1, 1]) {
            const nr = row+dir, nc = col+dc;
            if (!this.inBounds(nr, nc)) continue;
            if (board[nr][nc] && board[nr][nc].color !== color) moves.push({ row: nr, col: nc, special: 'capture' });
            if (epTarget && epTarget.row === nr && epTarget.col === nc) moves.push({ row: nr, col: nc, special: 'enPassant' });
        }
        return moves;
    }

    getSliding(board, row, col, color, dirs) {
        const moves = [];
        for (const [dr, dc] of dirs) {
            let r = row+dr, c = col+dc;
            while (this.inBounds(r, c)) {
                if (board[r][c]) { if (board[r][c].color !== color) moves.push({ row: r, col: c, special: null }); break; }
                moves.push({ row: r, col: c, special: null }); r += dr; c += dc;
            }
        }
        return moves;
    }

    getKnightMoves(board, row, col, color) {
        return [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]
            .filter(([dr,dc]) => this.inBounds(row+dr, col+dc) && (!board[row+dr][col+dc] || board[row+dr][col+dc].color !== color))
            .map(([dr,dc]) => ({ row: row+dr, col: col+dc, special: null }));
    }

    getKingBasicMoves(board, row, col, color) {
        return [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]
            .filter(([dr,dc]) => this.inBounds(row+dr, col+dc) && (!board[row+dr][col+dc] || board[row+dr][col+dc].color !== color))
            .map(([dr,dc]) => ({ row: row+dr, col: col+dc, special: null }));
    }

    getPseudoMoves(board, row, col, epTarget) {
        const p = board[row][col]; if (!p) return [];
        switch (p.type) {
            case 'pawn': return this.getPawnMoves(board, row, col, p.color, epTarget);
            case 'rook': return this.getSliding(board, row, col, p.color, [[0,1],[0,-1],[1,0],[-1,0]]);
            case 'knight': return this.getKnightMoves(board, row, col, p.color);
            case 'bishop': return this.getSliding(board, row, col, p.color, [[1,1],[1,-1],[-1,1],[-1,-1]]);
            case 'queen': return this.getSliding(board, row, col, p.color, [[0,1],[0,-1],[1,0],[-1,0],[1,1],[1,-1],[-1,1],[-1,-1]]);
            case 'king': return this.getKingBasicMoves(board, row, col, p.color);
            default: return [];
        }
    }

    isAttacked(board, row, col, byColor) {
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
            const p = board[r][c];
            if (p && p.color === byColor) {
                const moves = this.getPseudoMoves(board, r, c, null);
                if (moves.some(m => m.row === row && m.col === col)) return true;
            }
        }
        return false;
    }

    findKing(board, color) {
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++)
            if (board[r][c] && board[r][c].type === 'king' && board[r][c].color === color) return [r, c];
        return [-1, -1];
    }

    isInCheck(board, color) {
        const [kr, kc] = this.findKing(board, color);
        return kr !== -1 && this.isAttacked(board, kr, kc, color === 'white' ? 'black' : 'white');
    }

    applyTempMove(board, from, to, special, promoType) {
        const p = board[from.row][from.col];
        if (special === 'enPassant') {
            board[from.row][to.col] = null;
        }
        if (special === 'castleK') { board[from.row][5] = board[from.row][7]; board[from.row][7] = null; }
        if (special === 'castleQ') { board[from.row][3] = board[from.row][0]; board[from.row][0] = null; }
        board[to.row][to.col] = promoType ? { type: promoType, color: p.color, hasMoved: true } : { ...p, hasMoved: true };
        board[from.row][from.col] = null;
    }

    getLegalMoves(row, col) {
        const p = this.board[row][col]; if (!p || p.color !== this.currentTurn) return [];
        const pseudos = this.getPseudoMoves(this.board, row, col, this.enPassantTarget);
        const legal = [];
        for (const m of pseudos) {
            const b = this.copyBoard();
            this.applyTempMove(b, { row, col }, m, m.special, null);
            if (!this.isInCheck(b, p.color)) legal.push(m);
        }
        // Castling
        const cr = this.castlingRights[p.color];
        if (p.type === 'king' && !this.isInCheck(this.board, p.color)) {
            const kingRow = p.color === 'white' ? 7 : 0;
            if (row === kingRow && col === 4) {
                if (cr.kingside && !this.board[kingRow][5] && !this.board[kingRow][6]) {
                    const b = this.copyBoard(); this.applyTempMove(b, { row: kingRow, col: 4 }, { row: kingRow, col: 5 }, null, null);
                    if (!this.isInCheck(b, p.color)) {
                        const b2 = this.copyBoard(); this.applyTempMove(b2, { row: kingRow, col: 4 }, { row: kingRow, col: 6 }, null, null);
                        if (!this.isInCheck(b2, p.color)) legal.push({ row: kingRow, col: 6, special: 'castleK' });
                    }
                }
                if (cr.queenside && !this.board[kingRow][3] && !this.board[kingRow][2] && !this.board[kingRow][1]) {
                    const b = this.copyBoard(); this.applyTempMove(b, { row: kingRow, col: 4 }, { row: kingRow, col: 3 }, null, null);
                    if (!this.isInCheck(b, p.color)) {
                        const b2 = this.copyBoard(); this.applyTempMove(b2, { row: kingRow, col: 4 }, { row: kingRow, col: 2 }, null, null);
                        if (!this.isInCheck(b2, p.color)) legal.push({ row: kingRow, col: 2, special: 'castleQ' });
                    }
                }
            }
        }
        return legal;
    }

    hasAnyLegalMoves(color) {
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
            const p = this.board[r][c];
            if (p && p.color === color) {
                const saved = this.currentTurn; this.currentTurn = color;
                const moves = this.getLegalMoves(r, c);
                this.currentTurn = saved;
                if (moves.length > 0) return true;
            }
        }
        return false;
    }

    makeMove(fromRow, fromCol, toRow, toCol, promoType = 'queen') {
        const piece = this.board[fromRow][fromCol];
        if (!piece || piece.color !== this.currentTurn) return null;
        const legal = this.getLegalMoves(fromRow, fromCol);
        const move = legal.find(m => m.row === toRow && m.col === toCol);
        if (!move) return null;

        const captured = this.board[toRow][toCol] ? { ...this.board[toRow][toCol] } : null;
        const isPromotion = piece.type === 'pawn' && (toRow === 0 || toRow === 7);
        const promoPiece = isPromotion ? promoType : null;

        // En passant capture tracking
        let epCapture = null;
        if (move.special === 'enPassant') {
            epCapture = { ...this.board[fromRow][toCol] };
            this.capturedPieces[piece.color].push(epCapture);
        }

        this.applyTempMove(this.board, { row: fromRow, col: fromCol }, { row: toRow, col: toCol }, move.special, promoPiece);

        if (captured) this.capturedPieces[piece.color].push(captured);

        // Update en passant
        this.enPassantTarget = move.special === 'doublePush' ? { row: piece.color === 'white' ? toRow+1 : toRow-1, col: toCol } : null;

        // Update castling rights
        if (piece.type === 'king') this.castlingRights[piece.color] = { kingside: false, queenside: false };
        if (piece.type === 'rook') {
            const hr = piece.color === 'white' ? 7 : 0;
            if (fromRow === hr && fromCol === 0) this.castlingRights[piece.color].queenside = false;
            if (fromRow === hr && fromCol === 7) this.castlingRights[piece.color].kingside = false;
        }

        if (piece.type === 'pawn' || captured || epCapture) this.halfMoveClock = 0; else this.halfMoveClock++;
        const prevColor = this.currentTurn;
        if (piece.color === 'black') this.fullMoveNumber++;
        this.currentTurn = piece.color === 'white' ? 'black' : 'white';

        // Build notation
        const files = 'abcdefgh', ranks = '87654321';
        const sym = { king:'K', queen:'Q', rook:'R', bishop:'B', knight:'N', pawn:'' };
        let note = '';
        if (move.special === 'castleK') note = 'O-O';
        else if (move.special === 'castleQ') note = 'O-O-O';
        else {
            note = sym[piece.type];
            if (piece.type === 'pawn' && (captured || epCapture)) note += files[fromCol];
            if (captured || epCapture) note += 'x';
            note += files[toCol] + ranks[toRow];
            if (promoPiece) note += '=' + sym[promoPiece].toUpperCase();
        }

        const record = { from: { row: fromRow, col: fromCol }, to: { row: toRow, col: toCol }, piece: { ...piece }, captured, special: move.special, promoPiece, notation: note, color: prevColor };
        this.moveHistory.push(record);

        // Update game state
        const nextColor = this.currentTurn;
        const inCheck = this.isInCheck(this.board, nextColor);
        const hasMoves = this.hasAnyLegalMoves(nextColor);
        if (!hasMoves) this.gameState = inCheck ? 'checkmate' : 'stalemate', this.winner = inCheck ? prevColor : null;
        else if (this.halfMoveClock >= 100) this.gameState = 'draw50';
        else this.gameState = inCheck ? 'check' : 'playing';

        if (inCheck && hasMoves) record.notation += '+';
        if (!hasMoves && inCheck) record.notation = record.notation.slice(0, -1) + '#';

        return record;
    }

    getBoardMaterialValue(color) {
        const vals = { pawn:1, knight:3, bishop:3, rook:5, queen:9, king:0 };
        let total = 0;
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
            const p = this.board[r][c];
            if (p && p.color === color) total += vals[p.type] || 0;
        }
        return total;
    }

    reset() {
        this.currentTurn = 'white'; this.enPassantTarget = null;
        this.castlingRights = { white: { kingside: true, queenside: true }, black: { kingside: true, queenside: true } };
        this.moveHistory = []; this.capturedPieces = { white: [], black: [] };
        this.halfMoveClock = 0; this.fullMoveNumber = 1;
        this.gameState = 'playing'; this.winner = null;
        this.initBoard();
    }

    getAllMovesForColor(color) {
        const all = [];
        const saved = this.currentTurn; this.currentTurn = color;
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
            const p = this.board[r][c];
            if (p && p.color === color) {
                const moves = this.getLegalMoves(r, c);
                for (const m of moves) all.push({ from: { row: r, col: c }, to: m });
            }
        }
        this.currentTurn = saved;
        return all;
    }
}
