import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField'
import Button from '../components/Button'
import { getUsers, saveUsers } from '../storage'

export default function Register() {
  const [name, setName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [repeat, setRepeat] = useState<string>('')
  const [error, setError] = useState<string>('')
  const navigate = useNavigate()

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const users = getUsers()
    if (!name.trim() || !email.trim() || !password || !repeat) {
      setError('Заполните все поля')
    } else if (!email.includes('@')) {
      setError('Введите корректный e-mail')
    } else if (password.length < 6) {
      setError('Пароль должен быть не короче 6 символов')
    } else if (password !== repeat) {
      setError('Пароли не совпадают')
    } else if (users.some((u) => u.email === email.trim())) {
      setError('Этот e-mail уже зарегистрирован')
    } else {
      users.push({ name: name.trim(), email: email.trim(), password })
      saveUsers(users)
      navigate('/login')
    }
  }

  return (
    <section className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-3xl font-extrabold">Регистрация</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <FormField label="Имя" value={name} onChange={setName} />
        <FormField label="E-mail" type="email" value={email} onChange={setEmail} />
        <FormField label="Пароль" type="password" value={password} onChange={setPassword} />
        <FormField label="Повторите пароль" type="password" value={repeat} onChange={setRepeat} />
        {error && <p className="text-red-600">{error}</p>}
        <Button type="submit" className="w-full">Создать аккаунт</Button>
      </form>
      <p className="mt-4">
        Уже есть аккаунт?{' '}
        <Link to="/login" className="font-bold text-pool hover:text-accent">Войдите</Link>
      </p>
    </section>
  )
}
