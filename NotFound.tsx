import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-md px-4 py-16 text-center">
      <h1 className="text-6xl font-extrabold text-pool">404</h1>
      <p className="mt-3">Такой страницы нет.</p>
      <Link to="/" className="mt-4 inline-block font-bold text-pool hover:text-accent">На главную</Link>
    </section>
  )
}
