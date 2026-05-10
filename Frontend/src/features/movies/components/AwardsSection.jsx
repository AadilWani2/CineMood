function AwardsSection({ awards }) {
  if (!awards || awards === "N/A") {
    return null;
  }

  return (
    <section className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-2xl shadow p-6 space-y-3">
      <h2 className="text-2xl font-bold flex items-center gap-2">
        🏆 Awards & Recognition
      </h2>

      <p className="text-lg leading-relaxed">
        {awards}
      </p>
    </section>
  );
}

export default AwardsSection;