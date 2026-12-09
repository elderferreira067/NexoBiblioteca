import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function BookCard({ book, loans, onBorrow }) {
  const [checking, setChecking] = useState(false) // indica se a consulta de disponibilidade está acontecendo
  const [availability, setAvailability] = useState('') // armazena o resultado da consulta de disponibilidade

  // Verifica se o livro já foi emprestado
  const isLoaned = loans.some((loan) => loan.id === book.id)

  // Consulta a disponibilidade do livro
  function checkAvailability() {
    setChecking(true)
    setAvailability('')

    // cria uma Promise para simular uma consulta assincrona
    new Promise((resolve) => {
      setTimeout(() => {
        // aguarda antes de retornar o resultado
        resolve(book.available && !isLoaned)
      }, 900)
    }).then((result) => {
      // exibe o resultado da consulta
      if (result) {
        setAvailability('Disponível para empréstimo')
      } else {
        setAvailability('Indisponível no momento')
      }

      // finaliza o estado de carregamento
      setChecking(false)
    })
  }

  return (
    <Card className="group overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg">
      <CardContent className="space-y-4">

        <div className="flex h-40 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-950 text-6xl">
          📚
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase text-orange-500">
            {book.genre}
          </span>

          <h3 className="line-clamp-2 min-h-12 font-bold">
            {book.title}
          </h3>

          <p className="text-sm text-zinc-500">
            {book.author}
          </p>

          <p className="text-xs text-zinc-400">
            {book.pages} páginas
          </p>
        </div>

        <span className="text-xs font-bold">
          {isLoaned
            ? 'Emprestado por você'
            : book.available
              ? 'Disponível'
              : 'Indisponível'}
        </span>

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

// mostra as informações de cada livro e suas ações