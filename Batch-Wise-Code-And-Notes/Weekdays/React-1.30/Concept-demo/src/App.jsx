import React ,{useEffect, useState} from 'react'

function App() {
  const [count,setcount]=useState();

  
  useEffect(()=>{
    console.log("Count:" + count);
  },[count])
  return (
    <div>
      useEFFECT
    <div>UseEFFECT IN react</div>
    <button onClick={()=>setcount(count+1)}>Update</button>
    </div>
  )
}

export default App