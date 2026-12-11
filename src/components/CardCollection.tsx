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
                    <svg xmlns="http://w3.org" viewBox="0 0 24 24" className="wastebasket-icon" aria-label="Wastebasket">
                        <path d="M3 6h18" />
                        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                        <path d="M10 11v6" />
                        <path d="M14 11v6" />
                    </svg>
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