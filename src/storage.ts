import type { FlashCard } from './types';

export const FLASHCARD_KEY = 'flashcards-react:cards';

export function loadData(fallback: FlashCard[]): FlashCard[] {
    try {
        const raw = localStorage.getItem(FLASHCARD_KEY);
        if (raw === null) return fallback;

        const parsed: unknown = JSON.parse(raw);
        return Array.isArray(parsed) ? (parsed as FlashCard[]) : fallback;
    } catch (error) {
        return  fallback;
    }
}

export function saveData(cards: FlashCard[]): void {
    try {
        localStorage.setItem(FLASHCARD_KEY, JSON.stringify(cards));
    } catch {
        // Storage full or bloqued: the app still working.
    }
}