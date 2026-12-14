import { useEffect, useState } from 'react';
import { loadScores } from './scoreStorage';

function sortScores(scores) {
  return [...scores].sort((a, b) => (
      b.wins - a.wins
      || b.played - a.played
      || a.name.localeCompare(b.name)
  ));
}

export default function Scores() {
  const [scores, setScores] = useState(() => sortScores(loadScores()));

  useEffect(() => {
    function refreshScores() {
      setScores(sortScores(loadScores()));
    }

    window.addEventListener('storage', refreshScores);
    window.addEventListener('morpion-scores-updated', refreshScores);

    return () => {
      window.removeEventListener('storage', refreshScores);
      window.removeEventListener('morpion-scores-updated', refreshScores);
    };
  }, []);

  return (
    <section className="scores-page">
      <header className="page-heading">
        <span className="eyebrow">CLASSEMENT</span>
        <h1>Scores du morpion</h1>
      </header>
      {scores.length === 0 ? (
        <p className="scores-empty">Aucune partie enregistrée pour le moment.</p>
      ) : (
        <div className="scores-table-wrapper">
          <table className="scores-table">
            <thead>
              <tr>
                <th>Joueur</th>
                <th>Parties</th>
                <th>Victoires</th>
                <th>Matchs nuls</th>
              </tr>
            </thead>
            <tbody>
              {scores.map((score) => (
                <tr key={score.name.toLocaleLowerCase()}>
                  <td>{score.name}</td>
                  <td>{score.played}</td>
                  <td>{score.wins}</td>
                  <td>{score.draws}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
