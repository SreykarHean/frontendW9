import React, { useState } from "react";
import Entity from "./Entity.jsx";
import GameOver from "./GameOver.jsx";
import Logs from "./Logs.jsx";

function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}


function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}


function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}


function Game() {
 
  const [monsterHealth, setMonsterHealth] = useState(100);
  const [playerHealth, setPlayerHealth] = useState(100);
  const [turnCounter, setTurnCounter] = useState(0);
  const [logMessages, setLogMessages] = useState([]);

  const isGameOver = monsterHealth <= 0 || playerHealth <= 0;

  let gameOverTitle = "";
  if (monsterHealth <= 0 && playerHealth <= 0) {
    gameOverTitle = "It's a draw!";
  } else if (monsterHealth <= 0) {
    gameOverTitle = "Player has won!";
  } else if (playerHealth <= 0) {
    gameOverTitle = "Monster has won!";
  }

  
  const isSpecialAvailable = turnCounter > 0 && turnCounter % 3 === 0;

  
  function addLogs(newEntries) {
    setLogMessages((prev) => [...prev, ...newEntries]);
  }

  function handleAttack() {
    const playerDamage = getRandomValue(5, 12);
    const monsterDamage = getRandomValue(8, 15);

    setMonsterHealth((prev) => Math.max(prev - playerDamage, 0));
    setPlayerHealth((prev) => Math.max(prev - monsterDamage, 0));
    setTurnCounter((prev) => prev + 1);

    addLogs([
      createLogAttack(true, playerDamage),   
      createLogAttack(false, monsterDamage), 
    ]);
  }

 
  function handleSpecialAttack() {
    if (!isSpecialAvailable) return;

    const playerDamage = getRandomValue(8, 25);
    const monsterDamage = getRandomValue(8, 15);

    setMonsterHealth((prev) => Math.max(prev - playerDamage, 0));
    setPlayerHealth((prev) => Math.max(prev - monsterDamage, 0));
    setTurnCounter((prev) => prev + 1);

    addLogs([
      createLogAttack(true, playerDamage),
      createLogAttack(false, monsterDamage),
    ]);
  }

  
  function handleHeal() {
    const healAmount = getRandomValue(8, 15);
    const monsterDamage = getRandomValue(8, 15);

  
    setPlayerHealth((prev) => Math.min(Math.max(prev + healAmount - monsterDamage, 0), 100));
    setTurnCounter((prev) => prev + 1);

    addLogs([
      createLogHeal(healAmount),
      createLogAttack(false, monsterDamage),
    ]);
  }

 
  function handleKillYourself() {
    setPlayerHealth(0);
    addLogs([{ isPlayer: true, isDamage: true, text: " gave up!" }]);
  }

  function handleRestartGame() {
    setMonsterHealth(100);
    setPlayerHealth(100);
    setTurnCounter(0);
    setLogMessages([]);
  }

  
  return (
    <>
      {/* Health bars */}
      <Entity entityHealth={monsterHealth} entityName="Monster" />
      <Entity entityHealth={playerHealth} entityName="Your" />

      {/* Game Over panel — only shown when the game ends */}
      {isGameOver && (
        <GameOver title={gameOverTitle} restartGame={handleRestartGame} />
      )}

      {/* Action buttons — hidden once the game is over */}
      {!isGameOver && (
        <section id="controls">
          <button onClick={handleAttack}>ATTACK</button>

          {/* Special attack button is disabled until every 3rd turn */}
          <button onClick={handleSpecialAttack} disabled={!isSpecialAvailable}>
            SPECIAL !
          </button>

          <button onClick={handleHeal}>HEAL</button>
          <button onClick={handleKillYourself}>KILL YOURSELF</button>
        </section>
      )}

      {/* Battle log — only rendered when there are entries */}
      {logMessages.length > 0 && <Logs logMessages={logMessages} />}
    </>
  );
}

export default Game;
