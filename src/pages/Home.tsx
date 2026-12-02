import { useEffect, useState } from 'react'
import axios from 'axios'


const Home = () => {
  let apiauth = 'https://test-swagger-2ph6.onrender.com/products'
  let apiCatalog = 'https://test-swagger-2ph6.onrender.com/catalogs'
  const [data, setData] = useState([])
  const [dataCatalog, setDataCatalog] = useState([])
  const [dataPage, setDataPage] = useState(1)
  const [totalPages, setTotalPages] = useState(5)
  const [limit, setLimit] = useState(5)
  const [selectedCatalog, setSelectedCatalog] = useState('')
  async function GET(){
    try {
      const {data} = await axios.get(apiauth+`?page=${dataPage}&limit=${limit}&catalogId=${selectedCatalog}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      setData(data.data)
      setTotalPages(data.totalPages)
      if(dataPage > data.totalPages){
        setDataPage(1)
      }
    } catch (error) {
      console.error('get problem', error);
    }
  }

  async function GETCatalog() {
  try {
    const { data } = await axios.get(apiCatalog)
    setDataCatalog(data)
  } catch (error) {
    console.error('get problem', error)
  }
}

  useEffect(() => {
    GET()
  }, [dataPage, limit, selectedCatalog])

  useEffect(() => {
    GETCatalog()
  }, [])
  return (
    <div>

<select name="" id="" value={selectedCatalog} onChange={(e)=>setSelectedCatalog(e.target.value)}>
      {
        dataCatalog.map(el=>{
          return (
            <option value={el.id}>{el.name}</option>
          )
        })
      }
</select>

      <input type="text" placeholder='search' />
      {
        data.map(el=>{
          return(
            <div key={el.id} className='border p-3 rounded' >
              <h1>{el.name}</h1>
            </div>
          )
        })
      }

      <select name="" id="" onChange={(e)=>setLimit(e.target.value)}>
        <option value="5">5</option>
        <option value="10">10</option>
        <option value="20">20</option>
      </select>
      {
        Array.from({length: totalPages}, (_, i) => i + 1).map(page => (
          <button
            key={page}
            onClick={() => setDataPage(page)}
            className={`border p-2 rounded m-1 ${dataPage === page ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          >
            {page}
          </button>
        ))
      }
    </div>
  )
}

export default Home