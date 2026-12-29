// EN: File - Register.jsx | User registration page that validates passwords, checks existing email, and saves a new user to JSON Server.
// HI: File - Register.jsx | User registration page jo password match check karta hai, duplicate email check karta hai aur JSON Server me naya user save karta hai.

// EN: Import React hook, routing helpers, and page-specific styles.
// HI: React hook, routing helpers aur is page ki CSS file import kar rahe hain.
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../css/Register.css'
// EN: Register functional component (note: named Reagister in existing code).
// HI: Register functional component (note: existing code me naam Reagister likha hai).
const Reagister = () => {
  // EN: Router hook to redirect the user to the login page after registration.
  // HI: Registration ke baad user ko login page par redirect karne ke liye useNavigate hook.
  const navigate=useNavigate()
  // EN: Single state object storing all registration form fields.
  // HI: Registration form ke saare fields store karne ke liye ek hi state object.
  const [formData,setFormData]=useState({
    name:'',
    email:'',
    phone:'',
    password:'',
    confirmPassword:''
  })
  // EN: Loading flag to disable the submit button during API requests.
  // HI: API request chalte waqt submit button disable karne ke liye loading state.
  const [loading,setLoading]=useState(false)
// EN: Generic input change handler updating the matching field in formData via computed property name.
// HI: Har input ke change par uske name ke hisab se formData state ko update karne wala handler.
const handleChange=(e)=>{
  const{name,value}=e.target
  setFormData({
    ...formData,[name]:value
  })
}
// EN: Handle registration form submission: validate passwords, check duplicate email, POST new user, reset form, and redirect.
// HI: Registration submit handle karta hai: password match check, duplicate email check, naya user POST, form reset aur login page redirect.
const handleRegister=async(e)=>{
  // EN: Prevent default browser page reload on form submission.
  // HI: Form submit par browser page reload hone se rokta hai.
  e.preventDefault()
  // EN: Validate that password and confirmPassword match before calling the API.
  // HI: API call se pehle check kar rahe hain ki password aur confirmPassword same hain ya nahi.
  if(formData.password!==formData.confirmPassword){
    alert('pasword does not match')
    return;
  }
  try{
    // EN: Turn on loading state while network requests run.
    // HI: Network request chalte waqt loading true kar rahe hain.
    setLoading(true)
    // EN: Check JSON Server if the email is already registered.
    // HI: JSON Server me check kar rahe hain ki yeh email pehle se registered hai ya nahi.
    // EN: Note - existing code uses `$(encodedURIComponent(...))` instead of `${encodeURIComponent(...)}`, so it is sent literally as written.
    // HI: Note - existing code me `${encodeURIComponent(...)}` ki jagah `$(encodedURIComponent(...))` likha hai, isliye logic unchanged rakha gaya hai.
    //check existing email
   const checkResponse = await fetch(
  `http://localhost:5000/users?email=$(encodedURIComponent(formData.email))`
);
  // EN: Throw error if the email lookup request failed.
  // HI: Agar email check request fail ho jaye to error throw kar rahe hain.
  if(!checkResponse.ok){
    throw new Error('unable to check email')
  }
 
  // EN: Parse response array and block registration if an account already exists.
  // HI: Response array read karke agar user already exist karta hai to registration rok dete hain.
  const existingUser=await checkResponse.json()

  if(existingUser.length>0){
    alert('Email already resgistered')
    return;
  }

  // EN: Send POST request to JSON Server to create the new user record (without confirmPassword).
  // HI: JSON Server par POST request bhej kar naya user create kar rahe hain (confirmPassword ko exclude karke).
  //new registration
  const response=await fetch('http://localhost:5000/users',{
    method:'POST',
    headers:{
      'Content-Type':"application/json"
    },
    body:JSON.stringify({
      name:formData.name,
      email:formData.email,
      phone:formData.phone,
      password:formData.password

    })
  })
  // EN: Throw error if creating the user failed.
  // HI: Agar naya user save nahi ho paya to error throw kar rahe hain.
  if(!response.ok){
    throw new Error('Registration Failed')
  }
  // EN: Parse created user response, log it, alert success, clear form, and navigate to /login.
  // HI: Created user ka response read/log karke success alert dikhate hain, form clear karte hain aur /login par bhejte hain.
  const data=await response.json()
  console.log("register data",data)
  alert("Registration successful")
  setFormData({
     name:'',
    email:'',
    phone:'',
    password:'',
    confirmPassword:''
  })
  navigate('/login')

    }
  catch(error){
    // EN: Log error details and display a generic failure alert.
    // HI: Error console me log karke user ko generic error alert dikha rahe hain.
    console.log(error)
    alert("something went wrong")


  }
  finally{
    // EN: Always turn off loading state after try/catch finishes.
    // HI: Request complete hone ke baad (success ya error) loading false kar rahe hain.
    setLoading(false)
  }
}

  // EN: Render the registration page UI with centered card and form inputs.
  // HI: Centered card aur form inputs ke saath registration page ka UI render kar rahe hain.
  return (
    <div className='register-container'>
      <div className="register-card">
        {/* EN: Page heading and subtitle. */}
        {/* HI: Page ka title aur subtitle. */}
        <h2>Create account</h2>
        <p>Join FreshMart and enjoy groceries</p>
        {/* EN: Registration form bound to handleRegister submit handler. */}
        {/* HI: Registration form jo submit par handleRegister call karta hai. */}
        <form onSubmit={handleRegister}>
          {/* EN: Full name input field. */}
          {/* HI: Full name input field. */}
          <div className="register-form-group">
            <label>Full Name</label>
            <input
            type='text'
            name='name'
            placeholder='Enter your Full Name'
            value={formData.name}
            onChange={handleChange}
            required
            />
            

          </div>

           {/* EN: Email address input field. */}
           {/* HI: Email address input field. */}
           <div className="register-form-group">
            <label>Email</label>
            <input
            type='email'
            name='email'
            placeholder='Enter your email'
            value={formData.email}
            onChange={handleChange}
            required
            />
            </div>

             {/* EN: Mobile number input field. */}
             {/* HI: Mobile number input field. */}
             <div className="register-form-group">
            <label>Mobile Number</label>
            <input
            type='text'
            name='phone'
            placeholder='Enter your Mobile Number'
            value={formData.phone}
            onChange={handleChange}
            required
            />
            

          </div>
           {/* EN: Password input field. */}
           {/* HI: Password input field. */}
           <div className="register-form-group">
            <label>Password</label>
            <input
            type='password'
            name='password'
            placeholder='Enter your Password'
            value={formData.password}
            onChange={handleChange}
            required
            />
            

          </div>
           {/* EN: Confirm password input field for validation check. */}
           {/* HI: Password confirm karne ke liye input field. */}
           <div className="register-form-group">
            <label>Confirm Password</label>
            <input
            type='password'
            name='confirmPassword'
            placeholder='Confirm your password'
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            />
            

          </div>
    {/* EN: Submit button disabled while registration request is running. */}
    {/* HI: Submit button jo registration request chalte time disable rehta hai. */}
    <button type='submit' className='register-submit-btn'
    disabled={loading}>
      {loading?"Registering":"create account"}

    </button>
        </form>
        {/* EN: Link to the login page for existing users. */}
        {/* HI: Pehle se registered users ke liye login page ka link. */}
        <div className="register-login-link">
          Alredy have an account?
          <Link to='/login'>Login</Link>
        </div>
      </div>
      
    </div>
  )
}

// EN: Export Reagister component as default for use in app routing.
// HI: App routing me use karne ke liye Reagister component ko default export kar rahe hain.
export default Reagister