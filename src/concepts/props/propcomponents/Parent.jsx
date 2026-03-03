import React from "react";
import Child from "./Child";


const Parent=()=>{
    return(
        <div id='parent' className='parent'>

             <Child name="Sundari" age={22} email="kavya@gmail.com"/>
             <Child name="Kamla" age={23} email="kamla@gmail.com"/>
             <Child name="Mala" age={24} email="mala@gmail.com"/>

        </div>
    )      
    
}

export default Parent