export default function StatutMorpion({ winner, isDraw, nextMark, playerNames, onReset }) {
  const message = winner
    ? `${playerNames[winner]} a gagné !`
    : isDraw
      ? 'Match nul !'
      : `Au tour de ${playerNames[nextMark]}`;

  return (
    <div className="morpion-heading">
      <span className="morpion-status" aria-live="polite">{message}</span>
      <button className="morpion-reset" type="button" onClick={onReset}>Rejouer</button>
    </div>
  );
}
