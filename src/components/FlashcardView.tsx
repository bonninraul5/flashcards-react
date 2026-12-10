import { useState } from 'react';
import type { FlashCard } from "../types.ts";
import "./FlashcardView.css";

interface FlashcardViewProps {
    card: FlashCard;
}

function FlashcardView({ card }: FlashcardViewProps) {
    const [isFlipped, setIsFlipped] = useState(false);

    function handleFlip() {
        setIsFlipped((prev) => !prev);
    }


    return (
        <div className={`flashcard-container${isFlipped ? " flipped" : ""}`}>
            <div className="flashcard front">
                <p className="flashcard-text">{card.questionText}</p>
                <button 
                    className="front-btn"
                    onClick={handleFlip}    
                >
                    See answer ↺
                </button>
            </div>

            <div className="flashcard back">
                <p className="flashcard-text">{card.questionAnswer}</p>
                <button 
                    className="front-btn"
                    onClick={handleFlip}   
                >
                    See question ↻
                </button>
            </div>
        </div>
    )
}

export default FlashcardView;