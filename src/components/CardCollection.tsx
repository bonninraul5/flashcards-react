import type { FlashCard } from "../types";
import "./CardCollection.css";

interface CardCollectionProps {
    cards: FlashCard[];
    currentIndex: number;
    onSelect: (index: number) => void;
}

function CardCollection({ cards, currentIndex, onSelect }: CardCollectionProps) {
    return (
        <div className="panel">
            <p className="panel-title">All Cards</p>
            <div className="card-list">
                {cards.map((card, index) => (
                    <button
                        key={index}
                        type="button"
                        className={index === currentIndex ? "active" : ""}
                        onClick={() => onSelect(index)}
                    >
                        {card.questionText.length > 22
                            ? `${card.questionText.slice(0, 22)}...`
                            : card.questionText}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default CardCollection;