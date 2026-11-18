import axios from 'axios'
import { useState, type FormEvent } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from '../../app/store'
import { login } from '../../entities/user/model/authSlice'

export function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setLoading(true)
    setError('')
    try {
      // Авторизация — только axios, без кодогенерации и thunk; бэкенд ставит HttpOnly-cookie session_id
      await axios.post('/api/login', form)
      dispatch(login(String(form.get('username'))))
      navigate('/grid')
    } catch {
      setError('Неверный логин или пароль')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="content-area">
      <h2>Вход</h2>
      <Form className="add-form" onSubmit={handleSubmit}>
        <Form.Control name="username" placeholder="Логин" required />
        <Form.Control name="password" type="password" placeholder="Пароль" required />
        {error && <Alert variant="danger">{error}</Alert>}
        <Button type="submit" className="btn-accent" disabled={loading}>
          Войти
        </Button>
      </Form>
    </div>
  )
}
