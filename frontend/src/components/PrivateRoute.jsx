import { Navigate, Outlet } from 'react-router-dom'
import { useEffect } from 'react'
import socket from '../services/socket'

export default function PrivateRoute() {
  const token = localStorage.getItem('token')

  useEffect(() => {
    if (token) socket.connect()
    return () => socket.disconnect()
  }, [token])

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
