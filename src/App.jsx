import { useState } from 'react'
import { BrowserRouter as Router , Route,  Routes } from "react-router"
import {Login} from './components/Login'
import SignUp from './components/Signup'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <Router>
        <Routes>
          <Route path='/' element={<Login />}>Go To</Route>
          <Route path='/SignUp' element={<SignUp />}>Go To</Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
