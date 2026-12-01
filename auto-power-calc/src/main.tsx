import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { registerSW } from 'virtual:pwa-register'
import 'bootstrap/dist/css/bootstrap.min.css'
import './app/styles.css'
import { App } from './app/App'
import { RequireAuth } from './app/RequireAuth'
import { store } from './app/store'
import { AddPage } from './pages/AddPage/AddPage'
import { FeedPage } from './pages/FeedPage/FeedPage'
import { GridPage } from './pages/GridPage/GridPage'
import { LoginPage } from './pages/LoginPage/LoginPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Navigate to="/feed" replace /> },
      { path: 'feed', element: <FeedPage /> },
      { path: 'feed/:id', element: <FeedPage /> },
      { path: 'grid', element: <GridPage /> },
      { path: 'add', element: <RequireAuth><AddPage /></RequireAuth> },
      { path: 'login', element: <LoginPage /> },
    ],
  },
], { basename: "/auto-power-calc-frontend" })

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>,
)

// PWA: регистрируем Service Worker (кеширование для оффлайн-режима)
if ('serviceWorker' in navigator) {
  registerSW()
}
