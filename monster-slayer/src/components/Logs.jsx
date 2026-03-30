import React from "react";

/**
 * Logs component - displays the battle log list.
 * @param {Array} logMessages - array of log objects: { isPlayer, isDamage, text }
 *   - isPlayer: true = player action, false = monster action
 *   - isDamage: true = damage (red number), false = heal (green number)
 *   - text: the message string (e.g. " takes 7 damages")
 */
function Logs({ logMessages }) {
  return (
    <section id="log" className="container">
      <h2>Battle Log</h2>
      <ul>
        {/* Most recent log on top — we reverse the array */}
        {[...logMessages].reverse().map((log, index) => (
          <li key={index}>
            {/* Player name in purple, monster name in orange */}
            <span className={log.isPlayer ? "log--player" : "log--monster"}>
              {log.isPlayer ? "Player" : "Monster"}
            </span>
            {/* Damage value in red, heal value in green */}
            <span className={log.isDamage ? "log--damage" : "log--heal"}>
              {log.text}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Logs;
