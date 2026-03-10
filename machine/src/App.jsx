import { useState } from 'react'
import { BrowserRouter, Routes, Route} from 'react-router-dom'

import Register from './components/Register'
import './components/reg.css'
import Login from './components/Login'
import './components/login.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
    <BrowserRouter>
       <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/login" element={<Login />} />
     

    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
