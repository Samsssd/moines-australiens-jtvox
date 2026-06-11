export default function VieQuotidienne() {
  return (
    <main className="flex-1">
      <div className="w-full max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">La Vie Quotidienne</h1>
        <div className="prose prose-lg text-gray-700">
          <p className="mb-4">
            Les moines australiens commencent leur journée avant le lever du soleil avec des prières et des méditations. Leur routine quotidienne est rythmée par des moments de prière, de travail manuel, et d'étude des textes sacrés.
          </p>
          <p className="mb-4">
            Le travail manuel est une partie essentielle de leur vie. Ils cultivent des légumes, entretiennent les bâtiments du monastère, et fabriquent des produits artisanaux qu'ils vendent pour subvenir à leurs besoins.
          </p>
          <p className="mb-4">
            Les repas sont pris en silence, et les moines mangent principalement des aliments simples et locaux. Le soir, ils se réunissent pour une dernière prière avant de se retirer pour la nuit.
          </p>
          <p className="mb-4">
            La vie des moines australiens est marquée par la simplicité, la discipline, et la recherche de la paix intérieure.
          </p>
          <div className="mt-8">
            <a href="/" className="text-blue-600 hover:text-blue-800 underline">
              Retour à l'accueil
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}