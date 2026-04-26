const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const resetButton = document.getElementById('reset');

let game = new Chess();
let selectedSquare = null;

const unicodePieces = {
    'p': '♟', 'n': '♞', 'b': '♝', 'r': '♜', 'q': '♛', 'k': '♚',
    'P': '♙', 'N': '♘', 'B': '♗', 'R': '♖', 'Q': '♕', 'K': '♔'
};

function createBoard() {
    boardElement.innerHTML = '';
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const squareId = String.fromCharCode(97 + col) + (8 - row);
            const squareElement = document.createElement('div');
            squareElement.classList.add('square');
            squareElement.classList.add((row + col) % 2 === 0 ? 'light' : 'dark');
            squareElement.dataset.square = squareId;
            squareElement.addEventListener('click', () => handleSquareClick(squareId));
            boardElement.appendChild(squareElement);
        }
    }
    updateBoard();
}

function updateBoard() {
    const squares = boardElement.querySelectorAll('.square');
    squares.forEach(square => {
        square.innerHTML = '';
        square.classList.remove('selected', 'possible-move');
        const piece = game.get(square.dataset.square);
        if (piece) {
            const pieceStr = piece.color === 'w' ? piece.type.toUpperCase() : piece.type;
            const pieceElement = document.createElement('span');
            pieceElement.textContent = unicodePieces[pieceStr];
            // Ensure proper contrast and colorful aesthetics
            pieceElement.style.color = piece.color === 'w' ? '#ffffff' : '#2d3436';
            pieceElement.style.textShadow = piece.color === 'w' 
                ? '0 2px 4px rgba(0,0,0,0.5), 0 -1px 1px rgba(0,0,0,0.5)' 
                : '0 2px 4px rgba(255,255,255,0.7), 0 -1px 1px rgba(255,255,255,0.7)';
            square.appendChild(pieceElement);
        }
    });
    updateStatus();
}

function handleSquareClick(squareId) {
    if (game.game_over()) return;

    if (selectedSquare) {
        const moves = game.moves({ square: selectedSquare, verbose: true });
        const move = moves.find(m => m.to === squareId);

        if (move) {
            // Check for promotion
            if (move.flags.includes('p')) {
                let promotion = prompt("Promote to: q (Queen), r (Rook), b (Bishop), n (Knight)", "q");
                if (!promotion) promotion = "q";
                if (['q', 'r', 'b', 'n'].includes(promotion.toLowerCase())) {
                    game.move({ from: selectedSquare, to: squareId, promotion: promotion.toLowerCase() });
                } else {
                    game.move({ from: selectedSquare, to: squareId, promotion: 'q' });
                }
            } else {
                game.move({ from: selectedSquare, to: squareId });
            }
            selectedSquare = null;
            updateBoard();
        } else {
            // If clicked on own piece, select it
            const piece = game.get(squareId);
            if (piece && piece.color === game.turn()) {
                selectedSquare = squareId;
                highlightMoves(squareId);
            } else {
                selectedSquare = null;
                updateBoard();
            }
        }
    } else {
        const piece = game.get(squareId);
        if (piece && piece.color === game.turn()) {
            selectedSquare = squareId;
            highlightMoves(squareId);
        }
    }
}

function highlightMoves(squareId) {
    updateBoard(); // Clear previous highlights
    
    // Highlight selected square
    const sqElement = boardElement.querySelector(`[data-square="${squareId}"]`);
    if (sqElement) sqElement.classList.add('selected');

    // Highlight possible moves
    const moves = game.moves({ square: squareId, verbose: true });
    moves.forEach(move => {
        const moveElement = boardElement.querySelector(`[data-square="${move.to}"]`);
        if (moveElement) moveElement.classList.add('possible-move');
    });
}

function updateStatus() {
    let status = '';
    let moveColor = game.turn() === 'w' ? 'White' : 'Black';

    if (game.in_checkmate()) {
        status = `Game over, ${moveColor} is in checkmate!`;
    } else if (game.in_draw()) {
        status = 'Game over, drawn position!';
    } else {
        status = `${moveColor} to move`;
        if (game.in_check()) {
            status += ` (${moveColor} is in check!)`;
        }
    }
    statusElement.textContent = status;
}

resetButton.addEventListener('click', () => {
    game.reset();
    selectedSquare = null;
    updateBoard();
});

createBoard();