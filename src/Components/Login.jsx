import React from 'react'
import './Login.css'
import { useState } from 'react'
import {useNavigate} from 'react-router-dom'

export default function Login({onClose, onShowSignup}) {
    const[phone,setPhone]=useState("");
    const[pwd1,setpwd1]=useState("");
     const[pwd2,setpwd2]=useState("");
 function Number(e){
var p=e.target.value
        if(!/^[0-9]*$/.test(p)){
            alert("Please enter number only!")
            return;
           
        }
      
     
         setPhone(p)
    }
function pwdcheck1(e){
    var pwd1=e.target.value 
    setpwd1(pwd1)}

function pwdcheck2(e){
    var pwd2=e.target.value 
    setpwd2(pwd2)
}
function check(){
  if(phone.length<10){
    alert("Enter 10 digit mobile number")
    return;
  }
  if(pwd1=='' || pwd2==''){
    alert("Passwords must be filled!!")
  }
  else if(pwd1.length<6){
    alert("Passwords must be 6 digits")
  }
    else if(pwd1 != pwd2){
alert("Passwords do not match")
return;
    }
}
function previous(){
  if (onClose) {
    onClose()
    return
  }
 
  
}
const navigate=useNavigate()
  return (<>
  <div className='LoginBackground'>
    <div className='Loginpage'>
      <i className="fa-regular fa-x" style={{position:'absolute', right:'20px', top:'20px', cursor:'pointer', zIndex:1101, fontSize:'24px'}} onClick={previous}></i>
      <h2 style={{backgroundColor:'white', margin:'0 0 20px 0'}}>Welcome to Sign In</h2>
      <input placeholder='Mobile Number' type='tel' value={phone} maxLength={10}style={{backgroundColor: 'rgba(234, 244, 252, 1)', height: '30px',width:'250px',borderRadius:'6px',borderColor:'rgba(234,244,252,1)',}} required onChange={Number}/>
      <input type='password' placeholder=' Enter 6-digit Password' value={pwd1}style={{backgroundColor: 'rgba(234, 244, 252, 1)', height: '30px',width:'250px',borderRadius:'6px',borderColor:'rgba(234,244,252,1)',marginTop:'25px'}} required onChange={pwdcheck1}/>
      <input type='password' placeholder=' Re-Password' value={pwd2}style={{backgroundColor: 'rgba(234, 244, 252, 1)', height: '30px',width:'250px',borderRadius:'6px',borderColor:'rgba(234,244,252,1)',marginTop:'25px'}} required onChange={pwdcheck2}/>
      <br/><br/>
      <button style={{backgroundColor:'blue', width:'62px',height:'30px',color:'white'}} className='Login' onClick={check}>Login</button><br/><br/>
      <div className='Signuph'>New user? <span onClick={() => { if(onClose){ onClose(); } if(onShowSignup){ onShowSignup(); } else { navigate('/Signup') } }}>Sign up</span></div>
    </div>
  </div>
  </>
  )
}

        