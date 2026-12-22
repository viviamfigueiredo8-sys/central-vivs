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
  // Segunda-feira (@livingbyvivs + Relicário)
  { id: 'seg-1', dia: 'segunda', horario: '', titulo: 'Aquecer contas - 30 min', tag: 'Rotina', cor: 'oliva', quantidade: '', feito: false },
  { id: 'seg-2', dia: 'segunda', horario: '11:00h', titulo: 'Planejamento de conteúdos Relicário', tag: 'Social Media', cor: 'ameixa', quantidade: '', feito: false },
  { id: 'seg-3', dia: 'segunda', horario: '12:00h', titulo: 'Entregar planejamento Relicário + reunião semanal se necessário', tag: 'Social Media', cor: 'ameixa', quantidade: '', feito: false },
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
  { id: 'ter-4', dia: 'terca', horario: '14:30h - 15:30h', titulo: 'Gravação AstraAI (brief liberado segunda; restante opcional)', tag: 'UGC Tech', cor: 'caramelo', quantidade: '', feito: false },
  { id: 'ter-5', dia: 'terca', horario: '14:00h - 16:00h', titulo: 'Edição AstraAI', tag: 'UGC Tech', cor: 'mostarda', quantidade: '', feito: false },
  { id: 'ter-6', dia: 'terca', horario: '17:30h', titulo: 'Programar AstraAI', tag: 'UGC Tech', cor: 'caramelo', quantidade: '', feito: false },

  // Quarta-feira (@itsvivs24 - Pazi)
  { id: 'qua-1', dia: 'quarta', horario: '', titulo: 'Aquecer contas - 30 min', tag: 'Rotina', cor: 'oliva', quantidade: '', feito: false },
  { id: 'qua-2', dia: 'quarta', horario: '12:30h - 14:00h', titulo: 'Almoço', tag: 'Pausa', cor: 'mostarda', quantidade: '', feito: false },
  { id: 'qua-3', dia: 'quarta', horario: '', titulo: 'Weekly Vlog - YouTube (Gravar)', tag: 'YouTube', cor: 'terracota', quantidade: '1 vlog', feito: false },
  { id: 'qua-4', dia: 'quarta', horario: '16:30h - 17:30h', titulo: 'Gravação Pazi (opcionais)', tag: 'UGC Tech', cor: 'caramelo', quantidade: '2 vídeos/dia', feito: false },
  { id: 'qua-5', dia: 'quarta', horario: '17:30h - 18:30h', titulo: 'Edição Pazi', tag: 'UGC Tech', cor: 'mostarda', quantidade: '', feito: false },
  { id: 'qua-6', dia: 'quarta', horario: '18:00h', titulo: 'Programar Pazi', tag: 'UGC Tech', cor: 'caramelo', quantidade: '', feito: false },

  // Quinta-feira (@byvivs8 - JobStep)
  { id: 'qui-1', dia: 'quinta', horario: '', titulo: 'Aquecer contas - 30 min', tag: 'Rotina', cor: 'oliva', quantidade: '', feito: false },
  { id: 'qui-2', dia: 'quinta', horario: '12:30h - 14:00h', titulo: 'Almoço', tag: 'Pausa', cor: 'mostarda', quantidade: '', feito: false },
  { id: 'qui-3', dia: 'quinta', horario: '', titulo: 'Weekly Vlog - YouTube (Gravar)', tag: 'YouTube', cor: 'terracota', quantidade: '', feito: false },
  { id: 'qui-4', dia: 'quinta', horario: '16:30h - 17:30h', titulo: 'Gravação JobStep', tag: 'UGC Tech', cor: 'caramelo', quantidade: '', feito: false },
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

const BANCO_INICIAL = [
  { id: 'b-1', tipo: 'Gancho', texto: 'POV: você parou de gravar tudo no improviso e organizou a semana em 10 min.' },
  { id: 'b-2', tipo: 'B-Roll', texto: 'Café caindo na caneca + notebook aberto + luz natural da manhã.' },
  { id: 'b-3', tipo: 'Gancho', texto: '3 coisas que eu faria diferente na minha rotina de UGC Tech.' },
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

  // Banco de Ganchos / B-Roll
  const [bancoItens, setBancoItens] = useState(BANCO_INICIAL)
  const [novoTipoBanco, setNovoTipoBanco] = useState('Gancho')
  const [novoTextoBanco, setNovoTextoBanco] = useState('')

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

  function resetarSemana() {
    setCards(CARDS_INICIAIS.map((c) => ({ ...c, feito: false })))
    setDiaAtivoForm(null)
    setFiltroTag('Todas')
  }

  function adicionarBanco(e) {
    e.preventDefault()
    if (!novoTextoBanco.trim()) return
    setBancoItens((prev) => [
      { id: `banco-${Date.now()}`, tipo: novoTipoBanco, texto: novoTextoBanco.trim() },
      ...prev,
    ])
    setNovoTextoBanco('')
  }

  function excluirBanco(id) {
    setBancoItens((prev) => prev.filter((item) => item.id !== id))
  }

  const tagsDisponiveis = ['Todas', 'Social Media', 'UGC Tech', 'YouTube', 'Rotina', 'Pausa']

  return (
    <section className="mt-10 space-y-5 border-t border-[#E5DBD0] pt-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-[#9C6F50]">Quadro semanal</p>
          <h2 className="font-titulo text-2xl text-[#3D2A1D]">Organização Semanal</h2>
        </div>

        <button
          type="button"
          onClick={resetarSemana}
          className="rounded-xl border border-[#D8CBB9] bg-[#F7F3EE] px-4 py-2 text-xs font-medium text-[#4A3428] hover:bg-[#EFE9E1] transition"
        >
          Resetar semana
        </button>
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

        {/* Card final: Banco de Ganchos / B-Roll */}
        <div className="w-80 shrink-0 snap-start rounded-2xl border border-[#D8CBB9] bg-[#EFE9E1] p-3.5 flex flex-col gap-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-[#4A3428]">
              Banco de Ganchos / B-Roll
            </h3>
            <span className="rounded-full bg-[#F7F3EE] px-2 py-0.5 text-[11px] font-medium text-[#8A7363]">
              {bancoItens.length}
            </span>
          </div>

          <form onSubmit={adicionarBanco} className="space-y-2 rounded-xl border border-[#DFD3C5] bg-[#F7F3EE] p-2.5">
            <div className="flex gap-1.5">
              <select
                value={novoTipoBanco}
                onChange={(e) => setNovoTipoBanco(e.target.value)}
                className="rounded-lg border border-[#D8CBB9] bg-white px-2 py-1 text-[11px] text-[#4A3428]"
              >
                <option value="Gancho">Gancho</option>
                <option value="B-Roll">B-Roll</option>
              </select>
              <input
                type="text"
                placeholder="Novo gancho ou take..."
                value={novoTextoBanco}
                onChange={(e) => setNovoTextoBanco(e.target.value)}
                className="flex-1 rounded-lg border border-[#D8CBB9] bg-white px-2.5 py-1 text-xs text-[#4A3428] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#4A3428] py-1.5 text-xs font-medium text-[#F7F3EE] hover:bg-[#3A281D] transition"
            >
              + Guardar no banco
            </button>
          </form>

          <div className="space-y-2 max-h-[420px] overflow-y-auto pr-0.5">
            {bancoItens.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#DFD3C5] bg-[#F7F3EE] p-3 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#9C6F50] px-2 py-0.5 text-[10px] font-semibold text-[#F7F3EE]">
                    {item.tipo}
                  </span>
                  <button
                    onClick={() => excluirBanco(item.id)}
                    className="text-[11px] text-[#8A4F42] hover:underline"
                  >
                    ×
                  </button>
                </div>
                <p className="text-xs leading-relaxed text-[#3D2A1D]">{item.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
