export type Project = {
  name: string
  note: string
  url: string
}

export const projects: Project[] = [
  {
    name: 'Claude Harness',
    note: 'Skills and rules my AI agents follow',
    url: 'https://github.com/araltiparmak/claude-harness',
  },
  {
    name: 'Deutsch lernen',
    note: 'German lessons for Turkish speakers',
    url: 'https://mein-deutsch-lernen.vercel.app',
  },
  {
    name: 'CCJuice',
    note: 'Claude Code usage in your menu bar',
    url: 'https://araltiparmak.github.io/ccjuice/',
  },
]
