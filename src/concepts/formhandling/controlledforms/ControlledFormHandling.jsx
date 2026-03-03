import React, { useState } from 'react'

const ControlledFormHandling = () => {

    const [formData,setformData]=useState({
        username:"",
        email:"",
        password:"",
        phoneno:"",
        address:""
    })

    const [errors,setErrors]=useState(null)

    const handleInput=(e)=>{
        const {name,value}=e.target
        setErrors(null)
        // setUsername(value)
        setformData({...formData,[name]:value})
        // console.log({name:value});
        
    }

    const handleForm=(e)=>{
        e.preventDefault()
        if(!formData.username){
            setErrors(true)
        }
        setformData({
            username:""
        })
        // console.log(formData);
        
    }
  return (
    <div>
       <form onSubmit={handleForm}>
        <input type="text" placeholder='username' name='username' onChange={handleInput} value={formData.username}/>
        {
            errors? <p style={{color:"red"}}>Username is required <sup>*</sup></p>:""
        }
        <br />
        <input type="email" placeholder='email' name='email' onChange={handleInput} value={formData.email}/>
        {
            errors? <p style={{color:"red"}}>Username is required <sup>*</sup></p>:""
        }
        <br />
        <input type="password" placeholder='password' name='password' onChange={handleInput} value={formData.password}/>
        {
            errors? <p style={{color:"red"}}>Username is required <sup>*</sup></p>:""
        }
        <br />
        <input type="phoneno" placeholder='phoneno' name='phoneno' onChange={handleInput} value={formData.phoneno}/>
        {
            errors? <p style={{color:"red"}}>Username is required <sup>*</sup></p>:""
        }
        <br />
        <input type="address" placeholder='address' name='address' onChange={handleInput} value={formData.address}/>
        {
            errors? <p style={{color:"red"}}>Username is required <sup>*</sup></p>:""
        }
        <br />
        <button>Submit</button>
       </form>
       <h1>{formData.username}</h1>
        <h1>{formData.email}</h1>
         <h1>{formData.password}</h1>
         <h1>{formData.phoneno}</h1>
         <h1>{formData.address}</h1>
    </div>
  )
}

export default ControlledFormHandling