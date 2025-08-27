
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Register from './components/Register'
import Home from './components/Home'
import Login from './components/Login'
function App() {


  return (
    <>
      <BrowserRouter>
      <Home/>
      <Routes>
        <Route path="/Home" element= {<Home/>}/>
        <Route path="/Login" element= {<Login/>}/>
        <Route path="/Register" element= {<Register/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
