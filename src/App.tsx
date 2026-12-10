import { useState } from 'react';
import "./App.css";
import type { FlashCard } from "./types";
import FlashcardView from "./components/FlashcardView";
import CardCollection from "./components/CardCollection"

const initialCards: FlashCard[] = [
  {
    id: "1",
    questionText: "What is TypeScript?",
    questionAnswer: "A strongly typed programming language that builds on JavaScript.",
  },
  {
    id: "2",
    questionText: "What is React?",
    questionAnswer: "A JavaScript library for building user interfaces.",
  },
  {
    id: "3",
    questionText: "What does useState do?",
    questionAnswer: "It lets a component remember a value between renders.",
  },
];


function App() {
  const [cards, setCards] = useState<FlashCard[]>(initialCards);
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentCard = cards[currentIndex];

  function handleDelete() {
    if (cards.length === 0) return;
    setCards(cards.filter((_, index) => index !== currentIndex));
    setCurrentIndex(Math.max(0, currentIndex - 1));
  }

  return (
    <main className="app-container">
      <h1 className="title">Flashcard Quiz App</h1>
      
      {currentCard ? (
        <FlashcardView key={currentCard.id} card={currentCard} />
      ) : (
        <p className="empty-message">No cards yet.</p>
      )}

      <CardCollection
        cards={cards}
        currentIndex={currentIndex}
        onSelect={setCurrentIndex}
        onDelete={handleDelete}
      />
    </main>
  );
}

export default App;