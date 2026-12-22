import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import CommandBar from './CommandBar.jsx'
import Login from './Login.jsx'
import Conteudo from './Conteudo.jsx'
import Agenda from './Agenda.jsx'

const tabs = [
  { id: 'conteudo', label: 'Conteúdo', short: 'Conteúdo', icon: 'M4 20h4L19 9l-4-4L4 16v4z' },
  { id: 'agenda', label: 'Agenda', short: 'Agenda', icon: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4' },
  { id: 'saude', label: 'Saúde', short: 'Saúde', icon: 'M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z' },
  { id: 'financas', label: 'Metas & Finanças', short: 'Finanças', icon: 'M5 20V11M12 20V4M19 20v-6' },
  { id: 'casa', label: 'Casa & Mercado', short: 'Casa', icon: 'M4 11l8-7 8 7M6 10v10h12V10' },
]

function Accounts() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)
  useEffect(() => {
    Promise.all([
      supabase.from('accounts').select('*').order('bank').order('name'),
      supabase.from('income_apps').select('*').order('name'),
    ]).then(([a, i]) => (a.error || i.error ? setError(true) : setData({ accounts: a.data, apps: i.data })))
  }, [])
  if (error) return <p>Não consegui ler o banco. Confira se o schema.sql foi executado e recarregue.</p>
  if (!data) return <p>Carregando…</p>
  const money = (v, currency) => new Intl.NumberFormat('pt-PT', { style: 'currency', currency }).format(v)
  return (
    <div className="space-y-4">
      <ul className="divide-y divide-borda rounded-2xl border border-borda bg-bege px-5">
        {data.accounts.map((a) => (
          <li key={a.id} className="flex justify-between gap-4 py-3">
            <span>{a.name} <span className="block text-sm text-caramelo">{a.bank}</span></span>
            <span className="tabular-nums">{money(a.balance, a.currency)}</span>
          </li>
        ))}
      </ul>
      <p>Apps que me pagam: {data.apps.map((a) => a.name).join(', ') || 'nenhum ainda'}</p>
    </div>
  )
}

export default function App() {
  const [session, setSession] = useState(undefined)
  const [tab, setTab] = useState('conteudo')
  useEffect(() => {
    if (!supabase) return
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  if (!supabase) return <p className="p-6">Falta configurar VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY na Vercel (ou no arquivo .env) e publicar de novo.</p>
  if (session === undefined) return <p className="p-6">Carregando…</p>
  if (!session) return <Login />

  const current = tabs.find((t) => t.id === tab)
  return (
    <div className="min-h-screen md:pl-60">
      <nav aria-label="Abas" className="fixed inset-x-0 bottom-0 z-10 flex border-t border-borda bg-bege pb-[env(safe-area-inset-bottom)] md:inset-y-0 md:right-auto md:w-60 md:flex-col md:gap-1 md:border-r md:border-t-0 md:p-4">
        <p className="hidden px-3 py-4 font-titulo text-2xl md:block">Central Vivs</p>
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} aria-current={tab === t.id ? 'page' : undefined}
            className={`flex flex-1 flex-col items-center gap-1 py-2 text-xs font-medium md:flex-none md:flex-row md:gap-3 md:rounded-lg md:px-3 md:py-3 md:text-base ${tab === t.id ? 'bg-cafe text-creme' : ''}`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d={t.icon} /></svg>
            <span className="md:hidden">{t.short}</span><span className="hidden md:inline">{t.label}</span>
          </button>
        ))}
        <button onClick={() => supabase.auth.signOut()} className="mt-auto hidden px-3 py-2 text-left text-sm md:block">Sair</button>
      </nav>
      <div className="mx-auto max-w-3xl px-4 pb-28 pt-[calc(1rem+env(safe-area-inset-top))] md:px-8 md:pb-10">
        <CommandBar />
        <main className="mt-8">
          <h1 className="mb-5 font-titulo text-4xl">{current.label}</h1>
          {tab === 'conteudo' ? (
            <Conteudo />
          ) : tab === 'financas' ? (
            <Accounts />
          ) : (
            <p className="rounded-2xl border border-dashed border-borda bg-bege p-8">Esta aba está pronta para receber as funções da próxima fase.</p>
          )}
          <button onClick={() => supabase.auth.signOut()} className="mt-8 text-sm underline md:hidden">Sair</button>
        </main>
      </div>
    </div>
  )
}
