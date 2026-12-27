import { useEffect } from 'react'
import { Link } from 'react-router'
import { TerminalSketch } from '@/components/TerminalSketch'
import { harness } from '@/data/harness'
import { site } from '@/data/site'

export function Harness() {
  useEffect(() => {
    document.title = `${harness.title} · ${site.name}`
    return () => {
      document.title = site.name
    }
  }, [])

  return (
    <div className="space-y-10">
      <header>
        <Link to="/">{site.name}</Link>
        <h1 className="mt-3">{harness.title}</h1>
        <p className="mt-1.5 text-pretty text-muted">{harness.intro}</p>
      </header>

      <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
        <section>
          <h2 className="text-muted">Mindset</h2>
          <ul className="space-y-1">
            {harness.mindset.map((line) => (
              <li key={line} className="text-pretty">
                {line}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-muted">Skills</h2>
          <ul className="space-y-1">
            {harness.skills.map((skill) => (
              <li key={skill.name}>
                <a href={skill.url} target="_blank" rel="noreferrer">
                  {skill.name}
                </a>
                <p className="text-pretty text-muted">{skill.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-muted">Tokens</h2>
          <p className="text-pretty">{harness.tokensIntro}</p>
          <ol className="mt-2 list-decimal space-y-1 pl-6 marker:text-muted">
            {harness.tokens.map((rule) => (
              <li key={rule} className="text-pretty">
                {rule}
              </li>
            ))}
          </ol>
          <a href={harness.tokensUrl} target="_blank" rel="noreferrer" className="mt-1">
            The full list
          </a>
        </section>

        <section>
          <h2 className="text-muted">Terminal</h2>
          <p className="text-pretty">{harness.terminal}</p>
          <TerminalSketch />
        </section>
      </div>

      <a href={harness.repo} target="_blank" rel="noreferrer">
        All skills and settings on GitHub
      </a>
    </div>
  )
}
