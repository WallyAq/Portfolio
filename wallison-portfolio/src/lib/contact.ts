export function buildContactEmail(recipient: string, fields: {
  name: string
  email: string
  subject: string
  message: string
}) {
  const subject = fields.subject.trim() || `Contato pelo portfólio — ${fields.name.trim()}`
  const body = `Olá, Wallison!\r\n\r\n${fields.message.trim()}\r\n\r\nNome: ${fields.name.trim()}\r\nE-mail: ${fields.email.trim()}`
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
