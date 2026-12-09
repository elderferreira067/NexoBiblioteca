import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function LoanPanel({ loans, onReturn }) {
  return (
    <Card>
      <CardContent className="space-y-4">
        <h2 className="text-lg font-bold">Meus empréstimos</h2>

        {loans.length === 0 ? (
          <p className="text-sm text-zinc-500">
            Você ainda não pegou nenhum livro emprestado.
          </p>
        ) : (
          loans.map((book) => (
            <div
              key={book.id}
              className="flex items-center justify-between gap-3 border-b pb-3"
            >
              <div>
                <p className="font-semibold">{book.title}</p>
                <p className="text-sm text-zinc-500">{book.author}</p>
              </div>

              <Button variant="outline" onClick={() => onReturn(book.id)}>
                Devolver
              </Button>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}

// mostra os livros emprestados e permite devolve-los