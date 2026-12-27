export type Note = {
  slug: string
  /** One sentence. It is the note's link on the page. */
  title: string
  date: string
  facts: string[]
  /** Markdown. */
  body: string
}

const published = import.meta.glob<string>('/content/notes/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

// MODE is replaced at build time, so drafts never reach the production bundle.
const drafts =
  import.meta.env.MODE === 'production'
    ? {}
    : import.meta.glob<string>('/content/notes/drafts/*.md', {
        query: '?raw',
        import: 'default',
        eager: true,
      })

function parse(raw: string) {
  const [, head = '', body = raw] = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(raw) ?? []
  const fields: Record<string, string> = {}
  for (const line of head.split(/\r?\n/)) {
    const [, key, value] = /^(\w+):\s*(.+?)\s*$/.exec(line) ?? []
    if (key) fields[key] = value.replace(/^(["'])(.*)\1$/, '$2')
  }
  return { fields, body }
}

function toNote(path: string, raw: string, isDraft: boolean): Note {
  const { fields, body } = parse(raw)
  const slug = path.split('/').pop()!.replace(/\.md$/, '')
  const title = fields.title ?? slug
  const minutes = Math.max(1, Math.round(body.split(/\s+/).length / 200))

  return {
    slug,
    title: /[.!?…]$/.test(title) ? title : `${title}.`,
    date: fields.date ?? '',
    facts: [isDraft ? 'Draft' : '', fields.tags ?? '', `${minutes} min`].filter(Boolean),
    body,
  }
}

/** Newest first. */
export const notes: Note[] = [
  ...Object.entries(published).map(([path, raw]) => toNote(path, raw, false)),
  ...Object.entries(drafts).map(([path, raw]) => toNote(path, raw, true)),
].sort((a, b) => b.date.localeCompare(a.date))
