import React, {useState,useEffect} from 'react'
import {Link} from 'react-router-dom'
import '../css/CategoryFilter.css'

const CategoryFilter = () => {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    const fetchCtegories = async() => {
      try{
        const response = await fetch('http://localhost:5000/categories')

        if(!response.ok){
          throw new Error("Unable to Fetch Categories")
        }

        const data = await response.json()
        setCategories(data)
      }
      catch(error) {
        console.log('Category Error', error)
      }
    }
    fetchCtegories()
  },[])


  const getCategoryImages = (slug) => {
    const Images = {
      all: '/images/vegetables/onion.jpg',
      fruits: '/images/fruits/grapes.jpg',
      vegetables: '/images/vegetables/carrot.jpg',
      'leafy-vegetables': '/images/leafy-vegetables/coriander.jpg',
      dairy:'/images/dairy/milk.jpg',
      organic:'/images/organic/organic-daliya.jpg'
    };
    return Images[slug];

  }
  return (

      <div className="container my-5 category-section">
        <h2 className="text-center mb-">
          Shop By Grocery
        </h2>
        <div className="row">
          {
            categories.map((category)=>(
              <div className=" col-lg-4 col-md-6 col-sm-4 category-card" key={category.id}>
                <Link to={`/shop category = ${category.slug}`}className = 'category-link'>
                <div className="card">
                  <img src={getCategoryImages(category.slug)} alt={category.name}
                  className='category-image' />
                  <h5>{category.name}</h5>
                </div>
                </Link>
              </div>
            ))
          }
        </div>
      </div>
   
  )
}

export default CategoryFilter