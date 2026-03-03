import React, { useRef } from "react";
import "./userefhook.css"
const UseRefHookTask1 = () =>{

    const themeRef=useRef()
    const changeTheme=()=>{

        themeRef.current.classList.toggle("dark")
        console.log(themeRef.current.classList.value);
        
    }
    return(
          <div className='homepage remo demo' ref={themeRef}>
            <button onClick={changeTheme}>Theme</button>

            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                 Illum, provident impedit quod pariatur sunt suscipit consequatur amet dolorem eum voluptatem numquam soluta harum optio veniam dolorum? 
                 In tenetur sed nostrum?</p>
               
          </div>
    )
}

export default UseRefHookTask1