import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAppSelector } from './store'

// «Добавление» только для пользователя, гостя отправляем на «Вход»
export function RequireAuth({ children }: { children: ReactNode }) {
  const isAuth = useAppSelector((state) => state.auth.username !== null)
  return isAuth ? children : <Navigate to="/login" replace />
}
