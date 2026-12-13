import { useRef } from "react";
import type { FlashCard } from "../types";
import "./CardCollection.css";

interface CardCollectionProps {
    cards: FlashCard[];
    currentIndex: number;
    onSelect: (index: number) => void;
    onDelete: () => void;
}

function CardCollection({ cards, currentIndex, onSelect, onDelete }: CardCollectionProps) {
    const modalRef = useRef<HTMLDialogElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null)

    const openModal = ()  => {
        modalRef.current?.showModal();
        buttonRef.current?.focus();
    }

    return (
        <div className="panel">
            <div>
                <p className="panel-title">
                    Manage Cards
                </p>
                <button
                    className="delete-btn"
                    type="button"
                    onClick={openModal}
                    disabled={cards.length === 0}
                >
                    <svg viewBox="0 0 24 24" className="wastebasket-icon" aria-hidden="true">
                        <path d="M3 6h18" />
                        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                        <path d="M10 11v6" />
                        <path d="M14 11v6" />
                    </svg>
                    Delete Card
                </button>

                <dialog ref={modalRef} aria-labelledby="delete-modal-title">
                    <form method="dialog">
                        <h3 className="modal-title">Are you sure you want to delete the current card?</h3>
                        <p className="modal-text">The change cannot be undone.</p>

                        <div className="modal-container">
                            <button className="modal-delete-btn" onClick={onDelete} type="submit">Delete card</button>
                            <button className="modal-cancel-btn" ref={buttonRef} type="submit">Cancel</button>
                        </div>
                    </form>
                </dialog>
            </div>

            <div>
                <p className="panel-title">All Cards</p>
                <div className="card-list">
                    {cards.map((card, index) => (
                        <button
                            key={card.id}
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