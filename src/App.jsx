import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



function App() {
  const [name, setName] = useState("Alx")

  return ( 
      <div className="card">
        <NameButton name={name} setName={setName} />
        <NameButton name={name} setName={setName} />
        <NameButton name={name} setName={setName} />
        <NameButton name={name} setName={setName} />
        <NameButton name={name} setName={setName} />
        <NameButton name={name} setName={setName} />
         
        
        // Sure 
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>  
  )
}

function NameButton({ name, setName }){

  return (
    <button onClick={() => setName("Ellen")}>
      Name is {name}
    </button>
  )
}

export default App
