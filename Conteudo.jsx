import { useEffect, useState } from 'react'
import { supabase } from './supabase'

import { useEffect, useState } from 'react'
import { supabase } from './supabase'

const STATUS_OPCOES = ['Ideia', 'Roteiro', 'Gravar', 'Editar', 'Postado']
const PLATAFORMAS = ['TikTok', 'Instagram', 'YouTube', 'UGC']
const CONTAS = [
  '@livingbyvivs',
  '@studywvivs6 (AstraAI)',
  '@itsvivs24 (Pazi)',
  '@byvivs8 (JobStep)',
]

const STATUS_ESTILO = {
  Ideia: 'bg-[#EDE6DC] text-[#5C4332]',
  Roteiro: 'bg-[#E6DACB] text-[#5C4332]',
  Gravar: 'bg-[#D9C4B0] text-[#4A3426]',
  Editar: 'bg-[#CBB097] text-[#3D2A1D]',
  Postado: 'bg-[#4A3426] text-[#F7F3EE]',
}

export default function Conteudo() {
  const [itens, setItens] = useState([])
  const [loading, setLoading] = useState(true)
  const [filtro, setFiltro] = useState('Todos')

  const [titulo, setTitulo] = useState('')
  const [plataforma, setPlataforma] = useState('TikTok')
  const [conta, setConta] = useState(CONTAS[0])
  const [status, setStatus] = useState('Ideia')
  const [notas, setNotas] = useState('')
  const [salvando, setSalvando] = useState(false)

  async function carregarConteudos() {
    setLoading(true)
    const { data, error } = await supabase
      .from('conteudos')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error && data) setItens(data)
    setLoading(false)
  }

  useEffect(() => {
    carregarConteudos()
  }, [])

  async function adicionar(e) {
    e.preventDefault()
    if (!titulo.trim()) return
    setSalvando(true)

    const { data: userData } = await supabase.auth.getUser()
    const userId = userData?.user?.id

    const { data, error } = await supabase
      .from('conteudos')
      .insert([
        {
          titulo: titulo.trim(),
          plataforma,
          conta,
          status,
          notas: notas.trim(),
          user_id: userId,
        },
      ])
      .select()
      .single()

    if (!error && data) {
      setItens((prev) => [data, ...prev])
      setTitulo('')
      setNotas('')
      setStatus('Ideia')
    }
    setSalvando(false)
  }

  async function mudarStatus(id, novoStatus) {
    const { error } = await supabase
      .from('conteudos')
      .update({ status: novoStatus })
      .eq('id', id)

    if (!error) {
      setItens((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: novoStatus } : item))
      )
    }
  }

  async function excluir(id) {
    const { error } = await supabase.from('conteudos').delete().eq('id', id)
    if (!error) {
      setItens((prev) => prev.filter((item) => item.id !== id))
    }
  }

  const filtrados =
    filtro === 'Todos' ? itens : itens.filter((item) => item.status === filtro)

  return (
    <div className="space-y-6">
      {/* Formulário de nova ideia */}
      <form
        onSubmit={adicionar}
        className="rounded-2xl border border-[#E5DBD0] bg-[#EFE9E1] p-5 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="Título ou ideia do vídeo/post..."
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            className="md:col-span-2 rounded-xl border border-[#D8CBB9] bg-[#F7F3EE] px-4 py-2.5 text-sm text-[#4A3426] placeholder-[#9B8778] focus:outline-none focus:border-[#4A3426]"
          />
          <select
            value={plataforma}
            onChange={(e) => setPlataforma(e.target.value)}
            className="rounded-xl border border-[#D8CBB9] bg-[#F7F3EE] px-4 py-2.5 text-sm text-[#4A3426] focus:outline-none focus:border-[#4A3426]"
          >
            {PLATAFORMAS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          <select
            value={conta}
            onChange={(e) => setConta(e.target.value)}
            className="rounded-xl border border-[#D8CBB9] bg-[#F7F3EE] px-4 py-2.5 text-sm text-[#4A3426] focus:outline-none focus:border-[#4A3426]"
          >
            {CONTAS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <textarea
          rows={2}
          placeholder="Gancho, roteiro rápido ou briefing (opcional)..."
          value={notas}
          onChange={(e) => setNotas(e.target.value)}
          className="w-full rounded-xl border border-[#D8CBB9] bg-[#F7F3EE] px-4 py-2.5 text-sm text-[#4A3426] placeholder-[#9B8778] focus:outline-none focus:border-[#4A3426]"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-xl border border-[#D8CBB9] bg-[#F7F3EE] px-3 py-2 text-xs text-[#4A3426] focus:outline-none"
          >
            {STATUS_OPCOES.map((s) => (
              <option key={s} value={s}>Status: {s}</option>
            ))}
          </select>

          <button
            type="submit"
            disabled={salvando}
            className="rounded-xl bg-[#4A3426] px-5 py-2 text-sm font-medium text-[#F7F3EE] hover:bg-[#3A281D] transition disabled:opacity-60"
          >
            {salvando ? 'Salvando...' : '+ Adicionar ideia'}
          </button>
        </div>
      </form>

      {/* Filtros por status */}
      <div className="flex flex-wrap gap-2">
        {['Todos', ...STATUS_OPCOES].map((s) => (
          <button
            key={s}
            onClick={() => setFiltro(s)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
              filtro === s
                ? 'bg-[#4A3426] text-[#F7F3EE]'
                : 'bg-[#EFE9E1] text-[#6B5344] hover:bg-[#E5DBD0]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Lista de conteúdos */}
      {loading ? (
        <p className="text-sm text-[#8A7363]">Carregando conteúdos...</p>
      ) : filtrados.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D8CBB9] bg-[#EFE9E1]/60 p-8 text-center text-sm text-[#8A7363]">
          Nenhum conteúdo encontrado nesse status ainda.
        </div>
      ) : (
        <div className="space-y-3">
          {filtrados.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#E5DBD0] bg-[#EFE9E1] p-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium uppercase tracking-wide text-[#8A7363]">
                    {item.plataforma}
                  </span>
                  {item.conta && (
                    <span className="text-xs font-medium text-[#9C6F50]">
                      • {item.conta}
                    </span>
                  )}
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      STATUS_ESTILO[item.status] || 'bg-[#EDE6DC] text-[#5C4332]'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <h3 className="text-base font-medium text-[#3D2A1D]">{item.titulo}</h3>
                {item.notas && (
                  <p className="text-sm text-[#6B5344] whitespace-pre-line">{item.notas}</p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={item.status}
                  onChange={(e) => mudarStatus(item.id, e.target.value)}
                  className="rounded-lg border border-[#D8CBB9] bg-[#F7F3EE] px-2.5 py-1.5 text-xs text-[#4A3426] focus:outline-none"
                >
                  {STATUS_OPCOES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <button
                  onClick={() => excluir(item.id)}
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
}const PLATAFORMAS = ['TikTok', 'Instagram', 'YouTube', 'UGC']

const STATUS_ESTILO = {
  Ideia: 'bg-[#EDE6DC] text-[#5C4332]',
  Roteiro: 'bg-[#E6DACB] text-[#5C4332]',
  Gravar: 'bg-[#D9C4B0] text-[#4A3426]',
  Editar: 'bg-[#CBB097] text-[#3D2A1D]',
  Postado: 'bg-[#4A3426] text-[#F7F3EE]',
}

export default function Conteudo() {
  const [itens, setItens] = useState([])
  const [loading, setLoading] = useState(true)
  const [filtro, setFiltro] = useState('Todos')

  const [titulo, setTitulo] = useState('')
  const [plataforma, setPlataforma] = useState('TikTok')
  const [status, setStatus] = useState('Ideia')
  const [notas, setNotas] = useState('')
  const [salvando, setSalvando] = useState(false)

  async function carregarConteudos() {
    setLoading(true)
    const { data, error } = await supabase
      .from('conteudos')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error && data) setItens(data)
    setLoading(false)
  }

  useEffect(() => {
    carregarConteudos()
  }, [])

  async function adicionar(e) {
    e.preventDefault()
    if (!titulo.trim()) return
    setSalvando(true)

    const { data: userData } = await supabase.auth.getUser()
    const userId = userData?.user?.id

    const { data, error } = await supabase
      .from('conteudos')
      .insert([{ titulo: titulo.trim(), plataforma, status, notas: notas.trim(), user_id: userId }])
      .select()
      .single()

    if (!error && data) {
      setItens((prev) => [data, ...prev])
      setTitulo('')
      setNotas('')
      setStatus('Ideia')
    }
    setSalvando(false)
  }

  async function mudarStatus(id, novoStatus) {
    const { error } = await supabase
      .from('conteudos')
      .update({ status: novoStatus })
      .eq('id', id)

    if (!error) {
      setItens((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: novoStatus } : item))
      )
    }
  }

  async function excluir(id) {
    const { error } = await supabase.from('conteudos').delete().eq('id', id)
    if (!error) {
      setItens((prev) => prev.filter((item) => item.id !== id))
    }
  }

  const filtrados =
    filtro === 'Todos' ? itens : itens.filter((item) => item.status === filtro)

  return (
    <div className="space-y-6">
      {/* Formulário de nova ideia */}
      <form
        onSubmit={adicionar}
        className="rounded-2xl border border-[#E5DBD0] bg-[#EFE9E1] p-5 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="Título ou ideia do vídeo/post..."
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            className="md:col-span-2 rounded-xl border border-[#D8CBB9] bg-[#F7F3EE] px-4 py-2.5 text-sm text-[#4A3426] placeholder-[#9B8778] focus:outline-none focus:border-[#4A3426]"
          />
          <select
            value={plataforma}
            onChange={(e) => setPlataforma(e.target.value)}
            className="rounded-xl border border-[#D8CBB9] bg-[#F7F3EE] px-4 py-2.5 text-sm text-[#4A3426] focus:outline-none focus:border-[#4A3426]"
          >
            {PLATAFORMAS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <textarea
          rows={2}
          placeholder="Gancho, roteiro rápido ou referências (opcional)..."
          value={notas}
          onChange={(e) => setNotas(e.target.value)}
          className="w-full rounded-xl border border-[#D8CBB9] bg-[#F7F3EE] px-4 py-2.5 text-sm text-[#4A3426] placeholder-[#9B8778] focus:outline-none focus:border-[#4A3426]"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-xl border border-[#D8CBB9] bg-[#F7F3EE] px-3 py-2 text-xs text-[#4A3426] focus:outline-none"
          >
            {STATUS_OPCOES.map((s) => (
              <option key={s} value={s}>Status: {s}</option>
            ))}
          </select>

          <button
            type="submit"
            disabled={salvando}
            className="rounded-xl bg-[#4A3426] px-5 py-2 text-sm font-medium text-[#F7F3EE] hover:bg-[#3A281D] transition disabled:opacity-60"
          >
            {salvando ? 'Salvando...' : '+ Adicionar ideia'}
          </button>
        </div>
      </form>

      {/* Filtros por status */}
      <div className="flex flex-wrap gap-2">
        {['Todos', ...STATUS_OPCOES].map((s) => (
          <button
            key={s}
            onClick={() => setFiltro(s)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
              filtro === s
                ? 'bg-[#4A3426] text-[#F7F3EE]'
                : 'bg-[#EFE9E1] text-[#6B5344] hover:bg-[#E5DBD0]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Lista de conteúdos */}
      {loading ? (
        <p className="text-sm text-[#8A7363]">Carregando conteúdos...</p>
      ) : filtrados.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D8CBB9] bg-[#EFE9E1]/60 p-8 text-center text-sm text-[#8A7363]">
          Nenhum conteúdo encontrado nesse status ainda.
        </div>
      ) : (
        <div className="space-y-3">
          {filtrados.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#E5DBD0] bg-[#EFE9E1] p-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium uppercase tracking-wide text-[#8A7363]">
                    {item.plataforma}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      STATUS_ESTILO[item.status] || 'bg-[#EDE6DC] text-[#5C4332]'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <h3 className="text-base font-medium text-[#3D2A1D]">{item.titulo}</h3>
                {item.notas && (
                  <p className="text-sm text-[#6B5344] whitespace-pre-line">{item.notas}</p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={item.status}
                  onChange={(e) => mudarStatus(item.id, e.target.value)}
                  className="rounded-lg border border-[#D8CBB9] bg-[#F7F3EE] px-2.5 py-1.5 text-xs text-[#4A3426] focus:outline-none"
                >
                  {STATUS_OPCOES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <button
                  onClick={() => excluir(item.id)}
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
