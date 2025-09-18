import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });

  const handlePress = (index) => {
    if (board[index] || calculateWinner(board)) return; // Ignore if filled or game over
    const newBoard = board.slice();
    newBoard[index] = isXNext ? "X" : "O";
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  const resetScores = () => {
    setScores({ X: 0, O: 0, draws: 0 });
    resetGame();
  };

  const winner = calculateWinner(board);

  // Update scores when there is a winner or a draw
  React.useEffect(() => {
    if (winner) {
      setScores((s) => ({ ...s, [winner]: s[winner] + 1 }));
    } else if (!winner && board.every((cell) => cell)) {
      // draw
      setScores((s) => ({ ...s, draws: s.draws + 1 }));
    }
    // We only want to run this effect when winner changes or board is full,
    // so include board and winner as dependencies.
  }, [winner, board]);

  const renderSquare = (index) => (
    <button
      key={index}
      className="square"
      onClick={() => handlePress(index)}
    >
      {board[index]}
    </button>
  );

  return (
    <div className="container">
      <h1>Tic Tac Toe</h1>
      <div className="scoreboard">
        <div className="score">X: {scores.X}</div>
        <div className="score">O: {scores.O}</div>
        <div className="score">Draws: {scores.draws}</div>
      </div>
      <div className="turn">{!winner ? `Turn: ${isXNext ? "X" : "O"}` : "Game Over"}</div>
      <div className="board">
        {Array(3)
          .fill(null)
          .map((_, rowIndex) => (
            <div className="row" key={rowIndex}>
              {Array(3)
                .fill(null)
                .map((_, colIndex) => renderSquare(rowIndex * 3 + colIndex))}
            </div>
          ))}
      </div>
      {winner && <h2 className="winner">Winner: {winner}</h2>}
      {!winner && board.every((cell) => cell) && (
        <h2 className="winner">It's a Draw!</h2>
      )}
      <div className="controls">
        <button className="resetButton" onClick={resetGame}>
          Reset Game
        </button>
        <button className="resetButton" onClick={resetScores} style={{ marginLeft: 8 }}>
          Reset Scores
        </button>
      </div>
    </div>
  );
}

// Helper function to check for winner
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
