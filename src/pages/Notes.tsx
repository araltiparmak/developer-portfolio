import { Fragment, useEffect, useLayoutEffect, useRef } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { OpenNote } from '@/components/OpenNote'
import { notes } from '@/data/notes'
import { site } from '@/data/site'
import { NotFound } from '@/pages/NotFound'

/** All notes as one paragraph. Each sentence is a note and opens where it stands. */
export function Notes() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const pressed = useRef<{ sentence: HTMLElement; top: number } | null>(null)
  const open = notes.find((note) => note.slug === slug)

  useEffect(() => {
    document.title = `${open?.title ?? 'Notes'} · ${site.name}`
    return () => {
      document.title = site.name
    }
  }, [open])

  // Opening one note closes another, maybe above it. Keep the pressed sentence under the pointer.
  useLayoutEffect(() => {
    if (pressed.current) {
      const { sentence, top } = pressed.current
      window.scrollBy(0, sentence.getBoundingClientRect().top - top)
      pressed.current = null
    } else if (slug) {
      document.getElementById(slug)?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [slug])

  function toggle(sentence: HTMLElement) {
    pressed.current = { sentence, top: sentence.getBoundingClientRect().top }
  }

  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      const sentence = document.getElementById(open.slug)!
      sentence.focus({ preventScroll: true })
      toggle(sentence)
      navigate('/notes')
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open, navigate])

  if (slug && !open) {
    return (
      <main data-plain className="mx-auto max-w-[68rem] px-6 py-14">
        <NotFound />
      </main>
    )
  }

  return (
    <main data-notes className="mx-auto max-w-[76rem] px-6 pt-10">
      <Link to="/">{site.name}</Link>

      <div className="passage" data-reading={open ? '' : undefined}>
        <h1>Notes.</h1>{' '}
        {notes.map((note) => {
          const isOpen = note === open
          return (
            <Fragment key={note.slug}>
              <Link
                id={note.slug}
                to={isOpen ? '/notes' : `/notes/${note.slug}`}
                aria-expanded={isOpen}
                onClick={(event) => toggle(event.currentTarget)}
              >
                {note.title}
              </Link>{' '}
              {isOpen && <OpenNote note={note} />}
            </Fragment>
          )
        })}
      </div>
    </main>
  )
}
