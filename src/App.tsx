import { useState } from 'react';
import "./App.css";
import type { FlashCard } from "./types";
import FlashcardView from "./components/FlashcardView";
import CardCollection from "./components/CardCollection"

const initialCards: FlashCard[] = [
  {
    questionText: "What is TypeScript?",
    questionAnswer: "A strongly typed programming language that builds on JavaScript.",
  },
  {
    questionText: "What is React?",
    questionAnswer: "A JavaScript library for building user interfaces.",
  },
  {
    questionText: "What does useState do?",
    questionAnswer: "It lets a component remember a value between renders.",
  },
];


function App() {
  const [cards] = useState<FlashCard[]>(initialCards);
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <main className="app-container">
      <h1 className="title">Flashcard Quiz App</h1>
      <FlashcardView key={currentIndex} card={cards[currentIndex]} />
      <CardCollection
        cards={cards}
        currentIndex={currentIndex}
        onSelect={setCurrentIndex}
      />
    </main>
  );
}

export default App;