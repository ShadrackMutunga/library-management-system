import { createContext, useContext, useReducer, useEffect } from 'react';

const ReadingListContext = createContext();

const readingListReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_BOOK':
      // Prevent duplicates
      if (state.some((book) => book.id === action.payload.id)) return state;
      return [...state, action.payload];
    case 'REMOVE_BOOK':
      return state.filter((book) => book.id !== action.payload.id);
    case 'CLEAR_LIST':
      return [];
    default:
      return state;
  }
};

export function ReadingListProvider({ children }) {
  const [books, dispatch] = useReducer(readingListReducer, [], () => {
    try {
      const stored = localStorage.getItem('readingList');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Persist to localStorage whenever books change
  useEffect(() => {
    localStorage.setItem('readingList', JSON.stringify(books));
  }, [books]);

  return (
    <ReadingListContext.Provider value={{ books, dispatch }}>
      {children}
    </ReadingListContext.Provider>
  );
}

export const useReadingList = () => useContext(ReadingListContext);