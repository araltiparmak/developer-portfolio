import type { RouteObject } from 'react-router'
import { Layout } from '@/components/Layout'
import { Harness } from '@/pages/Harness'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'
import { Notes } from '@/pages/Notes'

export const routes: RouteObject[] = [
  { path: '/notes/:slug?', element: <Notes /> },
  {
    path: '/harness',
    element: <Layout plain />,
    children: [{ index: true, element: <Harness /> }],
  },
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
