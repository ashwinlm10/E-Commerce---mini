
import { Link } from 'react-router-dom'
import { products } from '../data/products'

const Products = () => {


  return (
    <div>
        <h1>Products</h1>
        {products.map((items, id) => {
            return(
                <div key={items.id}>
                        <Link to={`/products/${items.id}`}><h5>{items.id}</h5></Link>
                        <Link to={`/products/${items.id}`}><img src={items.image} alt={items.name} className="product-img" /></Link>
                        <Link to={`/products/${items.id}`}><h4>{items.name}</h4></Link>
                    <br/>
                </div>
            )
        })}
    </div>
  )
}

export default Products