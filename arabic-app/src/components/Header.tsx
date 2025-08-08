import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export const Header: React.FC = () => {
  const { state, dispatch } = useAppContext();

  const toggleDarkMode = () => {
    dispatch({ type: 'SET_DARK_MODE', value: !state.darkMode });
  };

  return (
    <header>
      <nav className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/vocab">Vocabulary</NavLink>
        <NavLink to="/flashcards">Flashcards</NavLink>
        <NavLink to="/alphabet">Alphabet</NavLink>
        <NavLink to="/keyboard">Keyboard</NavLink>
        <NavLink to="/progress">Progress</NavLink>
      </nav>
      <div className="toggle-switch" onClick={toggleDarkMode}>
        <span>{state.darkMode ? '🌙' : '☀️'}</span>
      </div>
    </header>
  );
};

export default Header;