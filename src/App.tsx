import "./App.css";
import type { FlashCard } from "./types";
import FlashcardView from "./components/FlashcardView" ;

const currentCards: FlashCard[] = [
  {
    questionText: "What is TypeScript?",
    questionAnswer: "A strongly typed programming language that builds on JavaScript.",
  },
];


function App() {
  return (
    <main className="app-container">
      <h1 className="title">Flashcard Quiz App</h1>
      <FlashcardView card={currentCards[0]} />
    </main>
  );
}

export default App;