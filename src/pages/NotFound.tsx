import { Link } from 'react-router'

export function NotFound() {
  return (
    <>
      <h1>This page does not exist.</h1>
      <Link to="/">Go to the home page</Link>
    </>
  )
}
