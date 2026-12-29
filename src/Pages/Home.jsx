// EN: Home page component that displays the main landing view with the Slider banner.
// HI: Home page component hai jo main landing screen par Slider banner show karta hai.

// EN: Import React library and the reusable Slider component.
// HI: React library aur reusable Slider component ko import kiya gaya hai.
import React from 'react'
import Slider from '../components/Slider'
import CategoryFilter from '../components/CategoryFilter'
import Shop from './Shop'

// EN: Functional component defining the Home page UI.
// HI: Functional component jo Home page ka UI return karta hai.
const Home = () => {
  return (
    <div>
      {/* EN: Render the image/content slider on the home page. */}
      {/* HI: Home page par image/content slider display karta hai. */}
      <Slider />
      <CategoryFilter />
      <Shop />
    </div>
  )
}

// EN: Export the Home component as the default export for routing.
// HI: Home component ko default export kiya gaya hai taaki routes mein use ho sake.
export default Home