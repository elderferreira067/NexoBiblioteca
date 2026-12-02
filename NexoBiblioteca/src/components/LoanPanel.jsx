import { Button } from '@/components/ui/button'

export default function LoanPanel({ loans, onReturn }) {
  return (
    <section className="space-y-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
          Sua conta
        </p>

        <h2 className="text-xl font-black">
          Meus empréstimos
        </h2>
      </div>

      {loans.length === 0 ? (
        <p className="rounded-xl bg-zinc-100 p-5 text-sm text-zinc-500 dark:bg-zinc-900">
          Você ainda não possui livros emprestados.
        </p>
      ) : (
        <div className="space-y-3">
          {loans.map((book) => (
            <div
              key={book.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="font-bold">{book.title}</h3>
                <p className="text-sm text-zinc-500">{book.author}</p>
              </div>

              <Button
                variant="outline"
                onClick={() => onReturn(book.id)}
              >
                Devolver
              </Button>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}