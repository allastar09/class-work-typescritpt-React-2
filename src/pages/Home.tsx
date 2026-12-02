  import { Button } from "../components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "../components/ui/field"
import { Input } from "../components/ui/input"
import axios from "axios"
import { useState } from "react"

const Home = () => {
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
    <div className="flex flex-col gap-3 w-72 m-auto mt-[100px]">
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="fieldgroup-email">Email</FieldLabel>
         <Input
          id="fieldgroup-email"
          type="email"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-[200px]"
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="fieldgroup-password">Password</FieldLabel>
        <Input id="fieldgroup-password" type="password" placeholder="Password"  className="w-[200px]" value={password} onChange={(e) => setPassword(e.target.value)}/>
        <FieldDescription>
          
        </FieldDescription>
      </Field>
      <Field orientation="horizontal">
        <Button type="reset" variant="outline">
          Reset
        </Button>
        <Button type="submit" onClick={auth}>
          Submit
        </Button>
      </Field>
    </FieldGroup>
      
    </div>
  )
}

export default Home
