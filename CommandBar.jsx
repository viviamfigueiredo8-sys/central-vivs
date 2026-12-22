import { useEffect, useRef, useState } from 'react'

const Speech = window.SpeechRecognition || window.webkitSpeechRecognition

export default function CommandBar() {
  const [text, setText] = useState('')
  const [listening, setListening] = useState(false)
  const [error, setError] = useState('')
  const rec = useRef(null)
  useEffect(() => () => rec.current?.abort(), [])

  function toggle() {
    if (listening) return rec.current.stop()
    if (!Speech) return setError('Este navegador não tem reconhecimento de voz. Tente Chrome ou Safari.')
    const r = new Speech()
    r.lang = 'pt-BR'
    r.interimResults = true
    r.continuous = false
    const before = text.trim()
    r.onresult = (e) => {
      const said = Array.from(e.results, (x) => x[0].transcript).join('')
      setText(before ? `${before} ${said}` : said)
    }
    r.onerror = (e) => setError(e.error === 'not-allowed'
      ? 'Libere o microfone nas permissões do navegador.'
      : 'Não consegui ouvir. Toque no microfone e tente de novo.')
    r.onend = () => setListening(false)
    rec.current = r
    setError('')
    try { r.start(); setListening(true) } catch { setError('Não foi possível abrir o microfone.') }
  }

  return (
    <div>
      <div className="flex items-center gap-2 rounded-full border border-borda bg-bege p-1.5 pl-5">
        <input value={text} onChange={(e) => setText(e.target.value)} aria-label="Comando rápido"
          placeholder={listening ? 'Ouvindo…' : 'Escreva ou fale um comando'}
          className="min-w-0 flex-1 bg-transparent placeholder:text-caramelo focus:outline-none" />
        <button onClick={toggle} aria-label={listening ? 'Parar gravação' : 'Falar comando'} aria-pressed={listening}
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-creme ${listening ? 'bg-caramelo motion-safe:animate-pulse' : 'bg-cafe'}`}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
          </svg>
        </button>
      </div>
      {error && <p role="alert" className="mt-2 px-4 text-sm">{error}</p>}
    </div>
  )
}
