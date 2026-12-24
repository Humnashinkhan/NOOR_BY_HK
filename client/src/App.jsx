import { useEffect, useState } from 'react'
import api from './api'

function App() {
  const [message, setMessage] = useState('Loading...')

  useEffect(() => {
    async function checkServer() {
      try {
        const response = await api.get('/api/health')
        setMessage(response.data.message)
      } catch {
        setMessage('Could not reach the server')
      }
    }

    checkServer()
  }, [])

  return (
    <main className="px-6 py-20 text-center">
      <h1 className="text-5xl tracking-widest">NOOR BY HK</h1>
      <p className="mt-2">Jewellery that carries its own light.</p>
      <p className="mt-6 text-bronze">{message}</p>
    </main>
  )
}

export default App