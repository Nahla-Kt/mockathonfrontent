import React from 'react'
import { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import axios from 'axios'

function Register() {
const navigate=useNavigate()
    const [formdata,setformdata]=useState({
        name:'',
        email:'',
        pass:'',
        cpass:''
    })

const handlechange=(e)=>{
    setformdata({
        ...formdata,[e.target.name]:e.target.value
    })
}

const handlesubmit=async(e)=>{
    e.preventDefault()
    try{
        const res=await axios.post(`${import.meta.env.VITE_API_URL}register`,formdata)
        console.log(res);

        if(res.status==201){
            alert("Data added successfull")
            navigate("/login")
        }
        else{
            alert("Data added failed")
        }

        
    }catch(error){
            alert("Data added failed")
        


        
    }
}
  return (
    <div className='register'>
        <form className='form' onSubmit={handlesubmit}>
            <h2 className='reg'>User registration</h2>
            <input className='in' type="text" name='name' value={formdata.name} placeholder='enter your name' onChange={handlechange}/>
            <input className='in' type="email" name='email' value={formdata.email} placeholder='enter your email' onChange={handlechange}/>
            <input className='in' type="password" name='pass' value={formdata.pass} placeholder='enter your password' onChange={handlechange}/>
            <input className='in' type="password" name='cpass' value={formdata.cpass} placeholder='confirm password' onChange={handlechange}/>
         <button className='btn' type='submit'>Register</button>
       
       
        </form>
    </div>
  )
}

export default Register