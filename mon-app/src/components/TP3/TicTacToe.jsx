import { useEffect, useState } from 'react';
import Cases from './Cases';
import StatutMorpion from './StatutMorpion';

const STORAGE_KEY = 'morpion-board';
const PLAYER_NAMES_KEY = 'morpion-player-names';
const EMPTY_BOARD = Array(9).fill(null);
const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function loadBoard() {
  try {
    const savedBoard = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const normalizedBoard = Array.isArray(savedBoard)
      ? savedBoard.map((cell) => cell === 'X' ? 'vert' : cell === 'O' ? 'rouge' : cell)
      : null;
    const isValidBoard = Array.isArray(normalizedBoard)
      && normalizedBoard.length === 9
      && normalizedBoard.every((cell) => cell === null || cell === 'vert' || cell === 'rouge');

    return isValidBoard ? normalizedBoard : EMPTY_BOARD;
  } catch {
    return EMPTY_BOARD;
  }
}

function loadPlayerNames() {
  try {
    const savedNames = JSON.parse(localStorage.getItem(PLAYER_NAMES_KEY));
    return {
      vert: typeof savedNames?.vert === 'string' ? savedNames.vert : '',
      rouge: typeof savedNames?.rouge === 'string' ? savedNames.rouge : '',
    };
  } catch {
    return { vert: '', rouge: '' };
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

export default function TicTacToe() {
  const [board, setBoard] = useState(loadBoard);
  const [playerNames, setPlayerNames] = useState(loadPlayerNames);
  const winner = getWinner(board);
  const isDraw = !winner && board.every(Boolean);
  const nextMark = board.filter(Boolean).length % 2 === 0 ? 'vert' : 'rouge';
  const winningMoves = !winner && !isDraw
    ? getWinningMoves(board, nextMark)
    : [];
  const names = {
    vert: playerNames.vert.trim() || 'Joueur Vert',
    rouge: playerNames.rouge.trim() || 'Joueur Rouge',
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
    } catch {
      // Le jeu reste utilisable si le navigateur bloque le stockage local.
    }
  }, [board]);

  useEffect(() => {
    try {
      localStorage.setItem(PLAYER_NAMES_KEY, JSON.stringify(playerNames));
    } catch {
      // Le jeu reste utilisable si le navigateur bloque le stockage local.
    }
  }, [playerNames]);

  function changePlayerName(mark, name) {
    setPlayerNames((current) => ({ ...current, [mark]: name }));
  }

  function play(index) {
    if (board[index] || winner || isDraw) return;
    setBoard((current) => current.map((mark, cell) => (
      cell === index ? nextMark : mark
    )));
  }

  function reset() {
    setBoard(EMPTY_BOARD);
  }

  return (
    <section className="morpion" aria-label="Jeu de morpion">
      <div className="morpion-player-names" aria-label="Pseudos des joueurs">
        <label>
          <span>Vert</span>
          <input
            type="text"
            value={playerNames.vert}
            onChange={(event) => changePlayerName('vert', event.target.value)}
            placeholder="Joueur Vert"
            maxLength={20}
          />
        </label>
        <label>
          <span>Rouge</span>
          <input
            type="text"
            value={playerNames.rouge}
            onChange={(event) => changePlayerName('rouge', event.target.value)}
            placeholder="Joueur Rouge"
            maxLength={20}
          />
        </label>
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
        winningMoves={winningMoves}
        disabled={Boolean(winner) || isDraw}
        onPlay={play}
      />
    </section>
  );
}
