import Link from "next/link";

export default function ComparePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-white">
        Comparateur
      </h1>
      <p className="text-zinc-400">
        Sélectionnez deux joueurs pour comparer leurs statistiques (radar combiné) et mensurations. À venir dans une prochaine itération.
      </p>
      <Link
        href="/players/1"
        className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 font-medium text-zinc-950 hover:bg-amber-400"
      >
        Voir un profil joueur
      </Link>
    </div>
  );
}
