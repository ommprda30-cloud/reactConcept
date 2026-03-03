import React, { useState } from "react";

const UseStateTask1 = () => {
    const[proposal,SetProposal]=useState()

    const acceptProposal=()=>{
        SetProposal(true)
    }
    const rejectproposal=()=>{
        SetProposal(false)
    }
    const reset=()=>{
        SetProposal(null)
    }
    return(
        <div className='mainbox'>
            <div class></div>
        </div>
    )
}

export default UseStateTask1