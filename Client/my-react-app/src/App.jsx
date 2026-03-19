// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


import React from 'react'
import Homeinsta  from './Homeinsta'
import Singhup from './Singhup'
import Forgot from './Forgot'
import Reset from './Reset'
import Upload from './Upload'
import UI from './UI.jsx'
import Profile from './Profile'
import { Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <div>
      {/* <h1 className='bg-red-800'>My React App</h1> */}
      <Routes>
        <Route path='/' element={<Homeinsta/>} /> 
        <Route path='/signup' element={<Singhup/>} />
        <Route path='/forgot' element={<Forgot/>} />
        <Route path= '/reset/:token' element={<Reset/>}></Route> 
        <Route path= '/upload' element={<Upload/>} />
        <Route path= '/UI' element={<UI/>} />
        <Route path='/profile' element={<Profile/>} />
      </Routes>
    </div>
  )
}

export default App