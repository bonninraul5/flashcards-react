import type { FlashCard } from "../types.ts";
import "./FlashcardView.css";

interface FlashcardViewProps {
    card: FlashCard;
}

function FlashcardView({ card }: FlashcardViewProps) {
    return (
        <div className="flashcard-container">
            <div className="flashcard front">
                <p className="flashcard-text">{card.questionText}</p>
                <button className="front-btn">
                    See answer ↺
                </button>
            </div>
        </div>
    )
}

export default FlashcardView;