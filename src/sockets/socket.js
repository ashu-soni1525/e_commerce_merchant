// src/sockets/socket.js
import { io } from 'socket.io-client'

let socket = null

export const connectMerchantSocket = (token) => {
  if (!token) return null

  if (!socket) {
    socket = io(process.env.REACT_APP_SOCKET_URL, {
      transports: ['websocket'],
      auth: {
        token
      }
    })
  }

  return socket
}

export const disconnectMerchantSocket = () => {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

export const getMerchantSocket = () => socket
