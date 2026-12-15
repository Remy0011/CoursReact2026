import Link from "next/link";

export default function JeuxPage() {
  return (
    <main className="page">
      <h1>Jeux</h1>
      <p>Choisissez un jeu :</p>
      <ul>
        <li>
          <Link href="/jeux/1">Jeu 1</Link>
        </li>
        <li>
          <Link href="/jeux/42">Jeu 42</Link>
        </li>
      </ul>
    </main>
  );
}
