import React from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import "./Game.css";

const initialBoard = [
  ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
  ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
  ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"],
];

const defaultMoves = [
  "1. e4 e5",
  "2. Nf3 Nc6",
  "3. Bb5 a6",
  "4. Ba4 Nf6",
  "5. O-O Be7",
];

function Game() {
  const { matchId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const gameType = state?.gameType ?? "Classical";
  const timeControl = state?.timeControl ?? "Unlimited";

  return (
    <div className="chess-game-page">
      <header className="game-topbar">
        <div>
          <h2>Chess Match #{matchId || "--"}</h2>
          <p>{gameType} · {timeControl}</p>
        </div>
        <button className="back-button" onClick={() => navigate(-1)}>
          Back to Lobby
        </button>
      </header>

      <div className="game-layout">
        <main className="board-panel">
          <div className="board-status">
            <div className="status-pill">White to move</div>
            <div className="status-pill">Live game preview</div>
          </div>

          <div className="chess-board">
            {initialBoard.map((row, rowIndex) =>
              row.map((piece, colIndex) => {
                const isLight = (rowIndex + colIndex) % 2 === 0;
                return (
                  <div
                    key={`${rowIndex}-${colIndex}`}
                    className={`board-square ${isLight ? "light" : "dark"}`}
                  >
                    <span className="piece">{piece}</span>
                  </div>
                );
              })
            )}
          </div>

          <div className="board-labels">
            {['a','b','c','d','e','f','g','h'].map((file) => (
              <span key={file}>{file}</span>
            ))}
          </div>
        </main>

        <aside className="sidebar-panel">
          <div className="player-card white-player">
            <div>
              <span className="player-tag">White</span>
              <h3>Player 1</h3>
            </div>
            <div className="player-clock">10:00</div>
          </div>

          <div className="player-card black-player">
            <div>
              <span className="player-tag">Black</span>
              <h3>Player 2</h3>
            </div>
            <div className="player-clock">10:00</div>
          </div>

          <div className="move-history">
            <h3>Move History</h3>
            <ol>
              {defaultMoves.map((move) => (
                <li key={move}>{move}</li>
              ))}
            </ol>
          </div>

          <div className="game-actions">
            <button onClick={() => navigate(-1)}>Return to Lobby</button>
            <button onClick={() => alert('Feature coming soon!')}>Resign</button>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Game;
