import type { FlashCard } from "../types";
import "./CardCollection.css";

interface CardCollectionProps {
    cards: FlashCard[];
    currentIndex: number;
    onSelect: (index: number) => void;
    onDelete: () => void;
}

function CardCollection({ cards, currentIndex, onSelect, onDelete }: CardCollectionProps) {
    return (
        <div className="panel">
            <div>
                <div className="panel-title">
                    Manage Cards
                </div>
                <button
                    className="delete-btn"
                    type="button"
                    onClick={onDelete}
                    disabled={cards.length === 0}
                >
                    Delete Card
                </button>
            </div>
            
            <div>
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
        </div>
    );
}

export default CardCollection;