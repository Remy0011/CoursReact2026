export const PLAYERS_KEY = 'morpion-players';
export const SCORES_KEY = 'morpion-scores';

export function removeLegacyStorage() {
  localStorage.removeItem('morpion-player-names');
}

export function normalizeName(name) {
  return name.trim().replace(/\s+/g, ' ');
}

export function getPlayerKey(name) {
  return normalizeName(name).toLocaleLowerCase();
}

export function loadPlayers() {
  try {
    const savedPlayers = JSON.parse(localStorage.getItem(PLAYERS_KEY));
    if (Array.isArray(savedPlayers)) return savedPlayers;
    return [];
  } catch {
    return [];
  }
}

export function findPlayer(name) {
  const key = getPlayerKey(name);
  return key
    ? loadPlayers().find((player) => getPlayerKey(player) === key)
    : null;
}

export function registerPlayer(name) {
  const normalizedName = normalizeName(name);
  if (!normalizedName) return null;

  const existingPlayer = findPlayer(normalizedName);
  if (existingPlayer) return existingPlayer;

  const players = [...loadPlayers(), normalizedName];
  localStorage.setItem(PLAYERS_KEY, JSON.stringify(players));
  return normalizedName;
}

export function loadScores() {
  try {
    const savedScores = JSON.parse(localStorage.getItem(SCORES_KEY));
    return Array.isArray(savedScores) ? savedScores : [];
  } catch {
    return [];
  }
}

export function recordGame(gameNames, winnerName, isDraw) {
  const scores = loadScores();
  const updateScore = (name, result) => {
    const key = getPlayerKey(name);
    if (!key) return;

    let score = scores.find((item) => getPlayerKey(item.name) === key);
    if (!score) {
      score = { name: normalizeName(name), wins: 0, draws: 0, played: 0 };
      scores.push(score);
    }

    score.played += 1;
    if (result === 'win') score.wins += 1;
    if (result === 'draw') score.draws += 1;
  };

  if (isDraw) {
    gameNames.forEach((name) => updateScore(name, 'draw'));
  } else {
    gameNames.forEach((name) => {
      updateScore(name, getPlayerKey(name) === getPlayerKey(winnerName) ? 'win' : 'loss');
    });
  }

  localStorage.setItem(SCORES_KEY, JSON.stringify(scores));
  window.dispatchEvent(new Event('morpion-scores-updated'));
}
