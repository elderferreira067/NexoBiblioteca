import BookCard from './BookCard'

export default function BookGrid({ books, loans, onBorrow }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {books.length === 0 ? (
        <p className="col-span-full text-center text-zinc-500">
          Nenhum livro encontrado.
        </p>
      ) : (
        books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            loans={loans}
            onBorrow={onBorrow}
          />
        ))
      )}
    </div>
  )
}

// organiza e exibe os cartões de livros