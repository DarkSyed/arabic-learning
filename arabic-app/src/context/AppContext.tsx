import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { Progress, VocabularyEntry } from '../types';
import { API_BASE } from '../config';

interface AppState {
  darkMode: boolean;
  vocab: VocabularyEntry[];
  progress: Progress;
  loading: boolean;
  error: string | null;
}

type Action =
  | { type: 'SET_DARK_MODE'; value: boolean }
  | { type: 'SET_VOCAB'; vocab: VocabularyEntry[] }
  | { type: 'SET_PROGRESS'; progress: Progress }
  | { type: 'SET_LOADING'; value: boolean }
  | { type: 'SET_ERROR'; error: string | null };

const initialState: AppState = {
  darkMode: false,
  vocab: [],
  progress: {
    wordsLearned: [],
    streak: 0,
    lastDate: null,
    badges: [],
  },
  loading: true,
  error: null,
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_DARK_MODE':
      return { ...state, darkMode: action.value };
    case 'SET_VOCAB':
      return { ...state, vocab: action.vocab };
    case 'SET_PROGRESS':
      return { ...state, progress: action.progress };
    case 'SET_LOADING':
      return { ...state, loading: action.value };
    case 'SET_ERROR':
      return { ...state, error: action.error };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Load dark mode preference from local storage
  useEffect(() => {
    const dm = localStorage.getItem('darkMode');
    if (dm) {
      dispatch({ type: 'SET_DARK_MODE', value: dm === 'true' });
    }
  }, []);

  useEffect(() => {
    // Save preference
    localStorage.setItem('darkMode', state.darkMode.toString());
    document.documentElement.classList.toggle('dark', state.darkMode);
  }, [state.darkMode]);

  // Fetch vocabulary and progress
  useEffect(() => {
    async function fetchData() {
      try {
        dispatch({ type: 'SET_LOADING', value: true });
        const [vocabRes, progressRes] = await Promise.all([
          fetch(`${API_BASE}/api/vocab`),
          fetch(`${API_BASE}/api/progress`),
        ]);
        const vocabData: VocabularyEntry[] = await vocabRes.json();
        const progressData: Progress = await progressRes.json();
        dispatch({ type: 'SET_VOCAB', vocab: vocabData });
        dispatch({ type: 'SET_PROGRESS', progress: progressData });
        dispatch({ type: 'SET_LOADING', value: false });
      } catch (err: any) {
        console.error(err);
        dispatch({ type: 'SET_ERROR', error: 'Failed to load data' });
        dispatch({ type: 'SET_LOADING', value: false });
      }
    }
    fetchData();
  }, []);

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
};

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}