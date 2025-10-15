
import React, {useContext} from 'react'
import { CountContext } from '../context/Context'
const Componets1 = () => {
    const count= useContext(CountContext)
  return (

    <div>
{count}
      
    </div>
  )
}

export default Componets1
