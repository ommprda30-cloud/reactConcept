import React from 'react'
import Bike from './Bike'
import PetrolPump from './PetrolPump'
//the component which takes another compnonet as an argument and some functionality and return a new component
const HOC = () => {
  return (
    <div>
        <PetrolPump>
            <Bike name="H2R"/>
        </PetrolPump>


        <Bike name="Splender+"/>
    
    </div>
  )
}

export default HOC