export function generateStaticParams() {
  return [{ id: "1" }, { id: "42" }];
}

export default async function JeuPage({ params }) {
  const { id } = await params;

  return (
    <main className="page">
      <h1>Jeu {id}</h1>
      <p>Page dynamique pour l&apos;identifiant {id}.</p>
    </main>
  );
}
