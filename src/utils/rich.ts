// Converte o mini-markdown do conteúdo (**negrito**) em HTML seguro.
// Escapa tudo antes, então só <strong> sai como marcação.
const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }

export function rich(text: string): string {
  return text
    .replace(/[&<>"']/g, (c) => ESC[c])
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
}
