
import { useEffect, useState } from 'react'
import axios from 'axios'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table"

const Home = () => {
  let apiauth = 'https://test-swagger-2ph6.onrender.com/products'
  let apiCatalog = 'https://test-swagger-2ph6.onrender.com/catalogs'

  const [data, setData] = useState([])
  const [dataCatalog, setDataCatalog] = useState([])
  const [dataPage, setDataPage] = useState(1)
  const [totalPages, setTotalPages] = useState(5)
  const [limit, setLimit] = useState(5)
  const [selectedCatalog, setSelectedCatalog] = useState('')

  async function GET() {
    try {
      const { data } = await axios.get(
        apiauth + `?page=${dataPage}&limit=${limit}&catalogId=${selectedCatalog}`,
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      )

      setData(data.data)
      setTotalPages(data.totalPages)

      if (dataPage > data.totalPages) {
        setDataPage(1)
      }
    } catch (error) {
      console.error('get problem', error)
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

      <select
        name=""
        id=""
        value={selectedCatalog}
        onChange={(e) => setSelectedCatalog(e.target.value)}
      >
        {
          dataCatalog.map(el => {
            return (
              <option key={el.id} value={el.id}>
                {el.name}
              </option>
            )
          })
        }
      </select>

      <input type="text" placeholder="search" />

      <Table>
        <TableCaption>A list of your recent products.</TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Image</TableHead>
            <TableHead className="w-[100px]">Name</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Currency</TableHead>
            <TableHead className="text-right">Stock</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {
            data.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium">
                  <img
                    src={invoice.image}
                    className="w-[100px]"
                    alt=""
                  />
                </TableCell>

                <TableCell className="font-medium">
                  {invoice.name}
                </TableCell>

                <TableCell>{invoice.price}</TableCell>

                <TableCell>{invoice.currency}</TableCell>

                <TableCell className="text-right">
                  {invoice.inStock}
                </TableCell>
              </TableRow>
            ))
          }
        </TableBody>

        <TableFooter>
          <TableRow>
          </TableRow>
        </TableFooter>
      </Table>

      <select
        name=""
        id=""
        value={limit}
        onChange={(e) => setLimit(e.target.value)}
      >
        <option value="5">5</option>
        <option value="10">10</option>
        <option value="20">20</option>
      </select>

      {
       Array(totalPages).fill().map((e,i)=>i+1).map((page)=>{
        return<button
            key={page}
            onClick={() => setDataPage(page)}
            className={`border p-2 rounded m-1 ${
              dataPage === page
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200'
            }`}
          >
            {page}
          </button>
       })
      }

    </div>
  )
}

export default Home