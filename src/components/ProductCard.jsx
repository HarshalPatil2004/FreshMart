import React from 'react'
import '../css/ProductCard.css'
import {Link} from 'react-router-dom'

const ProductCard = ({ product }) => {
  return (
    <div className="card h-100 product-card">
      <div className="product-image-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="card-img-top product-image"
          loading="lazy"
        />
      </div>
      <div className="card-body text-center d-flex flex-column">
        <h5 className="card-title">{product.name}</h5>
        <p className="product-price">
          {product.price}/{product.unit}
        </p>
        <p className="product-stock">
          {product.stock > 0 ? 'In Stock' : 'Out Of Stock'}
        </p>
        <Link to={`/product/${product.id}`}
          className="btn btn-success mt-auto w-100"
          disabled={product.stock <= 0}
        >
          View Product
        </Link>
      </div>
    </div>
  )
}

export default ProductCard