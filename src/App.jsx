
import { useState } from 'react'
import './App.css'
import Nav from './Components/Nav'
import Navbar from './Components/Navbar'

function App() {

  const [nav, setNav] = useState(false)

  return (
    <>

      <div>
        {nav ? <Nav></Nav> : <Navbar></Navbar>}
        {nav === "menu" && <Nav></Nav>}
        {nav === "menubar" && <Navbar></Navbar>}
        <div className='text-center'>

          <div>
            <button onClick={() => setNav(!nav)} className='mt-5 bg-white border-1 border-gray-300 text-black py-1 px-4 rounded-md'>
              {nav ? "Show Navbar" : "Show Nav"}
            </button>
          </div>

          <button onClick={() => setNav("menu")} className='mt-5 mr-5 bg-white border-1 border-gray-300 text-black py-1 px-4 rounded-md'>
            Show Nav
          </button>
          <button onClick={() => setNav("menubar")} className='bg-white border-1 border-gray-300 text-black py-1 px-4 rounded-md'>
            Show Navbar
          </button>
        </div>
      </div>









    </>
  )
}

export default App
