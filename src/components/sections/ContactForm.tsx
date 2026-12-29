import { useId, useState, type FormEvent } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { sendForm } from '../../lib/sendForm'
import { company, whatsappHref } from '../../data/site'

interface Props {
  /**
   * full: 2 colunas com "Eu quero" (home).
   * contact: 2 colunas com e-mail e cidade (página Contato).
   * compact: 1 coluna (lateral das páginas de serviço).
   */
  variant?: 'full' | 'contact' | 'compact'
  origin: string
  submitLabel?: string
}

const inputCls =
  'h-12 w-full rounded-xl border border-input bg-white px-3.5 text-base font-normal text-ink outline-none transition focus:border-leaf focus:ring-2 focus:ring-leaf/30'

const interestOptions = {
  full: ['Descartar resíduos', 'Vender sucata', 'Alugar equipamento'],
  contact: ['Descartar resíduos', 'Vender sucata ou recicláveis', 'Alugar equipamento', 'Outro'],
}

type Field = {
  name: string
  label: string
  type?: string
  autoComplete?: string
  required?: boolean
  wide?: boolean
  kind?: 'input' | 'select' | 'textarea'
  options?: string[]
  mask?: 'cnpj'
  placeholder?: string
}

/**
 * CNPJ numérico ou alfanumérico (Receita Federal, desde julho/2026):
 * 12 caracteres [0-9A-Z] + 2 dígitos verificadores numéricos.
 * Cálculo do DV em módulo 11 com o valor de cada caractere = código ASCII - 48.
 */
function cleanCnpj(value: string) {
  const raw = value.toUpperCase().replace(/[^0-9A-Z]/g, '')
  const body = raw.slice(0, 12)
  const dv = raw.slice(12).replace(/\D/g, '').slice(0, 2)
  return body + dv
}

function isValidCnpj(value: string) {
  const c = cleanCnpj(value)
  if (!/^[0-9A-Z]{12}\d{2}$/.test(c) || /^(\d)\1+$/.test(c)) return false
  const v = (ch: string) => ch.charCodeAt(0) - 48
  const dv = (len: number) => {
    const w = len === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    const r = w.reduce((acc, n, i) => acc + n * v(c[i]), 0) % 11
    return r < 2 ? 0 : 11 - r
  }
  return dv(12) === Number(c[12]) && dv(13) === Number(c[13])
}

/** Formata enquanto digita: XX.XXX.XXX/XXXX-XX */
function formatCnpj(value: string) {
  const c = cleanCnpj(value)
  let out = ''
  for (let i = 0; i < c.length; i++) {
    if (i === 2 || i === 5) out += '.'
    else if (i === 8) out += '/'
    else if (i === 12) out += '-'
    out += c[i]
  }
  return out
}

function fieldsFor(variant: NonNullable<Props['variant']>): Field[] {
  const nome: Field = { name: 'nome', label: 'Nome', autoComplete: 'name', required: true }
  const empresa: Field = { name: 'empresa', label: 'Empresa', autoComplete: 'organization' }
  const cnpj: Field = { name: 'cnpj', label: 'CNPJ', mask: 'cnpj', required: true, placeholder: '00.000.000/0000-00' }
  const telefone: Field = { name: 'telefone', label: 'Telefone / WhatsApp', type: 'tel', autoComplete: 'tel', required: true }
  const mensagem: Field = { name: 'mensagem', label: 'Tipo e volume do resíduo', kind: 'textarea', wide: true }

  if (variant === 'compact') return [nome, empresa, cnpj, telefone, mensagem]
  if (variant === 'contact')
    return [
      nome,
      empresa,
      cnpj,
      telefone,
      { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'email', required: true },
      { name: 'cidade', label: 'Cidade', autoComplete: 'address-level2' },
      { name: 'interesse', label: 'O que você precisa', kind: 'select', options: interestOptions.contact, wide: true },
      { ...mensagem, label: 'Mensagem' },
    ]
  return [nome, empresa, cnpj, telefone, { name: 'interesse', label: 'Eu quero', kind: 'select', options: interestOptions.full, wide: true }, mensagem]
}

export function ContactForm({ variant = 'full', origin, submitLabel = 'Enviar pedido de orçamento' }: Props) {
  const id = useId()
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')
  const twoCols = variant !== 'compact'
  const wide = twoCols ? 'sm:col-span-2' : ''

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>
    setStatus('sending')
    const res = await sendForm(data, origin)
    if (res.ok) {
      setStatus('done')
      form.reset()
    } else {
      setStatus('error')
      setError(res.error)
    }
  }

  if (status === 'done') {
    return (
      <div className="flex flex-col items-start gap-3 rounded-[24px] bg-white p-7 md:p-8" role="status">
        <CheckCircle2 size={36} className="text-leaf" aria-hidden="true" />
        <p className="font-display text-2xl font-extrabold text-forest">Pedido enviado!</p>
        <p className="text-ink-2">Recebemos seus dados e vamos responder em breve. Se for urgente, chame no WhatsApp.</p>
        <button type="button" onClick={() => setStatus('idle')} className="font-bold text-forest underline">
          Enviar outro pedido
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className={`grid grid-cols-1 gap-4 rounded-[24px] bg-white p-6 md:p-8 ${twoCols ? 'sm:grid-cols-2' : ''}`}>
      {fieldsFor(variant).map((f) => {
        const fid = `${id}-${f.name}`
        return (
          <div key={f.name} className={`flex flex-col gap-1.5 ${f.wide ? wide : ''}`}>
            <label htmlFor={fid} className="text-sm font-semibold">
              {f.label}
            </label>
            {f.kind === 'select' ? (
              <select id={fid} name={f.name} className={inputCls}>
                {f.options?.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : f.kind === 'textarea' ? (
              <textarea id={fid} name={f.name} rows={4} className={`${inputCls} h-auto resize-y py-3`} />
            ) : (
              <input
                id={fid}
                name={f.name}
                type={f.type ?? 'text'}
                inputMode={f.type === 'tel' ? 'tel' : undefined}
                autoCapitalize={f.mask === 'cnpj' ? 'characters' : undefined}
                placeholder={f.placeholder}
                maxLength={f.mask === 'cnpj' ? 18 : undefined}
                onInput={
                  f.mask === 'cnpj'
                    ? (e) => {
                        const el = e.currentTarget
                        el.value = formatCnpj(el.value)
                        el.setCustomValidity(el.value && !isValidCnpj(el.value) ? 'Informe um CNPJ válido.' : '')
                      }
                    : undefined
                }
                autoComplete={f.autoComplete}
                required={f.required}
                className={inputCls}
              />
            )}
          </div>
        )
      })}

      {/* honeypot anti-spam */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {status === 'error' && (
        <p role="alert" className={`text-sm text-red-700 ${wide}`}>
          Não foi possível enviar ({error}). Tente de novo ou fale pelo{' '}
          <a href={whatsappHref()} className="font-bold underline" target="_blank" rel="noopener noreferrer">
            WhatsApp {company.whatsapp.display}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className={`h-[54px] rounded-full bg-forest text-base font-bold text-white transition hover:bg-forest-dark disabled:opacity-60 ${wide}`}
      >
        {status === 'sending' ? 'Enviando…' : submitLabel}
      </button>
    </form>
  )
}
