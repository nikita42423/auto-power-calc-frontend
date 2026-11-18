import axios from 'axios'
import { Nav, Navbar } from 'react-bootstrap'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/store'
import { logout } from '../../entities/user/model/authSlice'

export function TabBar() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const isAuth = useAppSelector((state) => state.auth.username !== null)

  const handleLogout = async () => {
    // Деавторизация — только axios; logout также сбрасывает фильтр (filterSlice)
    await axios.post('/api/logout').catch(() => {})
    dispatch(logout())
    navigate('/feed')
  }

  return (
    <Navbar className="tab-bar">
      <Nav className="tab-nav">
        <Nav.Link as={NavLink} to="/feed" className="tab-btn">
          📱<br />Лента
        </Nav.Link>
        <Nav.Link as={NavLink} to="/add" className="tab-btn" disabled={!isAuth}>
          📝<br />Добавление
        </Nav.Link>
        <Nav.Link as={NavLink} to="/grid" className="tab-btn">
          📊<br />Плитка
        </Nav.Link>
        {isAuth ? (
          <Nav.Link as="button" className="tab-btn" onClick={handleLogout}>
            🚪<br />Выход
          </Nav.Link>
        ) : (
          <Nav.Link as={NavLink} to="/login" className="tab-btn">
            🔑<br />Вход
          </Nav.Link>
        )}
      </Nav>
    </Navbar>
  )
}
