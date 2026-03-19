import React from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useState } from 'react'


const Forgot = () => {
    let [email,setemail]=useState('')
    async function fun1() {
      let res=await axios.post("http://localhost:4000/forgot-password",{email})
      console.log(res)  
    }
  return (
	<div className='min-h-screen bg-black text-white flex items-center gap-6 flex-col justify-center'>


 <span className='italic text-4xl font-semibold text-white mx-5'>Instagram</span>
    <br></br>
<input onChange={(e)=>{setemail(e.target.value)}} type='email' placeholder='enter your email' style={{background:"gray", padding:"7px 12px",borderRadius:"10px"}}></input>
<button onClick={fun1} style={{ background:"blue", color:"white",border:"2px solid white",padding:"7px 50px",borderRadius:"10px"}}>Send reset link</button>


  </div>
  )
}

export default Forgot