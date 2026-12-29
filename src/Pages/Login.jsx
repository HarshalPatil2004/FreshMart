// EN: File - Login.jsx | User login page that authenticates against JSON Server and saves the session in localStorage.
// HI: File - Login.jsx | User login page jo JSON Server se user verify karta hai aur session localStorage me save karta hai.

// EN: Import React hooks, routing helpers, and page-specific styles.
// HI: React hook, routing helpers aur is page ki CSS file import kar rahe hain.
import React, {useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import '../css/Login.css'
// EN: Login functional component.
// HI: Login functional component definition.
const Login = () => {

  // EN: Router hook for redirecting the user after successful login.
  // HI: Successful login ke baad user ko dusre page par bhejne ke liye useNavigate hook.
  const navigate = useNavigate();

  // EN: State variables for controlled form inputs and loading indicator.
  // HI: Form inputs aur loading status ko track karne ke liye state variables.
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // EN: Handle login form submission, verify credentials via JSON Server API, and store session.
  // HI: Login form submit handle karta hai, JSON Server API se credentials check karta hai aur session save karta hai.
  const handleLogin = async (e) => {
    // EN: Prevent default browser page reload on form submission.
    // HI: Form submit par browser page reload hone se rokta hai.
    e.preventDefault();

    try {
      // EN: Enable loading state to disable button and show progress text.
      // HI: Button disable karne aur progress dikhane ke liye loading true kar rahe hain.
      setLoading(true);

      // EN: Send GET request to JSON Server filtering users by encoded email and password.
      // HI: JSON Server par encoded email aur password ke saath GET request bhej rahe hain.
      // Get user from JSON Server
     const response = await fetch(
  `http://localhost:5000/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
);

      // EN: Throw an error if the HTTP response status is not OK.
      // HI: Agar server response OK nahi hai to error throw kar rahe hain.
      if (!response.ok) {
        throw new Error('Unable to connect to server');
      }

      // EN: Parse JSON array of matching users from the response.
      // HI: Response se matching users ka JSON array nikal rahe hain.
      const users = await response.json();

      // EN: Show error alert and stop if no matching user record was found.
      // HI: Agar koi matching user nahi mila to alert dikha kar yahi stop kar dete hain.
      if (users.length === 0) {
        alert('Invalid Email or Password!');
        return;
      }

      // EN: Extract the first matching user object.
      // HI: Pehle matching user object ko pick kar rahe hain.
      const loggedInUser = users[0];

      // EN: Build a sanitized session object (excluding password) and save it in localStorage.
      // HI: Password hata kar safe session object bana rahe hain aur localStorage me store kar rahe hain.
      // Store user information in localStorage
      const userSession = {
        id: loggedInUser.id,
        name: loggedInUser.name,
        email: loggedInUser.email,
        phone: loggedInUser.phone
      };

      localStorage.setItem(
        'loggedInUser',
        JSON.stringify(userSession)
      );

      // EN: Notify the user of success and navigate back to the home page.
      // HI: Login success ka alert dikha kar user ko home page par navigate kar rahe hain.
      alert('Login Successful!');

      navigate('/');

    } catch (error) {
      // EN: Log unexpected network/runtime errors and show a friendly alert.
      // HI: Network ya runtime error console me log karke user ko alert dikha rahe hain.
      console.error('Login Error:', error);
      alert('Something went wrong. Please try again!');
    } finally {
      // EN: Reset loading state regardless of success or failure.
      // HI: Success ho ya error, finally me loading wapas false kar rahe hain.
      setLoading(false);
    }
  };

  // EN: Render the login page UI with centered card and form.
  // HI: Centered card aur form ke saath login page ka UI render kar rahe hain.
  return (
    <div className="login-container">
      <div className="login-card">

        {/* EN: Page heading and subtitle. */}
        {/* HI: Page ka title aur subtitle. */}
        <h2>Welcome Back!</h2>
        <p>Login to your FreshMart account</p>

        {/* EN: Login form bound to handleLogin submit handler. */}
        {/* HI: Login form jo submit par handleLogin call karta hai. */}
        <form onSubmit={handleLogin}>

          {/* EN: Controlled email input field. */}
          {/* HI: Controlled email input field. */}
          <div className="login-form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* EN: Controlled password input field. */}
          {/* HI: Controlled password input field. */}
          <div className="login-form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* EN: Remember me checkbox and Forgot Password navigation link. */}
          {/* HI: Remember me checkbox aur Forgot Password ka link. */}
          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember Me
            </label>

            <Link to="/forgot-password">
              Forgot Password?
            </Link>
          </div>

          {/* EN: Submit button disabled while request is in progress. */}
          {/* HI: Submit button jo request chalte time disable ho jata hai. */}
          <button
            type="submit"
            className="login-submit-btn"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

        </form>

        {/* EN: Link to the registration page for new users. */}
        {/* HI: Naye users ke liye register page ka link. */}
        <div className="login-register-link">
          Don't have an account?
          <Link to="/register"> Register Now</Link>
        </div>

      </div>
    </div>
  );
};

// EN: Export Login component as default for use in app routing.
// HI: App routing me use karne ke liye Login component ko default export kar rahe hain.
export default Login;


