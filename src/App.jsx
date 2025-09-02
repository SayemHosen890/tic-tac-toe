import React, { useState } from "react";
import "./App.css";

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const calculateWinner = (board) => {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
};

const App = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const winner = calculateWinner(board);
  const isDraw = !winner && board.every(Boolean);

  const handleClick = (i) => {
    if (board[i] || winner) return;
    const next = board.slice();
    next[i] = xIsNext ? "X" : "O";
    setBoard(next);
    setXIsNext(!xIsNext);
  };

  const reset = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  };

  const status = winner
    ? `Winner: ${winner}`
    : isDraw
    ? "Draw"
    : `Next: ${xIsNext ? "X" : "O"}`;

  return (
    <div className="app">
      <div className="card container">
        <h1 className="title">Tic‑Tac‑Toe</h1>
        <div className={`status ${winner ? "status-winner" : ""}`}>{status}</div>
        <div className="game">
          {board.map((value, idx) => (
            <button
              key={idx}
              className="cell"
              onClick={() => handleClick(idx)}
              disabled={!!value || !!winner}
              aria-label={`cell-${idx}`}
            >
              <span className={`mark ${value === "X" ? "mark-x" : "mark-o"}`}>{value}</span>
            </button>
          ))}
        </div>
        <div>
          <button className="reset-btn" onClick={reset}>Reset</button>
        </div>
      </div>
    </div>
  );
};

export default App;

