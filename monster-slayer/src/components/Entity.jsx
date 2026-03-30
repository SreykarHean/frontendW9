import React from "react";

/**
 * Entity component - displays a health bar for either the player or the monster.
 * @param {number} entityHealth 
 * @param {string} entityName 
 */
function Entity({ entityHealth, entityName }) {
  return (
    <section className="container">
      <h2>{entityName} Health</h2>
      <div className="healthbar">
        {/* Width is driven by the health percentage */}
        <div
          className="healthbar__value"
          style={{ width: entityHealth + "%" }}
        ></div>
      </div>
    </section>
  );
}

export default Entity;
