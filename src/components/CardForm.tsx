import { useState } from 'react';
import type { FormEvent } from 'react';
import "./CardForm.css";

interface CardFormProps {
    onAdd: (questionText: string, questionAnswer: string) => void;
}

function CardForm({ onAdd }: CardFormProps) {
    const [front, setFront] = useState('');
    const [back, setBack] = useState('');
    const [error, setError] = useState('');

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const questionText = front.trim();
        const questionAnswer = back.trim();

        if (!questionText || !questionAnswer) {
            setError('Please enter both a question and an answer.');
            return;
        }

        onAdd(questionText, questionAnswer);
        setFront('');
        setBack('');
        setError('');
    }

    return (
        <div className="panel">
            <p className="panel-title">Add a New Card</p>
            <form onSubmit={handleSubmit} className="entry-form">
                <label htmlFor="front-text">Front:</label>
                <textarea
                    id="front-text"
                    placeholder="Enter the question here..."
                    value={front}
                    onChange={(e) => setFront(e.target.value)}
                />
                <label htmlFor="back-text">Back:</label>
                <textarea
                    id="back-text"
                    placeholder="Enter the answer here..."
                    value={back}
                    onChange={(e) => setBack(e.target.value)}
                />
                {error && <p className="error-text">{error}</p>}
                <button className="save-new-card-btn" type="submit">
                    Save New Card
                </button>
            </form>
        </div>
    )
}

export default CardForm;