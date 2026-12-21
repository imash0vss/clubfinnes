import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Button from './Button'
import type { User } from '../types'

interface HeaderProps {
  user: User | null
  onLogout: () => void
}

export default function Header({ user, onLogout }: HeaderProps) {
  const [open, setOpen] = useState<boolean>(false)
  const location = useLocation()

  // закрываем мобильное меню при смене страницы
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const linkClass = 'font-medium hover:text-accent'

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-2xl font-extrabold text-pool">
          Ритм
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/" className={linkClass}>Главная</Link>
          {user ? (
            <>
              <Link to="/dashboard" className={linkClass}>{user.name}</Link>
              <Button variant="outline" onClick={onLogout}>Выйти</Button>
            </>
          ) : (
            <>
              <Link to="/register" className={linkClass}>Регистрация</Link>
              <Link to="/login">
                <Button>Войти</Button>
              </Link>
            </>
          )}
        </nav>

        <button
          className="md:hidden rounded-md p-2 hover:bg-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          onClick={() => setOpen(!open)}
          aria-label="Меню"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 border-t border-line px-4 py-4 md:hidden">
          <Link to="/" className={linkClass}>Главная</Link>
          {user ? (
            <>
              <Link to="/dashboard" className={linkClass}>Личный кабинет ({user.name})</Link>
              <Button variant="outline" onClick={onLogout}>Выйти</Button>
            </>
          ) : (
            <>
              <Link to="/register" className={linkClass}>Регистрация</Link>
              <Link to="/login" className={linkClass}>Войти</Link>
            </>
          )}
        </nav>
      )}
    </header>
  )
}
