import Nav from "./Nav"
import { Route, Routes } from 'react-router-dom'
import Login from './Login'
import Signup from "./Sign up"
import { useState } from 'react'


function App() {
  const [showLogin, setShowLogin] = useState(false)
  const [showSignup, setShowSignup] = useState(false)

  return (
    <>
      <Nav onShowLogin={() => setShowLogin(true)} onShowSignup={() => setShowSignup(true)} />
     

      {showLogin && <Login onClose={() => setShowLogin(false)} onShowSignup={() => { setShowLogin(false); setShowSignup(true); }} />}
      {showSignup && <Signup onClose={() => setShowSignup(false)} onShowLogin={() => { setShowSignup(false); setShowLogin(true); }} />}
    </>
  )
}

export default App
