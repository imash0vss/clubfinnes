import type { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  onClick?: () => void
  type?: 'button' | 'submit'
  variant?: 'primary' | 'outline'
  className?: string
}

export default function Button({ children, onClick, type = 'button', variant = 'primary', className = '' }: ButtonProps) {
  const styles =
    variant === 'primary'
      ? 'bg-accent text-white hover:bg-accent-dark'
      : 'border border-pool text-pool hover:bg-pool hover:text-white'
  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-md px-4 py-2 font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${styles} ${className}`}
    >
      {children}
    </button>
  )
}
