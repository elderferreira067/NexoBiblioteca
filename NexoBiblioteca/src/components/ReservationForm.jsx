import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function ReservationForm({ onReserve }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()

    const cleanEmail = email.trim()
    const atPosition = cleanEmail.indexOf('@')
    const dotPosition = cleanEmail.lastIndexOf('.')

    if (
      !cleanEmail ||
      atPosition <= 0 ||
      dotPosition <= atPosition + 1 ||
      dotPosition === cleanEmail.length - 1
    ) {
      setError('Digite um e-mail válido para continuar.')
      setSuccess(false)
      return
    }

    onReserve(cleanEmail)
    setError('')
    setSuccess(true)
    setEmail('')
  }

  return (
    <section className="rounded-2xl bg-zinc-950 p-6 text-white">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
        Fique por dentro
      </p>

      <h2 className="mt-2 text-xl font-black">
        Receba novidades da biblioteca
      </h2>

      <p className="mt-2 text-sm text-zinc-400">
        Informe seu e-mail para registrar seu interesse.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-5 flex flex-col gap-3 sm:flex-row"
      >
        <Input
          type="email"
          placeholder="seuemail@exemplo.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setError('')
            setSuccess(false)
          }}
          className="border-zinc-700 bg-zinc-900 text-white"
        />

        <Button type="submit" className="shrink-0">
          Cadastrar
        </Button>
      </form>

      {error && (
        <p className="mt-3 text-sm text-red-400">{error}</p>
      )}

      {success && (
        <p className="mt-3 text-sm text-emerald-400">
          Cadastro realizado com sucesso!
        </p>
      )}
    </section>
  )
}