
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from '../components/ui/dialog'
import { useForm } from 'react-hook-form'

const Home = () => {
  const [data, setData] = useState([])
  let api = 'https://to-dos-api.softclub.tj/api/to-dos'
  let ap = 'https://to-dos-api.softclub.tj/'
  const { register, handleSubmit, reset } = useForm()

  async function get() {
    try {
      let { data } = await axios.get(api)
      setData(data.data)
    } catch (error) {
      console.error(error)
    }
  }

  async function deleteUser(id) {
    try {
      await axios.delete(`${api}?id=${id}`)
      get()
    } catch (error) {
      console.error(error);
    }
  }

  async function addUser(values) {
  try {
    
    let formData = new FormData()

    formData.append('Name', values.name)
    formData.append('Description', values.description)
    for (let img of values.images) {
      formData.append('Images', img)
    }

    await axios.post(api, formData)

    reset()
    setOpen(false)
    get()
  } catch (error) {
    console.error(error)
  }
}

  useEffect(() => {
    get()
  }, [])

  const [open, setOpen] = useState(false)
  return (
    <div>

    <Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger>
    <button className="bg-black text-white px-4 py-2 rounded">
      Add
    </button>
  </DialogTrigger>

  <DialogContent>
    <DialogHeader>
      <DialogTitle>Add Todo</DialogTitle>
    </DialogHeader>

    <form onSubmit={handleSubmit(addUser)} className="flex flex-col gap-3">

      <input
        className="border p-2 rounded"
        placeholder="Enter name"
        {...register('name')}
      />

      <textarea
        className="border p-2 rounded"
        placeholder="Enter description"
        {...register('description')}
      />

      <input
        type="file"
        multiple
        {...register('images')}
      />

      <DialogFooter>
        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded"
        >
          Save
        </button>
      </DialogFooter>

    </form>
  </DialogContent>
</Dialog>

<table className="border-collapse border border-black w-full">
  <thead>
    <tr>
      <th className="border border-black p-2">Img</th>
      <th className="border border-black p-2">Name</th>
      <th className="border border-black p-2">Status</th>
      <th className="border border-black p-2">Actions</th>
    </tr>
  </thead>

  <tbody>
    {data.map((el) => {
      return (
        <tr key={el.id}>
          <td className="border border-black p-2">
            {el.images?.map((im) => (
              <img
                key={im.imageName}
                src={`${ap}${im.imageName}`}
                alt=""
                className="w-[100px]"
              />
            ))}
          </td>
          <td className="border border-black p-2">{el.name}</td>
          <td className="border border-black p-2">
            {el.status ? 'Active' : 'Inactive'}
          </td>
          <td className="border border-black p-2">
              <button className="border border-red-500 px-3 py-1 rounded"
              onClick={()=> deleteUser(el.id)}>
                Delete
              </button>
          </td>
        </tr>
      )
    })}
  </tbody>
</table>
    </div>
  )
}

export default Home