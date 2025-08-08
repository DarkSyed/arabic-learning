import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { API_BASE } from '../config';

const Vocabulary: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [search, setSearch] = useState('');

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      // choose Arabic voice if available
      const voices = window.speechSynthesis.getVoices();
      const arabicVoice = voices.find((v) => v.lang && v.lang.startsWith('ar'));
      if (arabicVoice) {
        utterance.voice = arabicVoice;
      }
      window.speechSynthesis.speak(utterance);
    }
  };

  const markLearned = async (word: string) => {
    try {
      const res = await fetch(`${API_BASE}/api/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word }),
      });
      const data = await res.json();
      dispatch({ type: 'SET_PROGRESS', progress: data });
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = state.vocab.filter((entry) => {
    const term = search.toLowerCase();
    return (
      entry.English.toLowerCase().includes(term) ||
      entry['Egyptian Arabic'].includes(term) ||
      entry.Transliteration.toLowerCase().includes(term)
    );
  });

  return (
    <div className="container" style={{ paddingTop: '1rem' }}>
      <h2>Vocabulary List</h2>
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
      />
      {state.loading && <p>Loading vocabulary...</p>}
      {state.error && <p className="error">{state.error}</p>}
      {!state.loading && filtered.length === 0 && <p>No words found.</p>}
      <div style={{ maxHeight: '60vh', overflowY: 'auto' }}>
        {filtered.map((entry) => {
          const learned = state.progress.wordsLearned.includes(entry.English);
          return (
            <div
              key={entry.English}
              className="card"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <div>
                <strong>{entry.English}</strong> — {entry['Egyptian Arabic']} ({entry.Transliteration})
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => speak(entry['Egyptian Arabic'])}>🔊</button>
                <button
                  onClick={() => markLearned(entry.English)}
                  disabled={learned}
                  style={{ opacity: learned ? 0.5 : 1 }}
                >
                  {learned ? 'Learned' : 'Mark Learned'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Vocabulary;