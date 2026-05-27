import './App.css' // Ensure this file exists, or change to './index.css' if that's where Tailwind is
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from './component/lib/Home'
import Login from './component/auth/Login'
import SignUp from './component/auth/SignUp'
import Userdesk from './component/user/Userdesk'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login/>} />
        <Route path='/signup' element={<SignUp/>} />
        <Route path='/dashboard' element={<Userdesk/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App   