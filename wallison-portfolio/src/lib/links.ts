export function isExternalUrl(value?: string): value is string {
  if (!value || /\[|\]/.test(value)) return false
  try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) && url.hostname.includes('.') && !['example.com', 'exemplo.com', 'localhost'].includes(url.hostname) && !url.username && !url.password } catch { return false }
}
export function isEmail(value: string) { return /^[^\s@\[\]]+@[^\s@\[\]]+\.[^\s@\[\]]+$/.test(value) }
export function isFileUrl(value?: string): value is string { return !!value && (/^\/(?!\/)[^\s\[\]]+\.pdf$/i.test(value) || isExternalUrl(value)) }
