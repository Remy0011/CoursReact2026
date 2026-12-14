import { NavLink, Route, Routes } from 'react-router-dom';
import Pokemon from './components/TP2/Pokemon/Pokemon';
import TicTacToe from './components/TP3/TicTacToe';
import Scores from './components/TP3/Scores';
import './App.css';

const pokemonNames = ['pikachu', 'bulbasaur', 'charmander', 'squirtle'];

export default function App() {
  return (
    <main className="page-shell">
      <nav className="app-navigation" aria-label="Navigation principale">
        <NavLink to="/">Pokémon</NavLink>
        <NavLink to="/morpion">Morpion</NavLink>
        <NavLink to="/scores">Scores</NavLink>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <header className="page-heading">
                <span className="eyebrow">POKOPIA · POKÉDEX</span>
                <h1>Pokémon</h1>
              </header>
              <ul className="pokemon-list">
                {pokemonNames.map((name) => (
                  <li key={name}><Pokemon name={name} /></li>
                ))}
              </ul>
            </>
          }
        />
        <Route
          path="/morpion"
          element={
            <section className="morpion-page">
              <header className="page-heading">
                <span className="eyebrow">JEU</span>
                <h1>Morpion</h1>
              </header>
              <TicTacToe />
            </section>
          }
        />
        <Route path="/scores" element={<Scores />} />
        <Route
          path="*"
          element={
            <section className="morpion-page">
              <h1>Page introuvable</h1>
              <NavLink to="/">Retour à l’accueil</NavLink>
            </section>
          }
        />
      </Routes>

      <footer className="page-footer">
        Données fournies par{' '}
        <a href="https://pokopiapi.com" target="_blank" rel="noreferrer">PokopiaAPI</a>
      </footer>
    </main>
  );
}
