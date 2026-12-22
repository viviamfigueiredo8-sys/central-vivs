import { useEffect, useState } from 'react'
import { supabase } from './supabase'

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

const ROTINA_PADRAO = [
  // Segunda-feira
  { dia: 'segunda', horario: '', titulo: 'Aquecer contas - 30 min', tag: 'Rotina', cor: 'oliva', quantidade: '' },
  { dia: 'segunda', horario: '11:00h', titulo: 'Planejamento de conteúdos Relicário', tag: 'Social Media', cor: 'ameixa', quantidade: '' },
  { dia: 'segunda', horario: '12:00h', titulo: 'Entregar planejamento Relicário + reunião semanal se necessário', tag: 'Social Media', cor: 'ameixa', quantidade: '' },
  { dia: 'segunda', horario: '12:30h - 14:00h', titulo: 'Almoço', tag: 'Pausa', cor: 'mostarda', quantidade: '' },
  { dia: 'segunda', horario: '', titulo: 'Prospecção + organização de ideias - Living by Vivs', tag: 'Social Media', cor: 'ameixa', quantidade: '' },
  { dia: 'segunda', horario: '14:00h - 16:00h', titulo: 'Gravação - Living by Vivs', tag: 'Social Media', cor: 'terracota', quantidade: '3 a 4 vídeos' },
  { dia: 'segunda', horario: '14:00h - 16:00h', titulo: 'Editar - Living by Vivs', tag: 'Social Media', cor: 'mostarda', quantidade: '3 a 4 vídeos' },
  { dia: 'segunda', horario: '16:30h', titulo: 'Produzir carrosséis design - Living by Vivs', tag: 'Social Media', cor: 'ameixa', quantidade: 'Carrosséis' },
  { dia: 'segunda', horario: '17:00h', titulo: 'Programar conteúdos - Living by Vivs', tag: 'Social Media', cor: 'caramelo', quantidade: '' },
  { dia: 'segunda', horario: '17:30h', titulo: 'Reunião Social Media', tag: 'Social Media', cor: 'cafe', quantidade: '' },
  { dia: 'segunda', horario: '', titulo: 'Weekly Vlog - YouTube (Gravar)', tag: 'YouTube', cor: 'terracota', quantidade: '1 vlog' },

  // Terça-feira
  { dia: 'terca', horario: '', titulo: 'Aquecer contas - 30 min', tag: 'Rotina', cor: 'oliva', quantidade: '' },
  { dia: 'terca', horario: '12:30h - 14:00h', titulo: 'Almoço', tag: 'Pausa', cor: 'mostarda', quantidade: '' },
  { dia: 'terca', horario: '', titulo: 'Weekly Vlog - YouTube (Gravar)', tag: 'YouTube', cor: 'terracota', quantidade: '1 vlog' },
  { dia: 'terca', horario: '14:30h - 15:30h', titulo: 'Gravação AstraAI (brief liberado segunda)', tag: 'UGC Tech', cor: 'caramelo', quantidade: '' },
  { dia: 'terca', horario: '14:00h - 16:00h', titulo: 'Edição AstraAI', tag: 'UGC Tech', cor: 'mostarda', quantidade: '' },
  { dia: 'terca', horario: '17:30h', titulo: 'Programar AstraAI', tag: 'UGC Tech', cor: 'caramelo', quantidade: '' },

  // Quarta-feira
  { dia: 'quarta', horario: '', titulo: 'Aquecer contas - 30 min', tag: 'Rotina', cor: 'oliva', quantidade: '' },
  { dia: 'quarta', horario: '12:30h - 14:00h', titulo: 'Almoço', tag: 'Pausa', cor: 'mostarda', quantidade: '' },
  { dia: 'quarta', horario: '', titulo: 'Weekly Vlog - YouTube (Gravar)', tag: 'YouTube', cor: 'terracota', quantidade: '1 vlog' },
  { dia: 'quarta', horario: '16:30h - 17:30h', titulo: 'Gravação Pazi (opcionais)', tag: 'UGC Tech', cor: 'caramelo', quantidade: '2 vídeos/dia' },
  { dia: 'quarta', horario: '17:30h - 18:30h', titulo: 'Edição Pazi', tag: 'UGC Tech', cor: 'mostarda', quantidade: '' },
  { dia: 'quarta', horario: '18:00h', titulo: 'Programar Pazi', tag: 'UGC Tech', cor: 'caramelo', quantidade: '' },

  // Quinta-feira
  { dia: 'quinta', horario: '', titulo: 'Aquecer contas - 30 min', tag: 'Rotina', cor: 'oliva', quantidade: '' },
  { dia: 'quinta', horario: '12:30h - 14:00h', titulo: 'Almoço', tag: 'Pausa', cor: 'mostarda', quantidade: '' },
  { dia: 'quinta', horario: '', titulo: 'Weekly Vlog - YouTube (Gravar)', tag: 'YouTube', cor: 'terracota', quantidade: '' },
  { dia: 'quinta', horario: '16:30h - 17:30h', titulo: 'Gravação JobStep', tag: 'UGC Tech', cor: 'caramelo', quantidade: '' },
  { dia: 'quinta', horario: '16:00h - 17:30h', titulo: 'Edição JobStep', tag: 'UGC Tech', cor: 'mostarda', quantidade: '' },
  { dia: 'quinta', horario: '18:00h', titulo: 'Programar JobStep', tag: 'UGC Tech', cor: 'caramelo', quantidade: '' },

  // Sexta-feira
  { dia: 'sexta', horario: '', titulo: 'Aquecer contas - 30 min', tag: 'Rotina', cor: 'oliva', quantidade: '' },
  { dia: 'sexta', horario: '12:30h - 14:00h', titulo: 'Almoço', tag: 'Pausa', cor: 'mostarda', quantidade: '' },
  { dia: 'sexta', horario: '', titulo: 'Weekly Vlog - YouTube (Gravar)', tag: 'YouTube', cor: 'terracota', quantidade: '' },

  // Sábado
  { dia: 'sabado', horario: '', titulo: 'Aquecer contas - 30 min', tag: 'Rotina', cor: 'oliva', quantidade: '' },
  { dia: 'sabado', horario: '12:30h - 14:00h', titulo: 'Almoço', tag: 'Pausa', cor: 'mostarda', quantidade: '' },
  { dia: 'sabado', horario: '', titulo: 'Produção UGC Tech / Social Media', tag: 'UGC Tech', cor: 'caramelo', quantidade: '' },

  // Domingo
  { dia: 'domingo', horario: '', titulo: 'Descanso / revisão da semana', tag: 'Rotina', cor: 'oliva', quantidade: '' },
]

export default function OrganizacaoSemanal() {
  const [cards, setCards] = useState([])
  const [loading, setLoading] = useState(true)
  const [diaAtivoForm, setDiaAtivoForm] = useState(null)
  const [filtroTag, setFiltroTag] = useState('Todas')

  const [titulo, setTitulo] = useState('')
  const [horario, setHorario] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [tag, setTag] = useState('Social Media')
  const [cor, setCor] = useState('caramelo')
  const [importando, setImportando] = useState(false)

  async function carregar() {
    setLoading(true)
    const { data, error } = await supabase
      .from('rotina_semanal')
      .select('*')
      .order('ordem', { ascending: true })
      .order('created_at', { ascending: true })

    if (!error && data) setCards(data)
    setLoading(false)
  }

  useEffect(() => {
    carregar()
  }, [])

  async function importarBase() {
    setImportando(true)
    const { data: userData } = await supabase.auth.getUser()
    const userId = userData?.user?.id
    if (!userId) return setImportando(false)

    const payload = ROTINA_PADRAO.map((item, idx) => ({
      ...item,
      user_id: userId,
      ordem: idx,
    }))

    const { data, error } = await supabase
      .from('rotina_semanal')
      .insert(payload)
      .select()

    if (!error && data) setCards((prev) => [...prev, ...data])
    setImportando(false)
  }

  async function adicionarCard(e, dia) {
    e.preventDefault()
    if (!titulo.trim()) return

    const { data: userData } = await supabase.auth.getUser()
    const userId = userData?.user?.id
    const ordem = cards.filter((c) => c.dia === dia).length

    const { data, error } = await supabase
      .from('rotina_semanal')
      .insert([
        {
          user_id: userId,
          dia,
          titulo: titulo.trim(),
          horario: horario.trim(),
          quantidade: quantidade.trim(),
          tag,
          cor,
          ordem,
        },
      ])
      .select()
      .single()

    if (!error && data) {
      setCards((prev) => [...prev, data])
      setTitulo('')
      setHorario('')
      setQuantidade('')
      setDiaAtivoForm(null)
    }
  }

  async function toggleFeito(card) {
    const novoEstado = !card.feito
    const { error } = await supabase
      .from('rotina_semanal')
      .update({ feito: novoEstado })
      .eq('id', card.id)

    if (!error) {
      setCards((prev) =>
        prev.map((c) => (c.id === card.id ? { ...c, feito: novoEstado } : c))
      )
    }
  }

  async function excluirCard(id) {
    const { error } = await supabase.from('rotina_semanal').delete().eq('id', id)
    if (!error) setCards((prev) => prev.filter((c) => c.id !== id))
  }

  const tagsDisponiveis = ['Todas', 'Social Media', 'UGC Tech', 'YouTube', 'Rotina', 'Pausa']

  return (
    <section className="mt-10 space-y-4 border-t border-[#E5DBD0] pt-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-[#9C6F50]">Quadro semanal</p>
          <h2 className="font-titulo text-2xl text-[#3D2A1D]">Organização Semanal</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {cards.length === 0 && !loading && (
            <button
              onClick={importarBase}
              disabled={importando}
              className="rounded-xl border border-[#9C6F50] bg-[#EFE9E1] px-4 py-2 text-xs font-medium text-[#4A3428] hover:bg-[#E5DBD0] transition disabled:opacity-60"
            >
              {importando ? 'Carregando grade...' : 'Preencher minha rotina do Trello'}
            </button>
          )}
        </div>
      </div>

      {/* Filtro por frente */}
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

      {loading ? (
        <p className="text-sm text-[#8A7363]">Carregando quadro semanal...</p>
      ) : (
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
                                onClick={() => toggleFeito(card)}
                                title="Marcar como concluído"
                                className="text-[11px] text-[#6B7A5E] hover:underline"
                              >
                                {card.feito ? 'Feito ✓' : 'Concluir'}
                              </button>
                              <button
                                onClick={() => excluirCard(card.id)}
                                title="Excluir cartão"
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
      )}
    </section>
  )
}
