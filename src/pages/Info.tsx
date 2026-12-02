
import React, { useState } from 'react'
import axios from 'axios'

const Info = React.memo(() => {
  const popAp = 'https://test-swagger-2ph6.onrender.com/auth/login'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function auth() {
    try {
      const { data } = await axios.post(popAp, {
        email,
        password
      })

      localStorage.setItem('token', data.token)

    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className="flex flex-col gap-3 w-72">
      <h1 className="text-2xl font-bold">Authorization</h1>

      <input
        className="border p-2 rounded"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="border p-2 rounded"
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={auth}
        className="bg-blue-500 text-white p-2 rounded"
        type='submit'
      >
        Login
      </button>
    </div>
  )
})

export default Info
