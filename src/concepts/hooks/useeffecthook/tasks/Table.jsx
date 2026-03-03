import React from 'react'
import "./table.css"

const Table = ({ products, handleDelete }) => {
  return (
    <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Product Name</th>
          <th>Product Image</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {products.map((product) => (
          <tr key={product.id}>
            <td>{product.id}</td>
            <td>{product.title}</td>
            <td>
              <img
                src={product.image}
                alt={product.title}
                width="50"
              />
            </td>
            <td>
              <button onClick={() => handleDelete(product.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default Table