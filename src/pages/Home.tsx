import { Link } from 'react-router'
import { notes } from '@/data/notes'
import { projects } from '@/data/projects'
import { site } from '@/data/site'

export function Home() {
  return (
    <div className="space-y-6">
      <header>
        <h1>{site.name}</h1>
        <p className="mt-1.5 text-muted">{site.role}</p>
      </header>

      <div className="space-y-3">
        <section>
          <h2 className="text-muted">Mindset</h2>
          <p className="text-pretty">{site.mindset}</p>
        </section>
        <section>
          <h2 className="text-muted">Engineering: SMART</h2>
          <p className="text-pretty">{site.engineering}</p>
        </section>
      </div>

      <section>
        <h2 className="sr-only">Projects</h2>
        <ul className="space-y-1">
          {projects.map((project) => (
            <li key={project.url}>
              {project.url.startsWith('/') ? (
                <Link to={project.url}>{project.name}</Link>
              ) : (
                <a href={project.url} target="_blank" rel="noreferrer">
                  {project.name}
                </a>
              )}
              <p className="text-balance text-muted">{project.note}</p>
            </li>
          ))}
        </ul>
      </section>

      {notes.length > 0 && (
        <section>
          <h2 className="sr-only">Notes</h2>
          <Link to="/notes">Notes</Link>
          <p className="text-pretty text-muted">{notes[0].title}</p>
        </section>
      )}

      <p className="text-pretty">{site.offscreen}</p>

      <nav aria-label="Profiles" className="flex gap-8">
        <a href={site.github} target="_blank" rel="me noreferrer">
          GitHub
        </a>
        <a href={site.linkedin} target="_blank" rel="me noreferrer">
          LinkedIn
        </a>
      </nav>
    </div>
  )
}
