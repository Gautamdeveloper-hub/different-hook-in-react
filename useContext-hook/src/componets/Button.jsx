
import React,{useContext}from 'react'
import Componets1 from './Componets1';
import { CountContext } from '../context/Context';


const Button = () => {
    const value= useContext(CountContext)
    return (
        <div>

            <button  onClick={() =>value.setCount((count) => count + 1)}>  <Componets1  />  i am button</button>

        </div>
    )
}

export default Button;
