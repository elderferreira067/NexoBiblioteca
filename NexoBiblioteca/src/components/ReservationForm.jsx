import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function ReservationForm({ onReserve }) {
  const [email, setEmail] = useState('')

  // função executada quando o formulario é enviado
  function handleSubmit(event) {

    event.preventDefault()

    if (email.trim() === '') {
      return
    }

    onReserve(email) // envia o email para o componente principal

    setEmail('') // limpa o campo após envio
  }

  return (
    <Card>
      <CardContent className="space-y-4">
        <h2 className="text-lg font-bold">Reservar um livro</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Input
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <Button type="submit">Fazer reserva</Button>
        </form>
      </CardContent>
    </Card>
  )
}

// formulario de reserva por email