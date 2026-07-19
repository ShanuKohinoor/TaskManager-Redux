
// import { useState } from "react"
// import { Link } from "react-router-dom"

// export default function SignUp(){
//     const [name,setName] = useState('')
//     const [email,setEmail] = useState('')
//     const [password,setPassword] = useState('')
//     const [error,setError] = useState('')


//     const handleSignup=(e)=>{
//        e.preventDefault()

//         if(!name || !email || !password){
//           setError('Please fill all fields') 
//           return 
//         }
//         setError('')

//         console.log({
//             'Name': name,'Email':email,'Password': password
//         });
        

//     }

//     return(
//         <form onSubmit={handleSignup}>
//         <input value={name} placeholder="Enter your Full name" onChange={(e)=>setName(e.target.value)}/>
//         <input value={email} placeholder="Enter your email" onChange={(e)=>setEmail(e.target.value)}/>
//         <input type="password" value={password} placeholder="Enter a password" onChange={(e)=>setPassword(e.target.value)}/>
//         <button type="submit">Sigup</button>
//         <p>{error}</p>
//         <p>Already have an account? <Link to ='/'>Login</Link></p>
//         </form>
//     )
// }