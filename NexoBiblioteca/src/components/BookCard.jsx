import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function BookCard({ book, loans, onBorrow }) {
  const [checking, setChecking] = useState(false)
  const [availability, setAvailability] = useState(null)

  const isLoaned = loans.some((loan) => loan.id === book.id)

  function checkAvailability() {
    setChecking(true)
    setAvailability(null)

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(book.available && !isLoaned)
      }, 900)
    }).then((result) => {
      setAvailability(
        result ? 'Disponível para empréstimo' : 'Indisponível no momento',
      )
      setChecking(false)
    })
  }

  return (
    <Card className="group overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg">
      <CardContent className="space-y-4">
        <div className="flex h-40 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-950 text-6xl transition group-hover:from-orange-500 group-hover:to-orange-700">
          <span className="drop-shadow-lg">📚</span>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-500">
            {book.genre}
          </span>

          <h3 className="line-clamp-2 min-h-12 font-bold">{book.title}</h3>

          <p className="text-sm text-zinc-500">{book.author}</p>
          <p className="text-xs text-zinc-400">{book.pages} páginas</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              book.available && !isLoaned
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
            }`}
          >
            {isLoaned
              ? 'Emprestado por você'
              : book.available
                ? 'Disponível'
                : 'Indisponível'}
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <Button
            className="w-full"
            disabled={!book.available || isLoaned}
            onClick={() => onBorrow(book)}
          >
            {isLoaned ? 'Já emprestado' : 'Pegar emprestado'}
          </Button>

          <Button
            variant="outline"
            className="w-full"
            disabled={checking}
            onClick={checkAvailability}
          >
            {checking ? 'Consultando...' : 'Consultar disponibilidade'}
          </Button>
        </div>

        {availability && (
          <p className="text-center text-xs font-semibold text-zinc-500">
            {availability}
          </p>
        )}
      </CardContent>
    </Card>
  )
}