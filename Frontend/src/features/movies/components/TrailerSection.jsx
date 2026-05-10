function TrailerSection({ trailer }) {
  if (!trailer?.key) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Trailer</h2>

      <div className="aspect-video rounded-xl overflow-hidden shadow">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${trailer.key}`}
          title={trailer.name}
          allowFullScreen
        />
      </div>
    </section>
  );
}

export default TrailerSection;