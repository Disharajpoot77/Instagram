import React, { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import Sidebar from './Sidebar'
import { createClient } from "@supabase/supabase-js"
const supabaseUrl = "https://hoeovfdbpakgmcqvkzoz.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhvZW92ZmRicGFrZ21jcXZrem96Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MDA2MDQsImV4cCI6MjA3OTI3NjYwNH0.8Nkd8v15tJPXR9JvyftNoF0AxXZpp4Z7sgOz-zotE0M";
const supabase = createClient(supabaseUrl, supabaseKey);



const Upload = () => {
	let [Img,setImg]=useState(null)
	function Filechange(e){
		setImg(e.target.files[0])
		console.log(Img,"immggggg")
	}
	
  async function send() {
    if (!Img) {
      alert("Please select an image first!");
      return;
    }

    try {
      // 1️⃣ Upload image to Supabase
        const { data, error } = await supabase.storage
  .from("Insta")
  .upload("insta_images/" + Img.name, Img, { upsert: true });

      if (error) throw error;

      // 2️⃣ Get public URL
      const imgUrl = `${supabaseUrl}/storage/v1/object/public/Insta/insta_images/${Img.name}`;
      console.log("Image URL:", imgUrl);
      await axios.post("http://localhost:4000/upload",
     { imgUrl },
        {headers:{Authorization: localStorage.getItem("token")}}, );
      alert("Image uploaded successfully!");
      setImg(null); // Reset the selected image





	} catch (error) {
    
	  console.error("Error uploading image:", error.message);
	  alert("Error uploading image: " + error.message);
	}
  }

  return (
<div className='flex'>
   <Sidebar/>
      {/* <div className="bg-black w-1/5 border-r border-gray-800 p-5 flex flex-col gap-6 text-lg">
          <h1 className="text-3xl text-white font-bold mb-6"> Instagram</h1>
          <Link to="/UI"><button className="hover:text-black cursor-pointer w-50 bg-pink-500 rounded-xl p-1">Home</button></Link>
          // <Link to="/profile"><button className="hover:text-black cursor-pointer w-50 bg-pink-500 rounded-xl p-1">Profile</button></Link>
         <button className="hover:text-black cursor-pointer bg-pink-500 rounded-xl p-1">Explore</button>
        <button className="hover:text-black cursor-pointer bg-pink-500 rounded-xl p-1">Reels</button>
         <button className="hover:text-black cursor-pointer bg-pink-500 rounded-xl p-1">Messages</button>
          <button className="hover:text-black cursor-pointer bg-pink-500 rounded-xl p-1">Notifications</button>
          <Link to="/upload"><button className="hover:text-black cursor-pointer w-50 bg-pink-500 rounded-xl p-1">Upload</button></Link>
          {/* <a className="hover:text-blue-600 cursor-pointer">Profile</a> */}
        {/* </div> */}



<div className="bg-black h-screen w-full flex flex-col items-center justify-center text-white">

  <label className="text-lg mb-4 font-semibold">Upload Image</label>

  <input
    type="file"
    onChange={Filechange}
    className="p-2 bg-gray-800 rounded-lg border border-gray-600 cursor-pointer hover:border-white transition"
  />

  <button
    onClick={send}
    className="mt-6 bg-white text-black px-6 py-2 rounded-xl font-semibold hover:bg-gray-300 transition"
  >
    Upload
  </button>

</div>
</div>


  )
}

export default Upload