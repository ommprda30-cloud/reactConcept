import React from "react";
import { IoHome } from "react-icons/io5";
import { IoLogoWhatsapp } from "react-icons/io";
import nature from "../../assets/nature.jpg"

const Icons_Implement=()=>{
    return(
        <div>
            <h1><IoLogoWhatsapp size={100}  fill="blue"/></h1>
            <IoHome fill="yellow"/>

        <img src={nature} alt="" width={300} />
        </div>

    )
}

export default Icons_Implement