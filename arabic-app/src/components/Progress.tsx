import React from 'react';
import { useAppContext } from '../context/AppContext';

const Progress: React.FC = () => {
  const { state } = useAppContext();
  const { progress, vocab } = state;
  const learnedCount = progress.wordsLearned.length;
  const totalCount = vocab.length;
  const percentage = totalCount > 0 ? ((learnedCount / totalCount) * 100).toFixed(1) : '0';

  return (
    <div className="container" style={{ paddingTop: '1rem' }}>
      <h2>Your Progress</h2>
      <div className="card">
        <p>
          Words learned: {learnedCount} / {totalCount} ({percentage}%)
        </p>
        <p>Current streak: {progress.streak} day(s)</p>
        {progress.badges.length > 0 && (
          <div>
            <h4>Badges:</h4>
            <ul>
              {progress.badges.map((badge) => (
                <li key={badge}>{badge}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Progress;