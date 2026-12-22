import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import OrganizacaoSemanal from './OrganizacaoSemanal.jsx'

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
  const [filtroStatus, setFiltroStatus] = useState('Todos')
  const [filtroConta, setFiltroConta] = useState('Todas')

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

  const filtrados = itens.filter((item) => {
    const bateStatus = filtroStatus === 'Todos' || item.status === filtroStatus
    const bateConta = filtroConta === 'Todas' || item.conta === filtroConta
    return bateStatus && bateConta
  })

  return (
    <div className="space-y-6">
      {/* Formulário de nova ideia / roteiro / briefing */}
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

      {/* Filtros por status e por conta */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {['Todos', ...STATUS_OPCOES].map((s) => (
            <button
              key={s}
              onClick={() => setFiltroStatus(s)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                filtroStatus === s
                  ? 'bg-[#4A3426] text-[#F7F3EE]'
                  : 'bg-[#EFE9E1] text-[#6B5344] hover:bg-[#E5DBD0]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-[#8A7363] mr-1">Conta:</span>
          {['Todas', ...CONTAS].map((c) => (
            <button
              key={c}
              onClick={() => setFiltroConta(c)}
              className={`rounded-full px-3.5 py-1 text-xs font-medium border transition ${
                filtroConta === c
                  ? 'border-[#9C6F50] bg-[#9C6F50] text-[#F7F3EE]'
                  : 'border-[#D8CBB9] bg-[#F7F3EE] text-[#6B5344] hover:bg-[#EFE9E1]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de conteúdos / roteiros */}
      {loading ? (
        <p className="text-sm text-[#8A7363]">Carregando conteúdos...</p>
      ) : filtrados.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D8CBB9] bg-[#EFE9E1]/60 p-8 text-center text-sm text-[#8A7363]">
          Nenhum conteúdo encontrado para esse filtro ainda.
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

    import { useState } from 'react'

const DIAS = [
  { id: 'segunda', label: 'Segunda-feira' },
  { id: 'terca', label: 'Terça-feira' },
  { id: 'quarta', label: 'Quarta-feira' },
  { id: 'quinta', label: 'Quinta-feira' },
  { id: 'sexta', label: 'Sexta-feira' },
  { id: 'sabado', label: 'Sábado' },
  { id: 'domingo', label: 'Domingo' },
]

const CORES = {
  oliva: { bar: 'bg-[#6B7A5E]', badge: 'bg-[#6B7A5E] text-[#F7F3EE]' },
  caramelo: { bar: 'bg-[#9C6F50]', badge: 'bg-[#9C6F50] text-[#F7F3EE]' },
  cafe: { bar: 'bg-[#4A3428]', badge: 'bg-[#4A3428] text-[#F7F3EE]' },
  terracota: { bar: 'bg-[#C46D5E]', badge: 'bg-[#8F473B] text-[#F7F3EE]' },
  mostarda: { bar: 'bg-[#C99A3B]', badge: 'bg-[#7A5814] text-[#F7F3EE]' },
  ameixa: { bar: 'bg-[#8E5A7A]', badge: 'bg-[#6B3B58] text-[#F7F3EE]' },
}

const CARDS_INICIAIS = [
  // Segunda-feira (foco @livingbyvivs + Relicário)
  { id: 'seg-1', dia: 'segunda', horario: '', titulo: 'Aquecer contas - 30 min', tag: 'Rotina', cor: 'oliva', quantidade: '', feito: false },
  { id: 'seg-2', dia: 'segunda', horario: '11:00h', titulo: 'Planejamento de conteúdos Relicário', tag: 'Social Media', cor: 'ameixa', quantidade: '', feito: false },
  { id: 'seg-3', dia: 'segunda', horario: '12:00h', titulo: 'Entregar planejamento Relicário + marcar reunião semanal se necessário', tag: 'Social Media', cor: 'ameixa', quantidade: '', feito: false },
  { id: 'seg-4', dia: 'segunda', horario: '12:30h - 14:00h', titulo: 'Almoço', tag: 'Pausa', cor: 'mostarda', quantidade: '', feito: false },
  { id: 'seg-5', dia: 'segunda', horario: '', titulo: 'Prospecção + organização de ideias - @livingbyvivs', tag: 'Social Media', cor: 'ameixa', quantidade: '', feito: false },
  { id: 'seg-6', dia: 'segunda', horario: '14:00h - 16:00h', titulo: 'Gravação - @livingbyvivs', tag: 'Social Media', cor: 'terracota', quantidade: '3 a 4 vídeos', feito: false },
  { id: 'seg-7', dia: 'segunda', horario: '14:00h - 16:00h', titulo: 'Editar - @livingbyvivs', tag: 'Social Media', cor: 'mostarda', quantidade: '3 a 4 vídeos', feito: false },
  { id: 'seg-8', dia: 'segunda', horario: '16:30h', titulo: 'Produzir carrosséis design - @livingbyvivs', tag: 'Social Media', cor: 'ameixa', quantidade: 'Carrosséis', feito: false },
  { id: 'seg-9', dia: 'segunda', horario: '17:00h', titulo: 'Programar conteúdos - @livingbyvivs', tag: 'Social Media', cor: 'caramelo', quantidade: '', feito: false },
  { id: 'seg-10', dia: 'segunda', horario: '17:30h', titulo: 'Reunião Social Media', tag: 'Social Media', cor: 'cafe', quantidade: '', feito: false },
  { id: 'seg-11', dia: 'segunda', horario: '', titulo: 'Weekly Vlog - YouTube (Gravar)', tag: 'YouTube', cor: 'terracota', quantidade: '1 vlog', feito: false },

  // Terça-feira (@studywvivs6 - AstraAI)
  { id: 'ter-1', dia: 'terca', horario: '', titulo: 'Aquecer contas - 30 min', tag: 'Rotina', cor: 'oliva', quantidade: '', feito: false },
  { id: 'ter-2', dia: 'terca', horario: '12:30h - 14:00h', titulo: 'Almoço', tag: 'Pausa', cor: 'mostarda', quantidade: '', feito: false },
  { id: 'ter-3', dia: 'terca', horario: '', titulo: 'Weekly Vlog - YouTube (Gravar)', tag: 'YouTube', cor: 'terracota', quantidade: '1 vlog', feito: false },
  { id: 'ter-4', dia: 'terca', horario: '14:30h - 15:30h', titulo: 'Gravação AstraAI — Terça, Quarta, Quinta, Sexta, Sábado, Domingo e Segunda (brief liberado segunda; restante opcional, gravar na ordem)', tag: 'UGC Tech', cor: 'caramelo', quantidade: '', feito: false },
  { id: 'ter-5', dia: 'terca', horario: '14:00h - 16:00h', titulo: 'Edição AstraAI', tag: 'UGC Tech', cor: 'mostarda', quantidade: '', feito: false },
  { id: 'ter-6', dia: 'terca', horario: '17:30h', titulo: 'Programar AstraAI', tag: 'UGC Tech', cor: 'caramelo', quantidade: '', feito: false },

  // Quarta-feira (@itsvivs24 - Pazi)
  { id: 'qua-1', dia: 'quarta', horario: '', titulo: 'Aquecer contas - 30 min', tag: 'Rotina', cor: 'oliva', quantidade: '', feito: false },
  { id: 'qua-2', dia: 'quarta', horario: '12:30h - 14:00h', titulo: 'Almoço', tag: 'Pausa', cor: 'mostarda', quantidade: '', feito: false },
  { id: 'qua-3', dia: 'quarta', horario: '', titulo: 'Weekly Vlog - YouTube (Gravar)', tag: 'YouTube', cor: 'terracota', quantidade: '1 vlog', feito: false },
  { id: 'qua-4', dia: 'quarta', horario: '16:30h - 17:30h', titulo: 'Gravação Pazi — Segunda, Terça, Quarta, Quinta, Sexta, Sábado, Domingo e Segunda (opcionais)', tag: 'UGC Tech', cor: 'caramelo', quantidade: '2 vídeos/dia', feito: false },
  { id: 'qua-5', dia: 'quarta', horario: '17:30h - 18:30h', titulo: 'Edição Pazi', tag: 'UGC Tech', cor: 'mostarda', quantidade: '', feito: false },
  { id: 'qua-6', dia: 'quarta', horario: '18:00h', titulo: 'Programar Pazi', tag: 'UGC Tech', cor: 'caramelo', quantidade: '', feito: false },

  // Quinta-feira (@byvivs8 - JobStep)
  { id: 'qui-1', dia: 'quinta', horario: '', titulo: 'Aquecer contas - 30 min', tag: 'Rotina', cor: 'oliva', quantidade: '', feito: false },
  { id: 'qui-2', dia: 'quinta', horario: '12:30h - 14:00h', titulo: 'Almoço', tag: 'Pausa', cor: 'mostarda', quantidade: '', feito: false },
  { id: 'qui-3', dia: 'quinta', horario: '', titulo: 'Weekly Vlog - YouTube (Gravar)', tag: 'YouTube', cor: 'terracota', quantidade: '', feito: false },
  { id: 'qui-4', dia: 'quinta', horario: '16:30h - 17:30h', titulo: 'Gravação JobStep — Segunda, Terça, Quarta, Quinta, Sexta, Sábado e Domingo', tag: 'UGC Tech', cor: 'caramelo', quantidade: '', feito: false },
  { id: 'qui-5', dia: 'quinta', horario: '16:00h - 17:30h', titulo: 'Edição JobStep', tag: 'UGC Tech', cor: 'mostarda', quantidade: '', feito: false },
  { id: 'qui-6', dia: 'quinta', horario: '18:00h', titulo: 'Programar JobStep', tag: 'UGC Tech', cor: 'caramelo', quantidade: '', feito: false },

  // Sexta-feira
  { id: 'sex-1', dia: 'sexta', horario: '', titulo: 'Aquecer contas - 30 min', tag: 'Rotina', cor: 'oliva', quantidade: '', feito: false },
  { id: 'sex-2', dia: 'sexta', horario: '12:30h - 14:00h', titulo: 'Almoço', tag: 'Pausa', cor: 'mostarda', quantidade: '', feito: false },
  { id: 'sex-3', dia: 'sexta', horario: '', titulo: 'Weekly Vlog - YouTube (Gravar)', tag: 'YouTube', cor: 'terracota', quantidade: '', feito: false },

  // Sábado
  { id: 'sab-1', dia: 'sabado', horario: '', titulo: 'Aquecer contas - 30 min', tag: 'Rotina', cor: 'oliva', quantidade: '', feito: false },
  { id: 'sab-2', dia: 'sabado', horario: '12:30h - 14:00h', titulo: 'Almoço', tag: 'Pausa', cor: 'mostarda', quantidade: '', feito: false },
  { id: 'sab-3', dia: 'sabado', horario: '', titulo: 'Produção UGC Tech / Social Media', tag: 'UGC Tech', cor: 'caramelo', quantidade: '', feito: false },

  // Domingo
  { id: 'dom-1', dia: 'domingo', horario: '', titulo: 'Descanso / revisão da semana', tag: 'Rotina', cor: 'oliva', quantidade: '', feito: false },
]

export default function OrganizacaoSemanal() {
  const [cards, setCards] = useState(CARDS_INICIAIS)
  const [diaAtivoForm, setDiaAtivoForm] = useState(null)
  const [filtroTag, setFiltroTag] = useState('Todas')

  const [titulo, setTitulo] = useState('')
  const [horario, setHorario] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [tag, setTag] = useState('Social Media')
  const [cor, setCor] = useState('caramelo')

  function adicionarCard(e, dia) {
    e.preventDefault()
    if (!titulo.trim()) return

    setCards((prev) => [
      ...prev,
      {
        id: `card-${Date.now()}`,
        dia,
        titulo: titulo.trim(),
        horario: horario.trim(),
        quantidade: quantidade.trim(),
        tag,
        cor,
        feito: false,
      },
    ])

    setTitulo('')
    setHorario('')
    setQuantidade('')
    setDiaAtivoForm(null)
  }

  function toggleFeito(id) {
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, feito: !c.feito } : c))
    )
  }

  function excluirCard(id) {
    setCards((prev) => prev.filter((c) => c.id !== id))
  }

  const tagsDisponiveis = ['Todas', 'Social Media', 'UGC Tech', 'YouTube', 'Rotina', 'Pausa']

  return (
    <section className="mt-10 space-y-4 border-t border-[#E5DBD0] pt-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-[#9C6F50]">Quadro semanal</p>
          <h2 className="font-titulo text-2xl text-[#3D2A1D]">Organização Semanal</h2>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {tagsDisponiveis.map((t) => (
          <button
            key={t}
            onClick={() => setFiltroTag(t)}
            className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${
              filtroTag === t
                ? 'bg-[#4A3428] text-[#F7F3EE]'
                : 'bg-[#EFE9E1] text-[#6B5344] hover:bg-[#E5DBD0]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
        {DIAS.map((dia) => {
          const listaDia = cards.filter(
            (c) => c.dia === dia.id && (filtroTag === 'Todas' || c.tag === filtroTag)
          )

          return (
            <div
              key={dia.id}
              className="w-72 shrink-0 snap-start rounded-2xl border border-[#E5DBD0] bg-[#EFE9E1] p-3.5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between px-1">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-[#4A3428]">
                  {dia.label}
                </h3>
                <span className="rounded-full bg-[#F7F3EE] px-2 py-0.5 text-[11px] font-medium text-[#8A7363]">
                  {listaDia.length}
                </span>
              </div>

              <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-0.5">
                {listaDia.map((card) => {
                  const estiloCor = CORES[card.cor] || CORES.caramelo
                  return (
                    <article
                      key={card.id}
                      className={`overflow-hidden rounded-xl border border-[#DFD3C5] bg-[#F7F3EE] shadow-xs transition ${
                        card.feito ? 'opacity-60' : ''
                      }`}
                    >
                      <div className={`h-2.5 w-full ${estiloCor.bar}`} />
                      <div className="p-3 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${estiloCor.badge}`}
                          >
                            {card.tag}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => toggleFeito(card.id)}
                              className="text-[11px] text-[#6B7A5E] hover:underline"
                            >
                              {card.feito ? 'Feito ✓' : 'Concluir'}
                            </button>
                            <button
                              onClick={() => excluirCard(card.id)}
                              className="text-[11px] text-[#8A4F42] hover:underline"
                            >
                              ×
                            </button>
                          </div>
                        </div>

                        {(card.horario || card.quantidade) && (
                          <p className="text-[11px] font-medium text-[#9C6F50]">
                            {[card.horario, card.quantidade].filter(Boolean).join(' • ')}
                          </p>
                        )}

                        <p
                          className={`text-xs leading-relaxed text-[#3D2A1D] ${
                            card.feito ? 'line-through' : ''
                          }`}
                        >
                          {card.titulo}
                        </p>
                      </div>
                    </article>
                  )
                })}
              </div>

              {diaAtivoForm === dia.id ? (
                <form
                  onSubmit={(e) => adicionarCard(e, dia.id)}
                  className="space-y-2 rounded-xl border border-[#D8CBB9] bg-[#F7F3EE] p-2.5"
                >
                  <input
                    type="text"
                    placeholder="Ex: Gravar 3 vídeos..."
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    className="w-full rounded-lg border border-[#D8CBB9] bg-white px-2.5 py-1.5 text-xs text-[#4A3428] focus:outline-none"
                    autoFocus
                  />
                  <div className="grid grid-cols-2 gap-1.5">
                    <input
                      type="text"
                      placeholder="Horário (ex: 14h-16h)"
                      value={horario}
                      onChange={(e) => setHorario(e.target.value)}
                      className="rounded-lg border border-[#D8CBB9] bg-white px-2 py-1 text-[11px] text-[#4A3428] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Qtd (ex: 3 vídeos)"
                      value={quantidade}
                      onChange={(e) => setQuantidade(e.target.value)}
                      className="rounded-lg border border-[#D8CBB9] bg-white px-2 py-1 text-[11px] text-[#4A3428] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <select
                      value={tag}
                      onChange={(e) => setTag(e.target.value)}
                      className="rounded-lg border border-[#D8CBB9] bg-white px-2 py-1 text-[11px] text-[#4A3428]"
                    >
                      <option value="Social Media">Social Media</option>
                      <option value="UGC Tech">UGC Tech</option>
                      <option value="YouTube">YouTube</option>
                      <option value="Rotina">Rotina</option>
                      <option value="Pausa">Pausa</option>
                    </select>
                    <select
                      value={cor}
                      onChange={(e) => setCor(e.target.value)}
                      className="rounded-lg border border-[#D8CBB9] bg-white px-2 py-1 text-[11px] text-[#4A3428]"
                    >
                      <option value="oliva">Oliva</option>
                      <option value="caramelo">Caramelo</option>
                      <option value="cafe">Café</option>
                      <option value="terracota">Terracota</option>
                      <option value="mostarda">Mostarda</option>
                      <option value="ameixa">Ameixa</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setDiaAtivoForm(null)}
                      className="text-xs text-[#8A7363]"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="rounded-lg bg-[#4A3428] px-3 py-1 text-xs font-medium text-[#F7F3EE]"
                    >
                      Salvar
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  onClick={() => setDiaAtivoForm(dia.id)}
                  className="w-full rounded-xl py-2 text-left px-2 text-xs font-medium text-[#6B5344] hover:bg-[#E5DBD0] transition"
                >
                  + Adicionar cartão
                </button>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
