import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
const Singhup = () => {
  let [show,setshow]=useState({})
	let [data,Setdata]=   useState({
	  name:"",
	  email:"",
	  passWord:""
	})
	function fun1(e){
		
	  let  {name,value}=    e.target
	  Setdata({...data,[name]:value})
	  console.log(data);
	}
	async function fun2(){
	  setshow({data})
	  console.log(show);
	  let response= await axios.post("http://localhost:4000/create",data);
       console.log("res dekho",response.data);	  
	 
	}


  return (
<div className='min-h-screen bg-black text-white flex  items-center gap-6 flex-col justify-center'>

  <div>
    <span className='italic text-4xl font-semibold text-white mx-5'>Instagram</span>
    <br></br>
    <br></br>
  <input name='name' value ={data.name} onChange={fun1} type='name' placeholder='enter your name' style={{background:"gray", padding:"7px 12px",borderRadius:"10px"}}></input>
<br></br>
<br></br>
<input name="email" onChange={fun1}  value={data.email} type='email' placeholder='enter your email' style={{background:"gray", padding:"7px 12px",borderRadius:"10px"}}></input>
<br></br>
<br></br>
<input name="passWord" onChange={fun1} value={data.passWord} type='password' placeholder='Password' style={{background:"gray", padding:"7px 12px",borderRadius:"10px"}}></input>
<br></br>
<br></br>
<br></br>
<button onClick={fun2} style={{ background:"blue",color:"white",border:"2px solid white",padding:"7px 80px",borderRadius:"10px"}}>Sign in</button>
<br></br>
<br></br>

<p className='mx-5'> have an account?<Link to="/">Log in</Link></p>
</div>


  </div>  )
}

export default Singhup





