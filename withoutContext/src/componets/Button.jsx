import React from 'react'
import Componets1 from './Componets1';

const Button = ({count}) => {
    return (
        <div>

            <button><Componets1 count={count} />  i am button</button>

        </div>
    )
}

export default Button;
