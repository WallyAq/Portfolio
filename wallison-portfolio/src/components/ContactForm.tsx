import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { buildContactEmail } from '../lib/contact'

export default function ContactForm({ recipient }: { recipient: string }) {
  const [draft, setDraft] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const name = form.elements.namedItem('name') as HTMLInputElement
    const message = form.elements.namedItem('message') as HTMLTextAreaElement
    for (const field of [name, message]) {
      if (!field.value.trim()) {
        field.setCustomValidity('Preencha este campo para continuar.')
        field.reportValidity()
        return
      }
    }
    const values = new FormData(form)
    const mailto = buildContactEmail(recipient, {
      name: name.value,
      email: String(values.get('email') ?? ''),
      subject: String(values.get('subject') ?? ''),
      message: message.value,
    })
    setDraft(mailto)
    window.location.href = mailto
  }

  return <form className="contact-form" aria-labelledby="contact-form-title" onSubmit={handleSubmit}
    onInput={event => { (event.target as HTMLInputElement | HTMLTextAreaElement).setCustomValidity(''); setDraft('') }}>
    <h3 id="contact-form-title">Me conte sua ideia.</h3>
    <div className="contact-form-row">
      <div className="form-field"><label htmlFor="contact-name">Seu nome</label><input id="contact-name" name="name" autoComplete="name" maxLength={100} placeholder="Como posso te chamar?" required /></div>
      <div className="form-field"><label htmlFor="contact-email">Seu e-mail</label><input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="voce@exemplo.com" required /></div>
    </div>
    <div className="form-field"><label htmlFor="contact-subject">Assunto <span>(opcional)</span></label><input id="contact-subject" name="subject" maxLength={150} placeholder="Sobre o que vamos conversar?" /></div>
    <div className="form-field"><label htmlFor="contact-message">Mensagem</label><textarea id="contact-message" name="message" rows={5} maxLength={5000} placeholder="Fale sobre seu projeto, uma oportunidade ou deixe sua mensagem." required /></div>
    <p className="form-hint" id="contact-form-hint">O botão abre seu aplicativo de e-mail com a mensagem preenchida. Você finaliza o envio por lá.</p>
    <button className="button contact-submit" type="submit" aria-describedby="contact-form-hint">Preparar e-mail <ArrowUpRight size={18} aria-hidden="true" /></button>
    <div className="form-status" role="status">{draft && <>Mensagem preparada. Finalize o envio no seu aplicativo de e-mail. <a href={draft}>Abrir e-mail novamente</a></>}</div>
  </form>
}
