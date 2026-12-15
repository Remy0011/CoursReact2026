import { Suspense } from "react";

export function generateStaticParams() {
  return [{ id: "1" }, { id: "42" }];
}

function JeuLoader() {
  return (
    <main className="page">
      <p>Chargement du jeu...</p>
    </main>
  );
}

async function JeuContent({ params }) {
  const { id } = await params;

  return (
    <main className="page">
      <h1>Jeu {id}</h1>
      <p>Page dynamique pour l&apos;identifiant {id}.</p>
    </main>
  );
}

export default function JeuPage({ params }) {
  return (
    <Suspense fallback={<JeuLoader />}>
      <JeuContent params={params} />
    </Suspense>
  );
}
