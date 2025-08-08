import React from 'react';

interface Letter {
  letter: string;
  name: string;
  transliteration: string;
}

const letters: Letter[] = [
  { letter: 'ا', name: 'Alif', transliteration: 'a' },
  { letter: 'ب', name: 'Baʼ', transliteration: 'b' },
  { letter: 'ت', name: 'Taʼ', transliteration: 't' },
  { letter: 'ث', name: 'Thaʼ', transliteration: 'th' },
  { letter: 'ج', name: 'Jim', transliteration: 'j' },
  { letter: 'ح', name: 'Ḥaʼ', transliteration: 'ḥ' },
  { letter: 'خ', name: 'Khaʼ', transliteration: 'kh' },
  { letter: 'د', name: 'Dal', transliteration: 'd' },
  { letter: 'ذ', name: 'Dhal', transliteration: 'dh' },
  { letter: 'ر', name: 'Raʼ', transliteration: 'r' },
  { letter: 'ز', name: 'Zay', transliteration: 'z' },
  { letter: 'س', name: 'Sin', transliteration: 's' },
  { letter: 'ش', name: 'Shin', transliteration: 'sh' },
  { letter: 'ص', name: 'Ṣad', transliteration: 'ṣ' },
  { letter: 'ض', name: 'Ḍad', transliteration: 'ḍ' },
  { letter: 'ط', name: 'Ṭaʼ', transliteration: 'ṭ' },
  { letter: 'ظ', name: 'Ẓaʼ', transliteration: 'ẓ' },
  { letter: 'ع', name: 'Ayn', transliteration: 'ʿ' },
  { letter: 'غ', name: 'Ghayn', transliteration: 'gh' },
  { letter: 'ف', name: 'Faʼ', transliteration: 'f' },
  { letter: 'ق', name: 'Qaf', transliteration: 'q' },
  { letter: 'ك', name: 'Kaf', transliteration: 'k' },
  { letter: 'ل', name: 'Lam', transliteration: 'l' },
  { letter: 'م', name: 'Mim', transliteration: 'm' },
  { letter: 'ن', name: 'Nun', transliteration: 'n' },
  { letter: 'ه', name: 'Haʼ', transliteration: 'h' },
  { letter: 'و', name: 'Waw', transliteration: 'w' },
  { letter: 'ي', name: 'Yaʼ', transliteration: 'y' },
];

const Alphabet: React.FC = () => {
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
      <h2>Arabic Alphabet</h2>
      <p>Click on a letter to hear its pronunciation.</p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))',
          gap: '0.5rem',
        }}
      >
        {letters.map((ltr) => (
          <div
            key={ltr.letter}
            className="card"
            style={{ textAlign: 'center', cursor: 'pointer' }}
            onClick={() => speak(ltr.letter)}
          >
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{ltr.letter}</div>
            <div style={{ fontWeight: 600 }}>{ltr.name}</div>
            <div style={{ color: 'var(--secondary)' }}>{ltr.transliteration}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Alphabet;