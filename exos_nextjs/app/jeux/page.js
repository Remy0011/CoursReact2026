import Link from "next/link";
import Image from "next/image";
import { getGames } from "../../lib/freeToGame";

export const metadata = {
  title: "Liste des jeux | Jeux gratuits",
  description: "Liste des jeux gratuits recuperes cote serveur.",
};

export default async function JeuxPage() {
  let games = [];
  let error = null;

  try {
    games = await getGames();
  } catch (fetchError) {
    error = fetchError.message;
  }

  return (
    <main className="page">
      <h1>Jeux</h1>
      <p>Selection de jeux gratuits recuperes cote serveur.</p>

      {error ? (
        <p className="error">{error}</p>
      ) : (
        <div className="games-grid">
          {games.slice(0, 24).map((game) => (
            <article className="game-card" key={game.id}>
              <Image
                src={game.thumbnail}
                alt=""
                width={365}
                height={206}
                className="game-thumbnail"
              />
              <div className="game-card-content">
                <h2>{game.title}</h2>
                <p>{game.short_description}</p>
                <Link href={`/jeux/${game.id}`}>Voir le jeu</Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
