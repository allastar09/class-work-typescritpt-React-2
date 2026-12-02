import { useEffect, useState } from 'react'
import axios from 'axios'

const Users = () => {
  let api = 'https://test-swagger-2ph6.onrender.com/users'

  const [data, setData] = useState([])

  async function GET() {
    try {
      const res = await axios.get(api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      })

      setData(res.data)

    } catch (error) {
      console.error('get problem', error)
    }
  }

  useEffect(() => {
    GET()
  }, [])

  return (
    <div>
      {data.map(el => (
        <div key={el.id} className="border p-3 m-2 rounded">
          <h1>{el.name}</h1>
        </div>
      ))}
    </div>
  )
}

export default Users