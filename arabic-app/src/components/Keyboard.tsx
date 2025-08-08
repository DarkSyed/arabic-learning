import React, { useState } from 'react';

const keys = [
  'ا',
  'ب',
  'ت',
  'ث',
  'ج',
  'ح',
  'خ',
  'د',
  'ذ',
  'ر',
  'ز',
  'س',
  'ش',
  'ص',
  'ض',
  'ط',
  'ظ',
  'ع',
  'غ',
  'ف',
  'ق',
  'ك',
  'ل',
  'م',
  'ن',
  'ه',
  'و',
  'ي',
];

const Keyboard: React.FC = () => {
  const [value, setValue] = useState('');

  const addKey = (k: string) => {
    setValue((prev) => prev + k);
  };

  const backspace = () => {
    setValue((prev) => prev.slice(0, -1));
  };

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(value);
      alert('Copied to clipboard!');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '1rem' }}>
      <h2>Virtual Arabic Keyboard</h2>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={3}
        style={{ width: '100%', padding: '0.5rem', fontSize: '1.2rem', direction: 'rtl' }}
        placeholder="اكتب هنا..."
      ></textarea>
      <div style={{ margin: '1rem 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(50px, 1fr))', gap: '0.25rem' }}>
        {keys.map((k) => (
          <button
            key={k}
            onClick={() => addKey(k)}
            style={{ padding: '0.5rem', fontSize: '1.2rem', borderRadius: '4px', border: '1px solid var(--border-color)', backgroundColor: 'var(--card-bg)', cursor: 'pointer' }}
          >
            {k}
          </button>
        ))}
        <button onClick={backspace} style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid var(--border-color)', backgroundColor: 'var(--card-bg)' }}>⌫</button>
      </div>
      <button onClick={copyText}>Copy Text</button>
    </div>
  );
};

export default Keyboard;