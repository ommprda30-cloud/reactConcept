import axios from 'axios'
import React, { useEffect, useState } from 'react'

const AxiosConcept = () => {
    const[products,setProducts]=useState([])

    //! axios is a library. It is used to handle the api/hhtp request in frontend with minimal code. It is a 3rd party library.
    //! http we have 5 GET-To get the data, POST- TO send the data, PUT- Remove the old obj put the new obj, PATCH- Partially update, DELETE- To delete the data.
    //Promise is a non-blocking code.
    //!Refer an object = data


    const fdata=async () =>{
        const {data}=await axios.get("https://fakestoreapi.com/products")
        setProducts(data)
        
    }

    useEffect(()=>{
        fdata()
    },[])
  return (

    <div>

    <h1>AxiosConcept</h1>
    {
        products.length===0? <h1>Loading....</h1>:products.map((ele,index)=>{
            return(<h1 key={index}>{ele.title}</h1>)
        })
    }

    </div>

  )
}

export default AxiosConcept