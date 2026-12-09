import { genres } from '@/data/books'

export default function FilterBar({ activeGenre, onGenreChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {genres.map((genre) => (
        <button
          key={genre}
          onClick={() => onGenreChange(genre)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            activeGenre === genre
              ? 'bg-orange-500 text-white'
              : 'bg-zinc-200 text-zinc-700 hover:bg-orange-100'
          }`}
        >
          {genre}
        </button>
      ))}
    </div>
  )
}

// filtros de livros