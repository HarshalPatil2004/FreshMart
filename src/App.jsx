// File: src/App.jsx
// EN: Root application component that renders the persistent Navbar and route outlet.
// HI: Main root component jo hamesha dikhne wala Navbar aur page routes render karta hai.

// EN: Import React state hook, styles, routing setup, and Navbar component.
// HI: React ka useState hook, styles, routing component, aur Navbar import kar rahe hain.
import { useState } from 'react'
// import './index.css'
import './App.css'
import AppRoute from './Routes/AppRoute'
import Navbar from './components/Navbar'

// EN: Main App component combining navigation and all application pages.
// HI: Main App component jo navigation aur saare pages ko jodta hai.
function App() {
  // EN: Default Vite template counter state (currently unused).
  // HI: Vite template ka default counter state (abhi use nahi ho raha hai).
  const [count, setCount] = useState(0)

  // EN: Render the Navbar globally above the route-matched page component.
  // HI: Har page ke upar Navbar aur uske neeche current route ka page render karte hain.
  return (
    <>
    {/* EN: Top navigation bar visible across all pages. */}
    {/* HI: Top navigation bar jo har page par dikhai deta hai. */}
    <Navbar />
    
    {/* EN: Route definitions that switch pages based on the URL. */}
    {/* HI: URL ke hisaab se alag-alag pages dikhane wala router component. */}
      <AppRoute />
    </>
  )
}

// EN: Export App as the default component for main.jsx.
// HI: main.jsx mein use karne ke liye App ko default export kar rahe hain.
export default App
