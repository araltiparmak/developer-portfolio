import Markdown, { type Components } from 'react-markdown'
import { Link } from 'react-router'
import type { Note } from '@/data/notes'

const components: Components = {
  a: ({ href = '', children }) =>
    href.startsWith('/') ? (
      <Link to={href}>{children}</Link>
    ) : (
      <a href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    ),
}

export function OpenNote({ note }: { note: Note }) {
  return (
    <div className="unfold">
      <article aria-labelledby={note.slug}>
        <ul className="text-muted">
          {note.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
        <div className="prose">
          <Markdown components={components}>{note.body}</Markdown>
        </div>
      </article>
    </div>
  )
}
