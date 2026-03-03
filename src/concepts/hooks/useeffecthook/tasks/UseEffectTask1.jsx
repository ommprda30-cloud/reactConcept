import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import Table from './Table'

const UseEffectTask1 = () => {

  const [products, setProducts] = useState([])

  const fdata = async () => {
    try {
      const response = await fetch("https://fakestoreapi.com/products")
      const data = await response.json()
      setProducts(data)
    } catch (error) {
      toast.error("failed to load the data", { position: "top-center" })
    }
  }

  useEffect(() => {
    fdata()
  }, [])

  
  const handleDelete = (id) => {
    const updatedProducts = products.filter((product) => product.id !== id)
    setProducts(updatedProducts)
    toast.success("Product deleted", { position: "top-center" })
  }

  
  const handleAsc = () => {
    const sorted = [...products].sort((a, b) => a.id - b.id)
    setProducts(sorted)
  }


  const handleDesc = () => {
    const sorted = [...products].sort((a, b) => b.id - a.id)
    setProducts(sorted)
  }

  return (
    <div>
      <div style={{ marginBottom: "10px" }}>
        <button onClick={handleAsc}>Ascending</button>
        <button onClick={handleDesc} style={{ marginLeft: "10px" }}>
          Descending
        </button>
      </div>

      {
        products.length === 0
          ? <h1>loading....</h1>
          : <Table products={products} handleDelete={handleDelete} />
      }
    </div>
  )
}

export default UseEffectTask1