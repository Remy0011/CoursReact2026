import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGame } from "../../../lib/freeToGame";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const game = await getGame(id);

  return {
    title: game ? `${game.title} | Jeux gratuits` : "Jeu introuvable",
    description: game
      ? game.short_description
      : "Ce jeu n'existe pas ou n'est plus disponible.",
  };
}

export default async function JeuPage({ params }) {
  const { id } = await params;
  const game = await getGame(id);

  if (!game) {
    notFound();
  }

  return (
    <main className="page game-detail">
      <Link href="/jeux" className="back-link">
        &larr; Retour aux jeux
      </Link>
      <Image
        src={game.thumbnail}
        alt={`Illustration de ${game.title}`}
        width={365}
        height={206}
        className="detail-thumbnail"
      />
      <h1>{game.title}</h1>
      <p>{game.description || game.short_description}</p>
      <dl className="game-facts">
        <div>
          <dt>Genre</dt>
          <dd>{game.genre}</dd>
        </div>
        <div>
          <dt>Plateforme</dt>
          <dd>{game.platform}</dd>
        </div>
        <div>
          <dt>Editeur</dt>
          <dd>{game.publisher}</dd>
        </div>
      </dl>
      <a
        className="primary-button"
        href={game.game_url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Jouer gratuitement
      </a>
    </main>
  );
}
