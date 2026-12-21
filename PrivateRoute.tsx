import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import type { User } from '../types'

interface PrivateRouteProps {
  user: User | null
  children: ReactNode
}

export default function PrivateRoute({ user, children }: PrivateRouteProps) {
  return user ? <>{children}</> : <Navigate to="/login" replace />
}
