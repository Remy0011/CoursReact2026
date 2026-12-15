import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page">
      <h1>404</h1>
      <p>La page demandée n&apos;existe pas.</p>
      <Link href="/">Retour à l&apos;accueil</Link>
    </main>
  );
}
