export const metadata = {
  title: "Accueil | Jeux gratuits",
  description: "Decouvrez une selection de jeux gratuits.",
};

export default function Home() {
  return (
    <main className="page">
      <h1>Bienvenue sur Jeux gratuits</h1>
      <p>Explorez une selection de jeux recuperes depuis l&apos;API FreeToGame.</p>
      <a className="primary-button" href="/jeux">
        Voir les jeux
      </a>
    </main>
  );
}
