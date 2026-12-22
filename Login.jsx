import { useState } from 'react'
import { supabase } from './supabase'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  async function submit(e) {
    e.preventDefault()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError('Não foi possível entrar. Confira e-mail, senha e conexão.')
  }
  const field = 'w-full rounded-lg border border-borda bg-creme px-4 py-3'
  return (
    <main className="grid min-h-screen place-items-center p-6">
      <form onSubmit={submit} className="w-full max-w-sm space-y-3 rounded-2xl border border-borda bg-bege p-6">
        <h1 className="font-titulo text-3xl">Central Vivs</h1>
        <input className={field} type="email" required placeholder="E-mail" aria-label="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className={field} type="password" required placeholder="Senha" aria-label="Senha" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="w-full rounded-lg bg-cafe py-3 font-semibold text-creme">Entrar</button>
        {error && <p role="alert" className="text-sm">{error}</p>}
      </form>
    </main>
  )
}
