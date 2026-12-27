const tabs = [
  { name: 'website', status: 'working' },
  { name: 'game', status: 'waiting' },
  { name: 'lessons', status: 'idle' },
]

const dots: Record<string, string> = {
  working: 'bg-ink',
  waiting: 'bg-rule',
  idle: 'border border-muted',
}

/** A drawing of the iTerm2 layout, not a screenshot: it follows the theme and shows no real project. */
export function TerminalSketch() {
  return (
    <div
      role="img"
      aria-label="A terminal with three vertical tabs on the left, each with a status dot, and a status line at the bottom."
      className="mt-3 flex overflow-hidden rounded-lg border border-muted bg-paper font-mono text-xs font-normal"
    >
      <ul className="shrink-0 space-y-3 border-r border-muted p-3">
        {tabs.map((tab) => (
          <li key={tab.name} className="flex gap-2">
            <span className={`mt-1 size-2 shrink-0 rounded-full ${dots[tab.status]}`} />
            <span>
              {tab.name}
              <span className="block text-muted">{tab.status}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <p className="p-3">❯ claude</p>
        <p className="border-t border-muted p-3 text-muted">model · context · usage · cost</p>
      </div>
    </div>
  )
}
