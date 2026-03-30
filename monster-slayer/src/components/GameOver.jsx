import React from "react";

/**
 * GameOver component - shown when the game ends.
 * @param {string} title - message to display (e.g. "Player has won!")
 * @param {function} restartGame - callback to reset the game state
 */
function GameOver({ title, restartGame }) {
  return (
    <section className="container">
      <h2>Game Over!</h2>
      <h3>{title}</h3>
      <button onClick={restartGame}>NEW GAME</button>
    </section>
  );
}

export default GameOver;
