import {} from "lucide-react"
import {useState} from "react"

export function RegisterForm(){

  // what state do i need 
  const [firstName,SetFirstName]=useState("")

  const [lastName,SetLastname]=useState("")

  const [email,SetName]=useState("")
  const [password,SetPassword] =useState("")
  const [confirmPassword,SetConfirmPassword]=useState("")
  const [agree,SetAgree]=useState(false)
  const [success,SetSuccess]=useState("")
  const [errorMessage,SetErrormessage]=useState("")
  const [loading,SetLoading]=useState(false)

  // handlesubmit 

  const HandleSubmit=(e)=>{
    SetLoading(false)

    e.preventDefault()

    try {
      
    } catch (error) {
      
    }finally {
      SetLoading(false)
    }


  }




}
