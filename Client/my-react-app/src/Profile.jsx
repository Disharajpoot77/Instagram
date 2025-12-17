import React from 'react'
import { Link } from 'react-router-dom'

import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import mee1 from './mee1.jpg'
import Sidebar from './Sidebar';

const Profile = () => {
  const [user, setUser] = useState(null);     // backend se /me
  const [posts, setPosts] = useState([]);     // backend se /my-posts
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 🔒 Agar token nahi to login pe bhej do
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/");
  }, [navigate]);

  // 🟢 Profile + posts fetch
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const fetchData = async () => {
      try {
        const [meRes, postsRes] = await Promise.all([
          axios.get("http://localhost:4000/me", {
            headers: { Authorization: token },
          }),
          axios.get("http://localhost:4000/my-posts", {
            headers: { Authorization: token },
          }),
        ]);

        setUser(meRes.data);
        setPosts(
          postsRes.data.map((p) => ({
            _id: p._id,
            ImgUrl: p.imgUrl, // backend field -> frontend ImgUrl
          }))
        );
      } catch (err) {
        console.error("PROFILE FETCH ERROR:", err);
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          navigate("/");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  if (loading) {
    return (
      <div className="bg-black min-h-screen flex text-white">
       
        <div className="flex-1 ml-[245px] flex items-center justify-center">
          <p className="text-gray-400">Loading profile...</p>
        </div>
      </div>
    );
  }

  // if (!user) {
  //   return (
  //     <div className="bg-white min-h-screen flex text-white">
     
  //       <div className="flex-1 ml-[245px] flex items-center justify-center">
  //         <p className="text-gray-400">User not found.</p>
  //       </div>
  //     </div>
  //   );
  // }

  // Backend se aaya user
  const {
    name,
    email,
    followersCount,
    followingCount,
  } = user;

  const postsCount = posts.length;




  return (
	<div className='flex bg-black text-white min-h-screen w-full gap-10'>
    <Sidebar/>
         {/* <div className="w-1/6 border-r border-gray-800 p-5 flex flex-col gap-6 text-lg">
             <h1 className="text-3xl font-bold mb-6"> Instagram</h1>
             <Link to="/UI"><button className="hover:text-black cursor-pointer w-48 bg-pink-500 rounded-xl p-1">Home</button></Link>
             <Link to="/profile"><button className="hover:text-black cursor-pointer bg-pink-500 w-48 rounded-xl p-1">Profile</button></Link>
            <button className="hover:text-black cursor-pointer bg-pink-500 rounded-xl p-1">Explore</button>
           <button className="hover:text-black cursor-pointer bg-pink-500 rounded-xl p-1">Reels</button>
            <button className="hover:text-black cursor-pointer bg-pink-500 rounded-xl p-1">Messages</button>
             <button className="hover:text-black cursor-pointer bg-pink-500 rounded-xl p-1">Notifications</button>
             <Link to="/upload"><button className="hover:text-black cursor-pointer w-48 bg-pink-500 rounded-xl p-1">Upload</button></Link>
             {/* <a className="hover:text-blue-600 cursor-pointer">Profile</a> */}
           {/* </div> */ }


    <div className=' ml-60 flex '>
      <div className='w-150 h-40 rounded-full border-4 border-pink-500 overflow-hidden'>
      <img src={mee1} alt="Profile" className='w-full h-full object-cover' />
      </div>
      <div className='ml-10'>
      <h1 className=' font-bold text-3xl mt-5'>Disharajpoot._.77</h1>
      <div className='flex gap-10 mt-5 font-bold'> 
        <div>posts</div>
        <div>followers</div>
      <div>following</div>
      </div>
        <div className='flex gap-18 mt-5 font-bold text-xl'> 
          <div>22</div>
        <div>361</div>
      <div>1</div>
      </div>



      <div className='mt-40 '>
      
 <div className="grid grid-cols-3 gap-1 md:gap-6 mt-4">
             {posts.map((post, i) => (
              <div key={post._id || i} className="group relative cursor-pointer">
                <img
                  src={post.ImgUrl}
                  className="w-full h-full object-cover aspect-square"
                  alt="post"
                />
              </div>
            ))}
          </div>


      </div>
     
</div>
      <div>posts</div>
      </div>
      
  </div>
  )
}

export default Profile