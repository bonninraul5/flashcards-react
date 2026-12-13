# Flashcard Quiz App

A flashcard application featuring flip cards. Includes options to add or delete cards, with persistent storage via localStorage.

## Features

- Flip cards to reveal the answer
- Browse the card collection and select any card
- Add new cards with form validation
- Delete cards with a confirmation modal
- Cards persist between sessions using `localStorage`
- 3D tilt effect on hover

## Tech stack

- React + TypeScript
- Vite
- CSS (custom properties, no UI libraries)

## Getting started

```bash
git clone https://github.com/bonninraul5/flashcards-react.git
cd flashcards-react
npm install
npm run dev
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks and builds for production |
| `npm run preview` | Serves the production build locally |

## Project structure

```text
src/
├── components/
│   ├── CardCollection.tsx  # Card list and delete button with confirmation modal
│   ├── CardForm.tsx        # Form to add new cards
│   └── FlashcardView.tsx   # Flippable card with 3D tilt effect
├── App.tsx                 # Owns the state (cards and selected index)
├── storage.ts              # loadData / saveData for localStorage
├── types.ts                # FlashCard interface
├── index.css               # Global styles and CSS variables
└── main.tsx                # Entry point
```

## What I learned

- Lifting state up: `App` owns the cards and the selected index; children receive data as props and report user actions through callback props.
- Using `useEffect` to keep `localStorage` in sync with state, and a lazy `useState` initializer to load saved data on the first render.
- Using `useRef` with the native `<dialog>` element to open a confirmation modal and set focus on the safe option.
- Debugging by tracing data step by step, from storage to parsed value to rendered state.