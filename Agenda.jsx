import { useEffect, useState } from 'react'
import { supabase } from './supabase'

const CATEGORIAS = ['Entrega', 'Reunião', 'Pessoal', 'Prazo']
const CONTAS = [
  '',
  '@livingbyvivs',
  '@studywvivs6 (AstraAI)',
  '@itsvivs24 (Pazi)',
  '@byvivs8 (JobStep)',
]

function hojeISO() {
  return new Date().toISOString().slice(0, 10)
}

export default function Agenda() {
  const [eventos, setEventos] = useState([])
  const [loading, setLoading] = useState(true)
  const [filtroPeriodo, setFiltroPeriodo] = useState('Todos')
  const [filtroCategoria, setFiltroCategoria] = useState('Todas')

  const [titulo, setTitulo] = useState('')
  const [dataEvento, setDataEvento] = useState(hojeISO())
  const [hora, setHora] = useState('')
  const [categoria, setCategoria] = useState('Entrega')
  const [conta, setConta] = useState('')
  const [notas, setNotas] = useState('')
  const [salvando, setSalvando] = useState(false)

  async function carregar() {
    setLoading(true)
    const { data, error } = await supabase
      .from('agenda')
      .select('*')
      .order('data_evento', { ascending: true })
      .order('hora', { ascending: true })

    if (!error && data) setEventos(data)
    setLoading(false)
  }

  useEffect(() => {
    carregar()
  }, [])

  async function adicionar(e) {
    e.preventDefault()
    if (!titulo.trim() || !dataEvento) return
    setSalvando(true)

    const { data: userData } = await supabase.auth.getUser()
    const userId = userData?.user?.id

    const { data, error } = await supabase
      .from('agenda')
      .insert([
        {
          user_id: userId,
          titulo: titulo.trim(),
          data_evento: dataEvento,
          hora: hora.trim(),
          categoria,
          conta,
          notas: notas.trim(),
        },
      ])
      .select()
      .single()

    if (!error && data) {
      setEventos((prev) => [...prev, data])
      setTitulo('')
      setHora('')
      setNotas('')
    }
    setSalvando(false)
  }

  async function toggleConcluido(ev) {
    const novo = !ev.concluido
    const { error } = await supabase
      .from('agenda')
      .update({ concluido: novo })
      .eq('id', ev.id)

    if (!error) {
      setEventos((prev) =>
        prev.map((item) => (item.id === ev.id ? { ...item, concluido: novo } : item))
      )
    }
  }

  async function excluir(id) {
    const { error } = await supabase.from('agenda').delete().eq('id', id)
    if (!error) {
      setEventos((prev) => prev.filter((item) => item.id !== id))
    }
  }

  const hoje = hojeISO()
  const filtrados = eventos.filter((ev) => {
    const bateCat = filtroCategoria === 'Todas' || ev.categoria === filtroCategoria
    if (!bateCat) return false
    if (filtroPeriodo === 'Hoje') return ev.data_evento === hoje && !ev.concluido
    if (filtroPeriodo === 'Próximos') return ev.data_evento >= hoje && !ev.concluido
    if (filtroPeriodo === 'Concluídos') return ev.concluido
    return true
  })

  return (
    <div className="space-y-6">
      <form
        onSubmit={adicionar}
        className="rounded-2xl border border-[#E5DBD0] bg-[#EFE9E1] p-5 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="Compromisso, entrega ou reunião..."
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            className="md:col-span-2 rounded-xl border border-[#D8CBB9] bg-[#F7F3EE] px-4 py-2.5 text-sm text-[#4A3426] placeholder-[#9B8778] focus:outline-none focus:border-[#4A3426]"
          />
          <input
            type="date"
            value={dataEvento}
            onChange={(e) => setDataEvento(e.target.value)}
            className="rounded-xl border border-[#D8CBB9] bg-[#F7F3EE] px-3 py-2.5 text-sm text-[#4A3426] focus:outline-none focus:border-[#4A3426]"
          />
          <input
            type="text"
            placeholder="Hora (ex: 15:00)"
            value={hora}
            onChange={(e) => setHora(e.target.value)}
            className="rounded-xl border border-[#D8CBB9] bg-[#F7F3EE] px-3 py-2.5 text-sm text-[#4A3426] placeholder-[#9B8778] focus:outline-none focus:border-[#4A3426]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className="rounded-xl border border-[#D8CBB9] bg-[#F7F3EE] px-3 py-2.5 text-sm text-[#4A3426] focus:outline-none"
          >
            {CATEGORIAS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            value={conta}
            onChange={(e) => setConta(e.target.value)}
            className="rounded-xl border border-[#D8CBB9] bg-[#F7F3EE] px-3 py-2.5 text-sm text-[#4A3426] focus:outline-none"
          >
            {CONTAS.map((c) => (
              <option key={c || 'nenhuma'} value={c}>
                {c || 'Sem conta vinculada'}
              </option>
            ))}
          </select>

          <button
            type="submit"
            disabled={salvando}
            className="rounded-xl bg-[#4A3426] px-5 py-2.5 text-sm font-medium text-[#F7F3EE] hover:bg-[#3A281D] transition disabled:opacity-60"
          >
            {salvando ? 'Salvando...' : '+ Adicionar compromisso'}
          </button>
        </div>

        <textarea
          rows={2}
          placeholder="Observações, link de call ou checklist rápido (opcional)..."
          value={notas}
          onChange={(e) => setNotas(e.target.value)}
          className="w-full rounded-xl border border-[#D8CBB9] bg-[#F7F3EE] px-4 py-2.5 text-sm text-[#4A3426] placeholder-[#9B8778] focus:outline-none focus:border-[#4A3426]"
        />
      </form>

      <div className="space-y-2.5">
        <div className="flex flex-wrap gap-2">
          {['Todos', 'Hoje', 'Próximos', 'Concluídos'].map((p) => (
            <button
              key={p}
              onClick={() => setFiltroPeriodo(p)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                filtroPeriodo === p
                  ? 'bg-[#4A3426] text-[#F7F3EE]'
                  : 'bg-[#EFE9E1] text-[#6B5344] hover:bg-[#E5DBD0]'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {['Todas', ...CATEGORIAS].map((c) => (
            <button
              key={c}
              onClick={() => setFiltroCategoria(c)}
              className={`rounded-full px-3.5 py-1 text-xs font-medium border transition ${
                filtroCategoria === c
                  ? 'border-[#9C6F50] bg-[#9C6F50] text-[#F7F3EE]'
                  : 'border-[#D8CBB9] bg-[#F7F3EE] text-[#6B5344] hover:bg-[#EFE9E1]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p className="text-sm text-[#8A7363]">Carregando agenda...</p>
      ) : filtrados.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D8CBB9] bg-[#EFE9E1]/60 p-8 text-center text-sm text-[#8A7363]">
          Nenhum compromisso nesse filtro.
        </div>
      ) : (
        <div className="space-y-3">
          {filtrados.map((ev) => (
            <div
              key={ev.id}
              className={`rounded-2xl border border-[#E5DBD0] bg-[#EFE9E1] p-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between ${
                ev.concluido ? 'opacity-65' : ''
              }`}
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[#4A3428]">
                    {ev.data_evento}
                    {ev.hora ? ` • ${ev.hora}` : ''}
                  </span>
                  <span className="rounded-full bg-[#F7F3EE] px-2.5 py-0.5 text-[11px] font-medium text-[#6B5344]">
                    {ev.categoria}
                  </span>
                  {ev.conta && (
                    <span className="font-medium text-[#9C6F50]">{ev.conta}</span>
                  )}
                </div>
                <h3
                  className={`text-base font-medium text-[#3D2A1D] ${
                    ev.concluido ? 'line-through' : ''
                  }`}
                >
                  {ev.titulo}
                </h3>
                {ev.notas && (
                  <p className="text-sm text-[#6B5344] whitespace-pre-line">{ev.notas}</p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => toggleConcluido(ev)}
                  className="rounded-lg border border-[#D8CBB9] bg-[#F7F3EE] px-3 py-1.5 text-xs text-[#4A3426] hover:bg-[#E5DBD0] transition"
                >
                  {ev.concluido ? 'Reabrir' : 'Concluir'}
                </button>
                <button
                  onClick={() => excluir(ev.id)}
                  className="rounded-lg px-2.5 py-1.5 text-xs text-[#8A4F42] hover:bg-[#E8D8D2] transition"
                >
                  Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
