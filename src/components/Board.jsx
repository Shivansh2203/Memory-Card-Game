import React, { useState } from "react";
import Card from "./Card";

export default function Board({ cards, setCards, turns, setTurns }) {
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);

  function handleChoice(card) {
    if (!choiceOne) setChoiceOne(card);
    else setChoiceTwo(card);
  }

  React.useEffect(() => {
    if (choiceOne && choiceTwo) {
      if (choiceOne.emoji === choiceTwo.emoji) {
        setCards(prev =>
          prev.map(c =>
            c.emoji === choiceOne.emoji ? { ...c, matched: true } : c
          )
        );
      }
      setTimeout(() => {
        setCards(prev =>
          prev.map(c =>
            c.id === choiceOne.id || c.id === choiceTwo.id
              ? { ...c, flipped: false }
              : c
          )
        );
        setChoiceOne(null);
        setChoiceTwo(null);
        setTurns(prev => prev + 1);
      }, 800);
    }
  }, [choiceOne, choiceTwo, setCards, setTurns]);

  return (
    <div className="board">
      {cards.map(card => (
        <Card
          key={card.id}
          card={card}
          handleChoice={handleChoice}
          flipped={card.matched || card === choiceOne || card === choiceTwo}
        />
      ))}
      <p>Turns: {turns}</p>
    </div>
  );
}
