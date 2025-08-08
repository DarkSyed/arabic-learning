import React, { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { VocabularyEntry } from '../types';
import { API_BASE } from '../config';

interface Choice {
  label: string;
  value: string;
}

const Flashcards: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [current, setCurrent] = useState<VocabularyEntry | null>(null);
  const [choices, setChoices] = useState<Choice[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);

  // Generate a new card
  const nextCard = () => {
    if (state.vocab.length === 0) return;
    const randomIndex = Math.floor(Math.random() * state.vocab.length);
    const entry = state.vocab[randomIndex];
    setCurrent(entry);
    setSelected(null);
    setShowAnswer(false);
    // generate multiple choices
    const options: Choice[] = [];
    // correct answer
    options.push({ label: entry['Egyptian Arabic'], value: entry.English });
    // add three incorrect options
    const usedIndexes = new Set([randomIndex]);
    while (options.length < 4) {
      const idx = Math.floor(Math.random() * state.vocab.length);
      if (usedIndexes.has(idx)) continue;
      usedIndexes.add(idx);
      const wrongEntry = state.vocab[idx];
      options.push({ label: wrongEntry['Egyptian Arabic'], value: wrongEntry.English });
    }
    // shuffle options
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    setChoices(options);
  };

  useEffect(() => {
    if (!state.loading) {
      nextCard();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.loading]);

  const selectChoice = async (choice: Choice) => {
    if (!current) return;
    setSelected(choice.value);
    setShowAnswer(true);
    // update score
    if (choice.value === current.English) {
      setScore((s) => s + 1);
      // mark as learned if not already
      if (!state.progress.wordsLearned.includes(current.English)) {
        try {
          const res = await fetch(`${API_BASE}/api/progress`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ word: current.English }),
          });
          const data = await res.json();
          dispatch({ type: 'SET_PROGRESS', progress: data });
        } catch (err) {
          console.error(err);
        }
      }
    }
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const arabicVoice = voices.find((v) => v.lang && v.lang.startsWith('ar'));
      if (arabicVoice) utterance.voice = arabicVoice;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '1rem' }}>
      <h2>Flashcards</h2>
      <p>Score: {score}</p>
      {state.loading && <p>Loading vocabulary...</p>}
      {state.error && <p className="error">{state.error}</p>}
      {current && (
        <div className="card" style={{ textAlign: 'center' }}>
          <h3>{current.English}</h3>
          <div style={{ marginBottom: '1rem' }}>
            {choices.map((choice) => {
              const isCorrect = choice.value === current.English;
              const isSelected = selected === choice.value;
              const background = showAnswer
                ? isCorrect
                  ? 'var(--secondary)'
                  : isSelected
                  ? 'var(--error)'
                  : 'var(--card-bg)'
                : 'var(--card-bg)';
              const color = showAnswer && (isCorrect || isSelected) ? '#fff' : 'inherit';
              return (
                <button
                  key={choice.value}
                  onClick={() => selectChoice(choice)}
                  disabled={showAnswer}
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '0.5rem',
                    marginBottom: '0.5rem',
                    backgroundColor: background,
                    color: color,
                    border: '1px solid var(--border-color)',
                    borderRadius: '4px',
                    cursor: showAnswer ? 'default' : 'pointer',
                  }}
                >
                  {choice.label}
                </button>
              );
            })}
          </div>
          <button onClick={() => speak(current['Egyptian Arabic'])}>🔊 Hear</button>
          {showAnswer && (
            <button style={{ marginLeft: '1rem' }} onClick={nextCard}>
              Next
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Flashcards;