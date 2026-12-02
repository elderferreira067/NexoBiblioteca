import BookCard from './BookCard'

export default function BookGrid({ books, loans, onBorrow }) {
  if (books.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500 dark:border-zinc-700">
        Nenhum livro encontrado. Tente outra busca ou categoria.
      </p>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          loans={loans}
          onBorrow={onBorrow}
        />
      ))}
    </div>
  )
}