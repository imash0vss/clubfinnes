import { Link } from 'react-router-dom'
import Card from '../components/Card'
import Button from '../components/Button'
import { products } from '../data/products'
import type { User } from '../types'

interface DashboardProps {
  user: User
  enrolled: number[]
  onCancel: (id: number) => void
  onLogout: () => void
}

export default function Dashboard({ user, enrolled, onCancel, onLogout }: DashboardProps) {
  const myClasses = products.filter((p) => enrolled.includes(p.id))
  const total = myClasses.reduce((sum, p) => sum + p.price, 0)

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold">Привет, {user.name}!</h1>
        <Button variant="outline" onClick={onLogout}>Выйти</Button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-md border border-line bg-white p-4">
          <p className="text-sm text-pool">Записей на занятия</p>
          <p className="text-3xl font-extrabold">{myClasses.length}</p>
        </div>
        <div className="rounded-md border border-line bg-white p-4">
          <p className="text-sm text-pool">К оплате</p>
          <p className="text-3xl font-extrabold">{total} сом</p>
        </div>
      </div>

      <h2 className="mt-10 text-2xl font-extrabold">Мои занятия</h2>
      {myClasses.length === 0 ? (
        <p className="mt-4">
          Вы пока ни на что не записаны.{' '}
          <Link to="/" className="font-bold text-pool hover:text-accent">Выберите занятие</Link>
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {myClasses.map((p) => (
            <Card key={p.id} product={p} onAdd={onCancel} buttonText="Отменить запись" />
          ))}
        </div>
      )}
    </section>
  )
}
