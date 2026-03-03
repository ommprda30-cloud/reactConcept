import React, { useState } from "react";

const UseStateTask2 = () => {
     const [userData,setUserData]=useState({
        username:"sunadari",
        age:22,
        email:"sunadri@gmail.com",
        phone:123456789,
        gender:"female",
        loc:"BBSR",
        b_group:"B+"
     })
    const {username,age,email,phone,gender,loc,b_group}=userData

    const updateName=()=>{
        const newvalue=prompt("enter your name :")
    setUserData({...userData,username:newvalue})
    }

    return(
        <div className='card'>
            <div className="img">
                L
            </div>
            <div className=""></div>
        </div>
    )
}