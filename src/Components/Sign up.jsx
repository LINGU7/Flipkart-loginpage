import './Signup.css'
import React from 'react'
import { useState } from 'react'
import {useNavigate } from 'react-router-dom'

export default function Signup({onClose, onShowLogin}) {
  const[email,setEmail]= useState("")
  const[password,SetPassword]=useState("")
  function setmail(e){
var s=e.target.value
setEmail(s)
  }
  
  function Password(e){
var p=e.target.value
SetPassword(p)
  }
  function Email(){

const semail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if(email==''){
  alert("Enter Email address")
}
else if(password ==''){
  alert("Enter the password")
}
 else if(!semail.test(email)){
  alert("Invalid E-mail address")
  return
}}
function previous(){
  if (onClose) {
    onClose()
    return
  }
    
  
}
  


  
  const navigate=useNavigate()
  return (<> 
  <div className='LoginBackground'>
    <div className='Signup'>
      <i className="fa-regular fa-x" style={{position:'absolute', right:'20px', top:'20px', cursor:'pointer', zIndex:1101, fontSize:'24px'}} onClick={previous}></i>
      <h2 style={{backgroundColor:'white', margin:'0 0 20px 0'}}>Welcome to Sign Up</h2>
      <input type='Email' placeholder='Enter your Email address' style={{backgroundColor: 'rgba(234, 244, 252, 1)', height: '30px',width:'250px',borderRadius:'6px',borderColor:'rgba(234,244,252,1)',}} value={email} onChange={setmail}required/>
      <br/><br/>
      <input placeholder='Create your Password' type='Password'style={{backgroundColor: 'rgba(234, 244, 252, 1)', height: '30px',width:'250px',borderRadius:'6px',borderColor:'rgba(234,244,252,1)',}} value={password} onChange={Password}/>
      <button className='Createaccount' onClick={Email}>Create Account</button>
    <h4 className='Alreadyac'>Already have an account? <span onClick={() => { if(onClose){ onClose(); } if(onShowLogin){ onShowLogin(); } else { navigate('/Login') } }}>Sign In</span></h4>
    </div>
  </div>
  </>
  )
}
