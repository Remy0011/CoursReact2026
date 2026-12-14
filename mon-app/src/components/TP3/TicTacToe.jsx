import { useEffect, useState } from 'react';
import Cases from './Cases';
import StatutMorpion from './StatutMorpion';
import {
  findPlayer,
  normalizeName,
  recordGame,
  registerPlayer,
  removeLegacyStorage,
} from './scoreStorage';

const STORAGE_KEY = 'morpion-board';
const ACTIVE_GAME_KEY = 'morpion-active-game';
const EMPTY_BOARD = Array(9).fill(null);
const characters = [
  { name: 'Bulbasaur', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png' },
  { name: 'Charmander', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png' },
  { name: 'Squirtle', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png' },
];
const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function loadBoard() {
  try {
    const savedBoard = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const normalizedBoard = Array.isArray(savedBoard)
      ? savedBoard
      : null;
    const isValidBoard = Array.isArray(normalizedBoard)
      && normalizedBoard.length === 9
      && normalizedBoard.every((cell) => (
        cell === null
        || (typeof cell === 'string' && cell !== 'vert' && cell !== 'rouge')
      ));

    return isValidBoard ? normalizedBoard : EMPTY_BOARD;
  } catch {
    return EMPTY_BOARD;
  }
}

function getWinner(board) {
  const line = winningLines.find(([a, b, c]) => (
    board[a] && board[a] === board[b] && board[a] === board[c]
  ));
  return line ? board[line[0]] : null;
}

function getWinningMoves(board, mark) {
  if (!mark) return [];

  return winningLines.reduce((winningMoves, [a, b, c]) => {
    const line = [a, b, c];
    const marks = line.map((index) => board[index]);
    const emptyIndex = line.find((index) => board[index] === null);

    if (
      emptyIndex !== undefined
      && marks.filter((cell) => cell === mark).length === 2
      && marks.filter((cell) => cell === null).length === 1
    ) {
      winningMoves.push(emptyIndex);
    }

    return winningMoves;
  }, []);
}

function loadActiveGame() {
  try {
    const savedGame = JSON.parse(localStorage.getItem(ACTIVE_GAME_KEY));
    if (
      savedGame
      && typeof savedGame.first === 'string'
      && typeof savedGame.second === 'string'
    ) {
      return {
        first: savedGame.first,
        second: savedGame.second,
        firstCharacter: typeof savedGame.firstCharacter === 'string'
          ? savedGame.firstCharacter
          : 'Bulbasaur',
        secondCharacter: typeof savedGame.secondCharacter === 'string'
          ? savedGame.secondCharacter
          : 'Charmander',
      };
    }
  } catch {
    // Ignorer une partie active invalide.
  }
  return null;
}

export default function TicTacToe() {
  const initialActiveGame = loadActiveGame();
  const [board, setBoard] = useState(loadBoard);
  const [playerNames, setPlayerNames] = useState({
    first: '',
    second: '',
    firstCharacter: 'Bulbasaur',
    secondCharacter: 'Charmander',
  });
  const [activeNames, setActiveNames] = useState(initialActiveGame);
  const [setupError, setSetupError] = useState('');
  const [gameStarted, setGameStarted] = useState(Boolean(initialActiveGame));
  const winner = getWinner(board);
  const isDraw = !winner && board.every(Boolean);
  const nextMark = board.filter(Boolean).length % 2 === 0 ? 'first' : 'second';
  const names = {
    first: activeNames?.first || '',
    second: activeNames?.second || '',
  };
  const playerCharacters = {
    [names.first]: activeNames?.firstCharacter,
    [names.second]: activeNames?.secondCharacter,
  };
  const winningMoves = !winner && !isDraw
    ? getWinningMoves(board, names[nextMark])
    : [];
  const characterImages = {
    Bulbasaur: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png',
    Charmander: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png',
    Squirtle: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png',
  };
  const currentPlayerName = winner
    || (isDraw ? null : names[nextMark]);
  const currentCharacter = currentPlayerName
    ? currentPlayerName === names.first
      ? activeNames?.firstCharacter
      : activeNames?.secondCharacter
    : null;

  useEffect(() => {
    removeLegacyStorage();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
    } catch {
      // Le jeu reste utilisable si le navigateur bloque le stockage local.
    }
  }, [board]);

  useEffect(() => {
    try {
      if (activeNames) {
        localStorage.setItem(ACTIVE_GAME_KEY, JSON.stringify(activeNames));
      } else {
        localStorage.removeItem(ACTIVE_GAME_KEY);
      }
    } catch {
      // La partie reste utilisable si le stockage local est indisponible.
    }
  }, [activeNames]);

  useEffect(() => {
    function restoreStoredGame(event) {
      if (
        event.key !== STORAGE_KEY
        && event.key !== ACTIVE_GAME_KEY
        && event.key !== null
      ) return;

      const storedGame = loadActiveGame();
      setBoard(loadBoard());
      setActiveNames(storedGame);
      setGameStarted(Boolean(storedGame));
    }

    window.addEventListener('storage', restoreStoredGame);
    return () => window.removeEventListener('storage', restoreStoredGame);
  }, []);

  function changePlayerName(player, name) {
    setPlayerNames((current) => ({ ...current, [player]: name }));
    setSetupError('');
  }

  function startGame(event) {
    event.preventDefault();

    const firstName = normalizeName(playerNames.first);
    const secondName = normalizeName(playerNames.second);

    if (!firstName || !secondName) {
      setSetupError('Entrez les deux noms de joueurs.');
      return;
    }

    if (firstName.toLocaleLowerCase() === secondName.toLocaleLowerCase()) {
      setSetupError('Les deux joueurs doivent avoir des noms différents.');
      return;
    }

    if (playerNames.firstCharacter === playerNames.secondCharacter) {
      setSetupError('Les deux joueurs doivent choisir des Pokémon différents.');
      return;
    }

    const activePlayerNames = {
      first: registerPlayer(firstName),
      second: registerPlayer(secondName),
      firstCharacter: playerNames.firstCharacter,
      secondCharacter: playerNames.secondCharacter,
    };
    localStorage.setItem(ACTIVE_GAME_KEY, JSON.stringify(activePlayerNames));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(EMPTY_BOARD));
    setActiveNames(activePlayerNames);
    setBoard(EMPTY_BOARD);
    setGameStarted(true);
  }

  function getNameStatus(player) {
    const name = normalizeName(playerNames[player]);
    if (!name) return '';
    return findPlayer(name) ? 'Joueur existant' : 'Nouveau joueur';
  }

  function play(index) {
    if (board[index] || winner || isDraw) return;
    const nextBoard = board.map((mark, cell) => (
      cell === index ? names[nextMark] : mark
    ));
    setBoard(nextBoard);

    const nextWinner = getWinner(nextBoard);
    const nextIsDraw = !nextWinner && nextBoard.every(Boolean);
    if (nextWinner) {
      recordGame([names.first, names.second], nextWinner, false);
    } else if (nextIsDraw) {
      recordGame([names.first, names.second], null, true);
    }
  }

  function reset() {
    setBoard(EMPTY_BOARD);
    setGameStarted(false);
    setActiveNames(null);
    setSetupError('');
  }

  return (
    <section className="morpion" aria-label="Jeu de morpion">
      {!gameStarted && (
        <form className="morpion-game-setup" onSubmit={startGame}>
          <label>
            <span>Nom du premier joueur</span>
            <input
              type="text"
              value={playerNames.first}
              onChange={(event) => changePlayerName('first', event.target.value)}
              maxLength={20}
              placeholder="Pseudo du joueur"
            />
            <small>{getNameStatus('first')}</small>
          </label>
          <fieldset className="morpion-character-choice">
            <legend>Personnage du premier joueur</legend>
            {characters.map((character) => (
              <label key={character.name} className="morpion-character-option">
                <input
                  type="radio"
                  name="firstCharacter"
                  value={character.name}
                  checked={playerNames.firstCharacter === character.name}
                  disabled={playerNames.secondCharacter === character.name}
                  onChange={(event) => setPlayerNames((current) => ({
                    ...current,
                    firstCharacter: event.target.value,
                  }))}
                />
                <img src={character.image} alt="" />
                <span>{character.name}</span>
              </label>
            ))}
          </fieldset>
          <label>
            <span>Nom du deuxième joueur</span>
            <input
              type="text"
              value={playerNames.second}
              onChange={(event) => changePlayerName('second', event.target.value)}
              maxLength={20}
              placeholder="Pseudo du joueur"
            />
            <small>{getNameStatus('second')}</small>
          </label>
          <fieldset className="morpion-character-choice">
            <legend>Personnage du deuxième joueur</legend>
            {characters.map((character) => (
              <label key={character.name} className="morpion-character-option">
                <input
                  type="radio"
                  name="secondCharacter"
                  value={character.name}
                  checked={playerNames.secondCharacter === character.name}
                  disabled={playerNames.firstCharacter === character.name}
                  onChange={(event) => setPlayerNames((current) => ({
                    ...current,
                    secondCharacter: event.target.value,
                  }))}
                />
                <img src={character.image} alt="" />
                <span>{character.name}</span>
              </label>
            ))}
          </fieldset>
          {setupError && <p className="morpion-form-error">{setupError}</p>}
          <button type="submit" className="morpion-reset">Commencer</button>
        </form>
      )}
      {gameStarted && (
      <>
      <div className="morpion-player-banner" aria-live="polite">
        {currentPlayerName ? (
          <>
            <img
              src={characterImages[currentCharacter]}
              alt={currentCharacter}
              className="morpion-player-banner-character"
            />
            <div>
              <span>{winner ? 'Vainqueur' : 'À ton tour'}</span>
              <strong>{currentPlayerName}</strong>
            </div>
          </>
        ) : (
          <strong>Match nul</strong>
        )}
      </div>
      <StatutMorpion
        winner={winner}
        isDraw={isDraw}
        nextMark={nextMark}
        playerNames={names}
        onReset={reset}
      />
      <Cases
        board={board}
        playerNames={names}
        playerCharacters={playerCharacters}
        winningMoves={winningMoves}
        disabled={Boolean(winner) || isDraw}
        onPlay={play}
      />
      </>
      )}
    </section>
  );
}
