import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import Vocabulary from './components/Vocabulary';
import Flashcards from './components/Flashcards';
import Alphabet from './components/Alphabet';
import Keyboard from './components/Keyboard';
import Progress from './components/Progress';

const App: React.FC = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vocab" element={<Vocabulary />} />
        <Route path="/flashcards" element={<Flashcards />} />
        <Route path="/alphabet" element={<Alphabet />} />
        <Route path="/keyboard" element={<Keyboard />} />
        <Route path="/progress" element={<Progress />} />
      </Routes>
    </Router>
  );
};

export default App;