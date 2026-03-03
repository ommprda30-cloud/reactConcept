import React, { Fragment } from "react";

const ListAndKeys = () =>{
    let arr=['sundari','sheela','mala']
    return(
        <div>
        {
            arr.map((ele,index)=>{
                return(
                    //<h1 key={index}>{ele}</h1>
                    <Fragment key={index}>
                        <h1>{ele}</h1>
                        <p>ii</p>
                    </Fragment>
                )
            })
        }
        </div>
    )
}

export default ListAndKeys

//Keyprops always used to faster the reconsilation process
//To node faster reconsilation process we use keyprops
//To make better reconsilation we use key props
// Always unique key is there for each element
//To target a elememt directly on the real dom is for useRef