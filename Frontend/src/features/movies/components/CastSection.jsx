import { useState } from "react";

const PROFILE_BASE_URL =
  "https://image.tmdb.org/t/p/w185";

const FALLBACK_PROFILE =
  "https://dummyimage.com/185x278/e5e7eb/6b7280&text=No+Photo";

function CastSection({ cast = [], crew = [] }) {
  const [showAllCast, setShowAllCast] = useState(false);

  if (!cast.length && !crew.length) {
    return null;
  }

  const directors = crew
    .filter((person) => person.job === "Director")
    .slice(0, 5);

  const writers = crew
    .filter((person) =>
      ["Writer", "Screenplay", "Story"].includes(person.job)
    )
    .slice(0, 8);

  const displayedCast = showAllCast ? cast : cast.slice(0, 12);

  return (
    <section className="space-y-10">
      <h2 className="text-3xl font-bold">
        🎭 Cast & Crew
      </h2>

      {directors.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">
            🎬 Director{directors.length > 1 ? "s" : ""}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {directors.map((person) => (
              <PersonCard key={person.id} person={person} job="Director" />
            ))}
          </div>
        </div>
      )}

      {writers.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">
            ✍️ Writers
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {Array.from(new Map(writers.map(w => [w.id, w])).values()).map((person) => (
              <PersonCard key={person.id} person={person} job={person.job} />
            ))}
          </div>
        </div>
      )}

      {displayedCast.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">
              👥 {showAllCast ? "Full Cast" : "Top Cast"}
            </h3>
            
            {cast.length > 12 && (
              <button
                onClick={() => setShowAllCast(!showAllCast)}
                className="text-red-500 hover:text-red-600 font-semibold transition"
              >
                {showAllCast ? "Show Less" : `Show All (${cast.length})`}
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {displayedCast.map((person) => (
              <PersonCard 
                key={person.cast_id || `${person.id}-${person.character}`} 
                person={person} 
                job={person.character || "Actor"} 
              />
            ))}
          </div>

          {cast.length > 12 && (
            <div className="flex justify-center pt-4">
              <button
                onClick={() => setShowAllCast(!showAllCast)}
                className="px-6 py-2 border-2 border-red-500 text-red-500 rounded-full font-bold hover:bg-red-500 hover:text-white transition-all duration-300"
              >
                {showAllCast ? "View Less" : `View Full Cast (${cast.length})`}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function PersonCard({ person, job }) {
  const profileUrl = person.profile_path
    ? `${PROFILE_BASE_URL}${person.profile_path}`
    : FALLBACK_PROFILE;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow overflow-hidden group hover:shadow-lg transition">
      <div className="aspect-[2/3] overflow-hidden">
        <img
          src={profileUrl}
          alt={person.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          loading="lazy"
        />
      </div>

      <div className="p-3 space-y-1">
        <h4 className="font-semibold text-sm line-clamp-2">
          {person.name}
        </h4>

        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
          {job}
        </p>
      </div>
    </div>
  );
}

export default CastSection;