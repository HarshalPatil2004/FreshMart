import React, {useEffect, useState} from 'react'
import {Link, useParams} from 'react-router-dom'
import '../css/ProductDetails.css'
import {useCart} from '../Context/CartContext'

const ProductDetails = () => {
  const {id} = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [addToCart] = useCart()



  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`http://localhost:5000/products/${id}`);
        if (!response.ok) {
          throw new Error('product not found')
        }
        const data = await response.json();
        setProduct(data)
      }
      catch (error) {
        console.log('product details error', error)

      } finally {
        setLoading(false)
      }
    };
    fetchProduct()
  }, [id])

  if (loading) {
    return <h3>Loading product...</h3>

  }
  if (!product) {
    return (
      <div className='container my-5 text-center'>
        <h3>Product not found</h3>
        <Link to='/shop'>Back to Shop</Link>

      </div>
    )
  }

  return (
    <div className='container my-5'>
      <div className="row align-items-center">
        <div className="col-md-6">
          <img src={product.image}
            className='product-details-image' />


        </div>
        <div className="col-md-6">
          <h2>{product.name}</h2>
          <h4 className='text-success'>
            &#8377;{product.price}/{product.unit}
          </h4>
          <p>{product.description}</p>
          <p><strong>Availability : </strong>
            {product.stock > 0 ? 'In Stock' : 'Out Of Stock'}</p>
          <button onClick={() => addToCart(product)} className='btn btn-success' disabled={!product || product.stock <= 0}>Add To Cart</button>
          <button className='btn btn-danger'>Add To Wishlist</button>
          <br /><br />
          <Link to='/shop'>Back To Shop</Link>
        </div>
      </div>

    </div>
  )
}

export default ProductDetails