const LOGO_BASE_URL =
  "https://image.tmdb.org/t/p/w92";

function WatchProvidersSection({
  providers = []
}) {
  if (!providers.length) {
    return null;
  }

  return (
    <section className="space-y-4">
      <h2 className="text-3xl font-bold">
        📺 Where to Watch
      </h2>

      <p className="text-gray-600 dark:text-gray-300">
        Streaming availability in India.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {providers.map((provider) => {
          const logoUrl =
            provider.logo_path
              ? `${LOGO_BASE_URL}${provider.logo_path}`
              : null;

          return (
            <div
              key={provider.provider_id}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow p-4 text-center space-y-3"
            >
              {logoUrl && (
                <img
                  src={logoUrl}
                  alt={provider.provider_name}
                  className="w-16 h-16 object-contain mx-auto"
                />
              )}

              <p className="text-sm font-medium">
                {provider.provider_name}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default WatchProvidersSection;