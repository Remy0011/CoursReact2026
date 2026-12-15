const API_URL = "https://www.freetogame.com/api";

export async function getGames() {
  const response = await fetch(`${API_URL}/games`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Impossible de recuperer les jeux (${response.status})`);
  }

  return response.json();
}

export async function getGame(id) {
  const response = await fetch(`${API_URL}/game?id=${encodeURIComponent(id)}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    return null;
  }

  const game = await response.json();
  return game?.status ? null : game;
}
