import { useState } from 'react'
import users from './Components/Data'
import Cards from './Components/Cards'

function App() {

  return (
    <div>
      <div className="grid grid-cols-4  max-auto ml-[1rem] mr-[1rem] max-[1250px]:grid-cols-3
  max-[900px]:grid-cols-2
  max-[900px]:grid-cols-2 gap-4
  max-[600px]:grid-cols-1 max-[600px]:gap-4"> 
      {users.map((elem)=>{
        return (
          <Cards key={elem.id} name={elem.name} role={elem.role} />
        )
      })}
      </div>
      
      
    </div>
  )
}

export default App
