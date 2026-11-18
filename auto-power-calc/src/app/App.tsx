import { Spinner } from 'react-bootstrap'
import { Outlet } from 'react-router-dom'
import { StatusBar } from '../widgets/StatusBar/StatusBar'
import { TabBar } from '../widgets/TabBar/TabBar'
import { useAppSelector } from './store'

export function App() {
  const loading = useAppSelector((state) => state.devices.loading)

  return (
    <main className="main-grid">
      <StatusBar />
      <Outlet />
      <TabBar />
      <div className="home-indicator">
        <div className="indicator-line" />
      </div>
      {/* пока идёт запрос, слой поверх страницы блокирует все кнопки */}
      {loading && (
        <div className="loading-overlay">
          <Spinner animation="border" variant="danger" />
        </div>
      )}
    </main>
  )
}
