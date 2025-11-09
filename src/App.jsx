import { useState ,useCallback ,useEffect,useRef} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

function App() {
  const [length,setLength]=useState(8);
  const [numbers,setNumbers]=useState(false);
  const [characters,setCharacters]=useState(false);
  const [password,setPassword]=useState("");

  // useRef hook
  const passwordRef=useRef(null);
  
  const passwordGenerator=useCallback(()=>{
    let pass="";
    let str="QWERTYUIOPLKJHGFDSAZXCVBNMqwertyuioplkjhgfdaszxcvbnm";
    if(numbers)str+="1234567890";
    if(characters)str+="@#!%^&*_";

    for(let i=0;i<length;i++){
      let idx=Math.floor(Math.random()*(Number(str.length))+1);
      pass+=str[idx];
    }
    setPassword(pass);
  },[length,numbers,characters,setPassword])


  const copyPassword=useCallback(()=>{
    passwordRef.current.select();
    window.navigator.clipboard.writeText(password);
  },[password])

  useEffect(()=>{
    passwordGenerator();
  },[length,numbers,characters])

  return (
    <>

    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-800'>
    <h1 className='text-white text-center my-3'> Password Generator </h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        <input 
        type="text" 
        value={password}
        className='outline-none w-full py-1 px-3'
        placeholder='password'
        readOnly
        ref={passwordRef}
        /> 
      <button 
      className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
      onClick={copyPassword}
      >copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input type="range" 

            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e)=>setLength(e.target.value)}
          />
          <label >Length : {length}</label>
        </div>
         <div className='flex items-center gap-x-1'>
          <input 
          type="checkbox" 
          defaultChecked={numbers}
          id="numberInput"
          onChange={()=>{
            setNumbers((prev)=>!prev)
          }}
          />
          <label htmlFor="numberInput">Numbers</label>
         </div>
         <div className='flex items-center gap-x-1'>
          <input type="checkbox" 
          defaultChecked={characters}
          id="charInput"
          onChange={()=>{
            setCharacters((prev)=>!prev);
          }}
          />
          <label htmlFor="charInput">Characters</label>
         </div>
      </div>
    </div>
    </>
  )
}

export default App
