export default function FilterBar({
  genres,
  activeGenre,
  onGenreChange,
}) {
  return (
    <section className="space-y-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
          Catálogo
        </p>
        <h2 className="text-xl font-black">Explore por categoria</h2>
      </div>

      <div className="flex flex-wrap gap-2">
        {genres.map((genre) => (
          <button
            key={genre}
            type="button"
            onClick={() => onGenreChange(genre)}
            aria-pressed={activeGenre === genre}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              activeGenre === genre
                ? 'border-orange-500 bg-orange-500 text-white'
                : 'border-zinc-200 bg-white text-zinc-600 hover:border-orange-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {genre}
          </button>
        ))}
      </div>
    </section>
  )
}