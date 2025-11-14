import React from "react";

export default function Card({ card, handleChoice, flipped }) {
  return (
    <div className="card" onClick={() => handleChoice(card)}>
      <div className={flipped ? "flipped" : ""}>
        <div className="front">{card.emoji}</div>
        <div className="back">❓</div>
      </div>
    </div>
  );
}
