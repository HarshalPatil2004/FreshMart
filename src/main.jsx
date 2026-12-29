
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import {AuthProvider} from './Context/AuthContext.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import {CartProvider} from './Context/CartContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* EN: Enables client-side navigation using browser history. */}
    {/* HI: Browser history ke zariye client-side routing enable karta hai. */}
    <BrowserRouter>
      {/* EN: Provides authentication state (user, login, logout) to all child components. */}
      {/* HI: Saare child components ko auth state (user, login, logout) provide karta hai. */}
      <AuthProvider>

        <CartProvider>
        <App />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
