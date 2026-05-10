function formatCurrency(value) {
  if (!value || value <= 0) return "N/A";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
    notation: value > 1000000 ? "compact" : "standard"
  }).format(value);
}

function FinancialSection({ movie }) {
  if (!movie) return null;

  const budget = movie.budget || 0;
  const revenue = movie.revenue || 0;
  const boxOfficeStr = movie.omdb?.BoxOffice && movie.omdb.BoxOffice !== "N/A" ? movie.omdb.BoxOffice : null;

  if (budget === 0 && revenue === 0 && !boxOfficeStr) return null;

  const profit = revenue - budget;
  const isProfitable = profit >= 0;
  const roi = budget > 0 ? ((profit / budget) * 100).toFixed(1) : null;
  
  // Calculate verdict
  let verdict = "Unknown";
  let verdictColor = "text-gray-500";
  if (budget > 0 && revenue > 0) {
    const ratio = revenue / budget;
    if (ratio >= 3) {
      verdict = "Blockbuster 🚀";
      verdictColor = "text-green-500";
    } else if (ratio >= 2) {
      verdict = "Hit 📈";
      verdictColor = "text-green-400";
    } else if (ratio >= 1.2) {
      verdict = "Average 🆗";
      verdictColor = "text-yellow-500";
    } else {
      verdict = "Flop 📉";
      verdictColor = "text-red-500";
    }
  }

  const revenuePercentage = budget > 0 ? Math.min((revenue / budget) * 100, 100) : 0;

  return (
    <section className="space-y-8 p-8 bg-gray-50 dark:bg-gray-800/30 rounded-3xl border border-gray-200 dark:border-gray-700">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-3xl font-extrabold flex items-center gap-3">
          💰 Financial Insights
        </h2>
        {verdict !== "Unknown" && (
          <span className={`px-4 py-2 rounded-full bg-white dark:bg-gray-800 shadow-sm border border-current font-bold ${verdictColor}`}>
            {verdict}
          </span>
        )}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Budget</p>
          <p className="text-3xl font-bold mt-1">{formatCurrency(budget)}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Revenue</p>
          <p className="text-3xl font-bold mt-1">{formatCurrency(revenue)}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Profit / Loss</p>
          <p className={`text-3xl font-bold mt-1 ${isProfitable ? "text-green-500" : "text-red-500"}`}>
            {isProfitable ? "+" : "-"}{formatCurrency(Math.abs(profit))}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">ROI</p>
          <p className={`text-3xl font-bold mt-1 ${isProfitable ? "text-green-500" : "text-red-500"}`}>
            {roi !== null ? `${roi}%` : "N/A"}
          </p>
        </div>
      </div>

      {(budget > 0 || revenue > 0) && (
        <div className="space-y-3">
          <div className="flex justify-between text-sm font-bold">
            <span>Recovery Progress</span>
            <span>{((revenue / (budget || 1)) * 100).toFixed(0)}%</span>
          </div>
          <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden shadow-inner">
            <div 
              className={`h-full transition-all duration-1000 ${isProfitable ? "bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]" : "bg-red-500"}`} 
              style={{ width: `${Math.min(((revenue / (budget || 1)) * 100), 100)}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 italic">
            * Comparison of reported production budget vs worldwide theatrical revenue.
          </p>
        </div>
      )}

      {boxOfficeStr && (
        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400">
            <span className="text-2xl">🎟️</span>
            <div>
               <p className="text-sm font-semibold uppercase tracking-tight">Reported Box Office (OMDb)</p>
               <p className="text-xl font-bold text-gray-900 dark:text-white">{boxOfficeStr}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default FinancialSection;