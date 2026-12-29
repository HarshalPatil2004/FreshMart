import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import '../css/shop.css'

const Shop = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [sorting, setSorting] = useState('default')



  const [searchParams] = useSearchParams()
  const selectedCategory = searchParams.get('category') || 'all'

  const searchQuery = searchParams.get('search') || ""


  const categoryMap = {
    vegetable: 'Vegetables',
    fruits: 'Fruits',
    'leafy-vegetable': 'Leafy Vegetables',
    dairy: 'Dairy Products',
    organic: 'Organic Products'
  }

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:5000/products")
        if (!response.ok) {
          throw new Error('unable to fetch products')
        }
        const data = await response.json()
        setProducts(data)
      }
      catch (error) {
        console.log(' product fetching Error', error)
      }
      finally {
        setLoading(false)
      }

    }
    fetchProducts()
  }, [])




  // const filterProducts=selectedCategory==="all"?products:products.filter(
  //   (product)=>product.category===selectedCategory)


  const filterProducts = products.filter((product) => {
    const martchCategory = selectedCategory === 'all' ||
      product.category === categoryMap[selectedCategory]


    const mathcesSearch = (product.name || '').toLowerCase().includes(searchQuery.toLowerCase())

    return martchCategory && mathcesSearch;
  })



  const sortedOptions = [...filterProducts].sort((a, b) => {
    if (sorting === 'low-to-high') {
      return Number(a.price) - Number(b.price)
    }

    if (sorting === 'high-to-low') {
      return Number(b.price) - Number(a.price)
    }
    return 0;
  })

  if (loading) {
    return <h3 className='text-center my-5'> Loading page..</h3>
  }
  return (
    <div className='container my-5'>
      <h2 className='text-center mb-4'>Our Products</h2>

      {
        searchQuery && (
          <p className="text-center">Search Result for: <strong>{searchQuery}</strong></p>
        )
      }

      <div className="sort-container">
        <label htmlFor="sortProducts">Sort By Price</label>
        <select name="" id="sortProducts" value={sorting} onChange={(e) => {
          setSorting(e.target.value)
        }}>
          <option value="default">Default Sorting</option>
          <option value="low-to-high">Price: Low-To-High</option>
          <option value="high-to-low">Price: High-To-Low</option>
        </select>
      </div>
      <div className="row">
        {
          sortedOptions.length > 0 ? (
            sortedOptions.map((product) => (
              <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={product.id}>
                <ProductCard product={product} />
              </div>
            ))
          ) : (
            <h4 className="text-center">No Products Found</h4>
          )
        }
      </div>

      {/* <div className="row">
        {
          filterProducts.length>0?(
            filterProducts.map((product)=>(
              <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={product.id}>
<div className="card h-100 p-3">
  <img src={product.image} alt={product.name} className='card-img-top'
  style={{height:'180px',objectFit:'cover'}}/>
  <div className="card-body text-center">
    <h5>{product.name}</h5>
    <p>{product.price}{product.unit}</p>
    <button className='btn btn-success'>View Product</button>

  </div>
</div>


              </div>
            ))
          ):(
            <h4 className='text-center'>No Products Found</h4>
          )
        }
      </div> */}

    </div>
  )
}

export default Shop