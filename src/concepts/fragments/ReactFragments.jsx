import React, { Fragment } from "react";

const ReactFragments = () => {
    let arr=['sundari','sheela','leela']
    return(
        <>
           {/* <ul>
               {
                arr.map((ele)=>{
                    return(
                        <>
                            <li>{ele}</li>
                            <a href="">"{ele}</a>
                        </>
                    )
                })
               }
           </ul> */}

           <Fragment>
                <h1>hii</h1>
           </Fragment>

        </>
    )
}

export default ReactFragments       

//Fragments are used as a wrapper container and it wll not create a node. (<>  </>)
//It will not accept any attribute.
//Empty fragment act like a wrapper container and will not create a node in the dom.
//Two fragments:- Empty Fragments and React Fragments
