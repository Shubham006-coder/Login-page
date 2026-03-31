import { useState } from "react"
function Login(){

    const[user ,setUser]= useState({
        UserName:'',
        Password:''
    })

    const handleSubmit= (e) =>{
        e.preventDefault()
        console.log('login')

        const formData ={
            UserName : user.UserName,
            Password : user.Password
        }
        console.log(formData)
    }

    const handleChange = (e) =>{
        const {name ,value} = e.target

        setUser((prev)=> ({...prev,[name]:value}))
    }

    return(
        <form onSubmit={handleSubmit}>
            <label htmlFor="">UserName</label>
            <input type="text" value={user.UserName} onChange={handleChange} name="UserName"/>
            <br/>
            <label htmlFor="">Password</label>
            <input type="text" value={user.Password} onChange={handleChange} name="Password"/>
            <br/>
            <button>Login</button>
        </form>
    )
}
export default Login
