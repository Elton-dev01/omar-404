import { io } from 'socket.io-client'

const socket = io(
  import.meta.env.VITE_API_URL || 'http://localhost:3000',
  {
    autoConnect: false,
    transports: ['websocket'],
    auth: callback => callback({ token: localStorage.getItem('token') })
  }
)

export default socket
