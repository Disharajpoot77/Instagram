import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const Homeinsta = () => {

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
	 let  response = await axios.post("http://localhost:4000/login",data);
	 console.log( "server res", response.data.token);
	 localStorage.setItem("token", response.data.token);
	 
	}


  return (
	<div  className='min-h-screen bg-black text-white flex  items-center gap-20 '>

  <div id='left' className='mx-5'>
    <div>
      <img src='https://assets-global.website-files.com/606f0f264b85d33857310b57/618ec5ac6aed6c8a417e2a76_Tw1s95ms1LCeSUF3-zW8viXMYNKlzVF6cp73soYlJYksRigEODTV451iD1BDQrc649ghe7wbaQFeLfnopgiqhJCAALyFr_iYtj0quZtTDbV7UKBhcduopAxobGqlt6DwRv0o-f-a.gif'></img>
    </div>
  </div>

  <div id='right' className='mx-8'>
    <span className='italic text-4xl font-semibold text-white mx-5'>Instagram</span>
    <br></br>
    <br></br>
<input  name='email'  value={data.email}  onChange={fun1} type='email' placeholder='enter your email' style={{background:"gray", padding:"7px 10px",borderRadius:"10px"}}></input>
<br></br>
<br></br>
<input  name='passWord'  value={data.passWord}  onChange={fun1} type='password' placeholder='Password' style={{background:"gray", padding:"7px 10px",borderRadius:"10px"}}></input>
<br></br>
<br></br>
<br></br>

<button onClick={fun2} style={{ background:"blue",color:"white",border:"2px solid white",padding:"5px 80px",borderRadius:"10px"}}>Login</button>
<br></br>
<br></br>
<p className='text-blue-800 mx-2'><Link to={"/forgot"}>Forgotten your password?</Link></p>
<br></br>
<p className='mx-4'>Don't have an account???
  <Link to="/signup" className='mx-15 text-white bg-blue-700 ' style={{borderRadius:"4px",border:"2px solid white"}}>Signup</Link></p>
</div>


  </div>
  )
}

export default Homeinsta



