function Case({ mark, index, disabled, onPlay, playerNames, playerCharacters, isWinningMove }) {
  const colorClass = mark === playerNames.first
    ? 'is-green'
    : mark === playerNames.second
      ? 'is-red'
      : '';
  const playerName = mark || null;
  const winningClass = isWinningMove ? 'is-winning-move' : '';
  const character = playerCharacters[playerName];
  const characterImage = character === 'Bulbasaur'
    ? 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png'
    : character === 'Charmander'
      ? 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png'
      : character === 'Squirtle'
        ? 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png'
        : null;

  return (
    <button
      className={`morpion-cell ${colorClass} ${winningClass}`}
      type="button"
      role="gridcell"
      aria-label={`Case ${index + 1}${playerName ? ` : ${playerName}` : ', vide'}`}
      disabled={disabled || Boolean(mark)}
      onClick={() => onPlay(index)}
    >
      {mark && (
        characterImage
          ? <img className="morpion-character" src={characterImage} alt={character} />
          : <span>{character}</span>
      )}
    </button>
  );
}

export default function Cases({ board, disabled, onPlay, playerNames, playerCharacters, winningMoves }) {
  return (
    <div className="morpion-board" role="grid" aria-label="Plateau de morpion">
      {board.map((mark, index) => (
        <Case
          key={index}
          mark={mark}
          index={index}
          disabled={disabled}
          onPlay={onPlay}
          playerNames={playerNames}
          playerCharacters={playerCharacters}
          isWinningMove={winningMoves.includes(index)}
        />
      ))}
    </div>
  );
}
