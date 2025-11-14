import React, { useState, useEffect } from "react";
import Board from "./components/Board";
import "./App.css";

const cardImages = ["🍎", "🍐", "🍇", "🍒", "🍓", "🍋"];

export default function App() {
  const [cards, setCards] = useState([]);
  const [turns, setTurns] = useState(0);

  useEffect(() => {
    const shuffled = [...cardImages, ...cardImages]
      .sort(() => Math.random() - 0.5)
      .map((emoji, id) => ({ id, emoji, flipped: false, matched: false }));
    setCards(shuffled);
  }, []);

  return (
<div
  className="App" >
      <h1>Memory Card Game</h1>
      <Board cards={cards} setCards={setCards} turns={turns} setTurns={setTurns} />
    </div>
  );
}
