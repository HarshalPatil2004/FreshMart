// File: src/components/Slider.jsx
// EN: Homepage Bootstrap carousel slider that fetches promotional banners from the local API.
// HI: Homepage ka Bootstrap carousel slider jo local API se promotional banners fetch karta hai.

// EN: Import React hooks, Router Link, and custom slider stylesheet.
// HI: React hooks, Link component, aur slider CSS file import kar rahe hain.
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../css/slider.css'

// EN: Slider component rendering auto-sliding banner images with call-to-action captions.
// HI: Auto-sliding banner images aur Shop Now button dikhane wala Slider component.
const Slider = () => {

  // EN: State to hold fetched banner objects and loading status (loading is currently unused in JSX).
  // HI: API se aaye banners store karne aur loading track karne ke liye state (loading abhi JSX mein use nahi hui hai).
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);

  // EN: Fetch banner data from the backend JSON server once when the component mounts.
  // HI: Component mount hone par ek baar local JSON server se banners data fetch karta hai.
  useEffect(() => {
    // EN: Async helper to load banners, handle HTTP errors, and turn off the loading flag.
    // HI: Banners load karne, error handle karne, aur finally loading false karne wala async function.
    const fetchBanners = async () => {
      try {
        const response = await fetch('http://localhost:5000/banners');

        if (!response.ok) {
          throw new Error('Unable to fetch banners');
        }

        const data = await response.json();

        setBanners(data);

      } catch (error) {
        console.log('Banner Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

 
// EN: Render Bootstrap carousel markup with slides and previous/next controls.
// HI: Slides aur prev/next buttons ke saath Bootstrap carousel render karta hai.
return (
  <div
    id="freshMartSlider"
    className="carousel slide"
    data-bs-ride="carousel"
    data-bs-interval="3000"
  >

    {/* EN: Wrapper containing all dynamically rendered banner slides. */}
    {/* HI: Saare dynamically map kiye gaye banner slides ka wrapper. */}
    <div className="carousel-inner">

      {banners.map((banner, index) => (
        <div
          className={`carousel-item ${index === 0 ? 'active' : ''}`}
          key={banner.id}
        >

          {/* EN: Banner background image spanning full carousel width. */}
          {/* HI: Full width banner image. */}
          <img
            src={banner.image}
            className="d-block w-100"
            alt={banner.title}
          />

          {/* EN: Overlay caption displaying banner heading, subtitle, and Shop Now CTA link. */}
          {/* HI: Banner ke upar title, subtitle, aur Shop Now button dikhane wala caption. */}
          <div className="carousel-caption">
            <h2>{banner.title}</h2>
            <p>{banner.subtitle}</p>
             <Link to="/shop" className="btn btn-success">
    Shop Now
  </Link>
          </div>

        </div>
      ))}

    </div>

    {/* EN: Carousel button to navigate to the previous slide. */}
    {/* HI: Pichhle slide par jane ka control button. */}
    <button
      className="carousel-control-prev"
      type="button"
      data-bs-target="#freshMartSlider"
      data-bs-slide="prev"
    >
      <span className="carousel-control-prev-icon"></span>
    </button>

    {/* EN: Carousel button to navigate to the next slide. */}
    {/* HI: Agle slide par jane ka control button. */}
    <button
      className="carousel-control-next"
      type="button"
      data-bs-target="#freshMartSlider"
      data-bs-slide="next"
    >
      <span className="carousel-control-next-icon"></span>
    </button>

  </div>
);

};

// EN: Export Slider as the default export.
// HI: Slider ko default export kar rahe hain.
export default Slider;