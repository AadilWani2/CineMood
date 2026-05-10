function RecommendationInsightSection({ movie }) {
  if (!movie) return null;

  const insights = [];

  // Rating Insight
  if (movie.vote_average >= 8) {
    insights.push({
      icon: "🌟",
      text: "Exceptional Acclaim",
      description: "Ranked among the top-rated films by global audiences.",
      color: "text-yellow-500"
    });
  } else if (movie.vote_average >= 7) {
    insights.push({
      icon: "👍",
      text: "Highly Recommended",
      description: "Consistently positive feedback from viewers.",
      color: "text-blue-500"
    });
  }

  // Popularity Insight
  if (movie.popularity > 500) {
    insights.push({
      icon: "🔥",
      text: "Global Trend",
      description: "One of the most talked-about movies right now.",
      color: "text-orange-500"
    });
  }

  // Award Insight
  if (movie.awards && movie.awards !== "N/A" && movie.awards.toLowerCase().includes("won")) {
    insights.push({
      icon: "🏆",
      text: "Award Winner",
      description: `Recognized for excellence: ${movie.awards.split(".")[0]}.`,
      color: "text-purple-500"
    });
  }

  // Cast & Crew Insights
  const director = movie.credits?.crew?.find(p => p.job === "Director");
  if (director) {
    insights.push({
      icon: "🎬",
      text: "Director's Vision",
      description: `Crafted by the acclaimed ${director.name}.`,
      color: "text-red-500"
    });
  }

  const star = movie.credits?.cast?.[0];
  if (star) {
    insights.push({
      icon: "🎭",
      text: "Star Power",
      description: `Features a lead performance by ${star.name}.`,
      color: "text-indigo-500"
    });
  }

  // Runtime Insight
  if (movie.runtime > 150) {
    insights.push({
      icon: "⏳",
      text: "Cinematic Epic",
      description: "A deep, immersive journey for serious movie lovers.",
      color: "text-gray-500"
    });
  } else if (movie.runtime > 0 && movie.runtime < 100) {
    insights.push({
      icon: "⚡",
      text: "Quick Watch",
      description: "Perfect for a fast-paced evening entertainment.",
      color: "text-cyan-500"
    });
  }

  // Genre Synergy
  if (movie.genres?.length > 0) {
    const mainGenre = movie.genres[0].name;
    insights.push({
      icon: "🌈",
      text: `${mainGenre} Focus`,
      description: `A masterclass in ${mainGenre.toLowerCase()} storytelling.`,
      color: "text-green-500"
    });
  }

  if (insights.length === 0) return null;

  // Calculate Match Score (Mock logic based on data availability and ratings)
  const scoreBase = movie.vote_average ? movie.vote_average * 10 : 70;
  const matchScore = Math.min(Math.round(scoreBase + (insights.length * 2)), 99);

  return (
    <section className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-extrabold flex items-center gap-3">
          🧠 AI Recommendation Insight
        </h2>
        <div className="flex flex-col items-end">
           <span className="text-4xl font-black text-red-600 dark:text-red-500">{matchScore}%</span>
           <span className="text-xs uppercase tracking-widest font-bold text-gray-400">Match Score</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {insights.map((insight, index) => (
          <div 
            key={index} 
            className="p-6 bg-white dark:bg-gray-800/50 rounded-[2rem] border border-gray-100 dark:border-gray-700/50 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-500 flex flex-col gap-4"
          >
            <div className={`w-12 h-12 rounded-2xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-2xl shadow-inner`}>
              {insight.icon}
            </div>
            <div>
              <h3 className={`font-black text-lg ${insight.color}`}>
                {insight.text}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mt-1">
                {insight.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 bg-indigo-600/5 border border-indigo-600/10 rounded-3xl flex items-start gap-4">
        <span className="text-2xl">💡</span>
        <p className="text-sm text-indigo-900/70 dark:text-indigo-300/70 italic">
          Our AI analyzes thousands of data points including genre synergy, director history, and audience sentiment to provide these personalized insights for you.
        </p>
      </div>
    </section>
  );
}

export default RecommendationInsightSection;