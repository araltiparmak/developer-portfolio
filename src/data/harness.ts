const repo = 'https://github.com/araltiparmak/claude-harness'

export const harness = {
  title: 'Claude Harness',
  intro: 'How I work with Claude Code: a few habits, a few skills and one script that installs it all.',
  repo,
  mindset: [
    'Less is more. I cut the scope before I build.',
    'I ask for the smallest change that solves the problem.',
    'I delete what nobody uses.',
    'For large work, the plan comes first and the code after my yes.',
  ],
  skills: [
    {
      name: 'diagram',
      note: 'Draws how a system fits together and what happens when a part fails',
      url: 'https://github.com/araltiparmak/diagram',
    },
    {
      name: 'trailer',
      note: 'Builds a slide deck that plays like a movie trailer',
      url: 'https://araltiparmak.github.io/trailer/',
    },
    {
      name: 'worklog',
      note: 'Measures how I use Claude Code and what the work was',
      url: `${repo}/tree/main/skills/worklog`,
    },
    {
      name: 'epic-page',
      note: 'Turns an epic into one page: big picture, tasks, open questions',
      url: `${repo}/tree/main/skills/work/epic-page`,
    },
  ],
  tokensIntro: 'Every turn sends the whole context again, so I keep it small.',
  tokens: [
    'Start in the repo you work on.',
    'Finish the task, then /clear.',
    'Prefer a CLI to an MCP server.',
    'Keep every CLAUDE.md short.',
    'Measure with /context before and after a change.',
  ],
  tokensUrl: `${repo}/blob/main/TOKEN-EFFICIENCY.md`,
  terminal:
    'iTerm2 with the tabs on the left. Hooks report the status of each Claude session to iTerm2, and the status line shows the model, context, usage and cost.',
}
