import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useCallback } from 'react';

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setnumberAllowed] = useState(false);
  const [specialCharAllowed, setspecialCharAllowed] = useState(false);
  const [Password, setPassword] = useState("");

const passwordManger=useCallback(()=>{
 let pass="";
 let str="asadgjhfkhfrkwrhjkAKETRTJROIJ";
 if(numberAllowed) str+="123456789";
 if(specialCharAllowed) str+="@!#^%$*()";
 for (let i = 0; i < array.length; index++) {
  let char = Math.floor((Math.random()*str.length+1));
  pass=str.charAt(char);
 }
 setPassword(pass)
},[length,numberAllowed,specialCharAllowed,setPassword])
  
    

  return (
<div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-800'>

</div>
  )
}

export default App
