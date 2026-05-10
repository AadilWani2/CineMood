const LOGO_BASE_URL = "https://image.tmdb.org/t/p/w185";

function ProductionCompaniesSection({ companies = [] }) {
  if (!companies || companies.length === 0) return null;

  return (
    <section className="space-y-6">
      <div className="flex items-center gap-3">
        <h2 className="text-3xl font-extrabold tracking-tight">🏢 Production</h2>
        <div className="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
      </div>

      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-8">
        {companies.map((company) => {
          const logoUrl = company.logo_path
            ? `${LOGO_BASE_URL}${company.logo_path}`
            : null;

          return (
            <div
              key={company.id}
              className="group flex flex-col items-center gap-3 p-4 transition-all duration-300"
              title={company.name}
            >
              <div className="w-24 h-16 sm:w-32 sm:h-20 bg-white dark:bg-gray-200 rounded-xl flex items-center justify-center p-4 shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-500 overflow-hidden">
                {logoUrl ? (
                  <img
                    src={logoUrl}
                    alt={company.name}
                    className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-gray-400">
                     <span className="text-2xl">🏢</span>
                  </div>
                )}
              </div>
              
              <div className="text-center">
                 <p className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 group-hover:text-red-500 transition-colors">
                   {company.origin_country || "GLOBAL"}
                 </p>
                 <p className="text-sm font-bold text-gray-700 dark:text-gray-300 line-clamp-1 max-w-[120px]">
                   {company.name}
                 </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ProductionCompaniesSection;