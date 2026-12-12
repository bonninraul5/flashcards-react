import type { FlashCard } from './types';

export const FLASHCARD_KEY = 'flashcards';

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