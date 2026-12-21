import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import FormField from '../components/FormField'
import Button from '../components/Button'
import { getUsers } from '../storage'
import type { User } from '../types'

interface LoginProps {
  onLogin: (user: User) => void
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [error, setError] = useState<string>('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email.trim() || !password) {
      setError('Заполните e-mail и пароль')
      return
    }
    const found = getUsers().find((u) => u.email === email.trim() && u.password === password)
    if (!found) {
      setError('Неверный e-mail или пароль')
      return
    }
    onLogin(found)
  }

  return (
    <section className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-3xl font-extrabold">Вход</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <FormField label="E-mail" type="email" value={email} onChange={setEmail} />
        <FormField label="Пароль" type="password" value={password} onChange={setPassword} />
        {error && <p className="text-red-600">{error}</p>}
        <Button type="submit" className="w-full">Войти</Button>
      </form>
      <p className="mt-4">
        Нет аккаунта?{' '}
        <Link to="/register" className="font-bold text-pool hover:text-accent">Зарегистрируйтесь</Link>
      </p>
    </section>
  )
}
