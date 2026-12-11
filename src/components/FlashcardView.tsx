import { useState } from 'react';
import type { MouseEvent } from 'react';
import type { FlashCard } from "../types.ts";
import "./FlashcardView.css";

const MAX_TILT: number = 6;

interface FlashcardViewProps {
    card: FlashCard;
}

function FlashcardView({ card }: FlashcardViewProps) {
    const [isFlipped, setIsFlipped] = useState(false);
    const [tilt, setTilt] = useState<{ rotateX: number; rotateY: number } | null>(null);

    function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - .5;
        const y = (e.clientY - rect.top) / rect.height - .5;

        setTilt({
            rotateX: -y * 2 * MAX_TILT,
            rotateY: x * 2 * MAX_TILT,
        });
    }

    function handleMouseLeave() {
        setTilt(null);
    }

    const tiltStyle = {
        transform: tilt
            ? `rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg) translateY(-4px)`
            : "rotateX(0deg) rotateY(0deg) translateY(0px)",
    };

    function handleFlip() {
        setIsFlipped((prev) => !prev);
    }


    return (
        <div
            className={`flashcard-container${isFlipped ? " flipped" : ""}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="inner-container" style={tiltStyle}>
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
        </div>
    )
}

export default FlashcardView;