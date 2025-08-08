import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="container" style={{ paddingTop: '1rem' }}>
      <div className="card">
        <h1>Welcome to Arabic Learning App</h1>
        <p>
          This app helps you learn Arabic vocabulary with interactive tools. You can
          explore vocabulary lists, practice with flashcards, learn the Arabic
          alphabet, and type using a virtual keyboard. Your progress is saved
          automatically, and you can earn badges as you learn.
        </p>
        <p>
          Get started with the <Link to="/vocab">Vocabulary section</Link> or try
          the <Link to="/flashcards">Flashcards</Link> to test yourself.
        </p>
      </div>
    </div>
  );
};

export default Home;