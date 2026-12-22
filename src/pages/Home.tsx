import { projects } from '@/data/projects'
import { site } from '@/data/site'

export function Home() {
  return (
    <div className="space-y-6.5">
      <header>
        <h1>{site.name}</h1>
        <p className="mt-1.5 text-muted">{site.role}</p>
      </header>

      <div className="space-y-3">
        <p className="text-pretty">{site.bio}</p>
        <p className="text-pretty">{site.principles}</p>
      </div>

      <section>
        <h2 className="sr-only">Projects</h2>
        <ul className="space-y-1">
          {projects.map((project) => (
            <li key={project.url}>
              <a href={project.url} target="_blank" rel="noreferrer">
                {project.name}
              </a>
              <p className="text-muted">{project.note}</p>
            </li>
          ))}
        </ul>
      </section>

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
