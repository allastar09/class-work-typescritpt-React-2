import { useEffect, useState } from 'react'
import axios from 'axios'
import { Table } from '../components/ui/table'
  import {
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table"
import { Button } from '../components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog"
import { Field, FieldGroup } from "../components/ui/field"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"

const Users = () => {
  let api = 'https://test-swagger-2ph6.onrender.com/users'

  const [data, setData] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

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

  async function deleteUser(id: number) {
    try {
      await axios.delete(`${api}/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      })
      GET()
    } catch (error) {
      console.error('delete problem', error)
    }
  }

// async function updateUser(id) {
//     try {
//       await axios.put(`${api}/${id}`, { name, email }, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token')}`
//         }
//       })
//       GET()
//     } catch (error) {
//       console.error('update problem', error)
//     }
//   }  

  useEffect(() => {
    GET()
  }, [])

  return (
    <div>

    <input type="text" />
    <input type="text" />

    <Table>
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Role</TableHead>
          <TableHead className="text-right">City</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell className="font-medium">{invoice.name}</TableCell>
            <TableCell>{invoice.email}</TableCell>
            <TableCell>{invoice.role}</TableCell>
            <TableCell className="text-right">{invoice.city}</TableCell>
            <TableCell className="text-right">

              <Button variant="destructive" className="ml-2"
              onClick={()=> deleteUser(invoice.id)}
              >
                Delete
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
        </TableRow>
      </TableFooter>
    </Table>


              <Dialog>
      <form>
        <DialogTrigger render={<Button variant="outline">Open Dialog</Button>} />
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">Name</Label>
              <Input id="name-1" name="name" value={name} onChange={(e) => setName(e.target.value)} />
            </Field>
            <Field>
              <Label htmlFor="email-1">Email</Label>
              <Input id="email-1" name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>

    </div>
  )
}

export default Users