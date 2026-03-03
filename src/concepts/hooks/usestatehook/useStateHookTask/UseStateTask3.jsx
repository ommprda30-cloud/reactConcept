import React, { useState } from "react";
import { CiTextAlignCenter } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import Table from "./Table";

const UseStateTask33=()=>{
    const [userData,setUserData]=useState([])

    const fdata=async () => {
    setloading(true)
        try{
            const data = await fetch("https://api.github.com/users")
            const res = await data.json()
            setTimeout(()=>{
                 
            })
            setUserData(res)
        } catch (error) {
            console.log(error);
            
        }
    }
    

    return(
        <div>
           UserStateTask3

           <button onClick={fdata}>Fetch Data</button>

           <Table userData={userData}/>
        </div>
    )
    
}

export default UseStateTask3