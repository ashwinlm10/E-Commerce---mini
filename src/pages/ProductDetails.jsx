import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { products } from '../data/products'
import { CartContext } from '../context/CartContext'

const ProductDetails = () => {

    const {id} = useParams()

    const {addToCart} = useContext(CartContext)

    const product = products.find((item) => item.id === Number(id))
    if(!product){
        return <h3>Product not found</h3>
    }

  return (
    <div>
        <h1>Product Details</h1>
        <h1>{product.id}</h1>
        <img src={product.image} alt={product.name} className="detail-img" />
        <h2>{product.name}</h2>
       <h3>₹{product.price}</h3>
       <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  )
}

export default ProductDetails