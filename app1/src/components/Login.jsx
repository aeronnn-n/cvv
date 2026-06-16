import React from 'react'

const Login = () => {
  return (
    <div>
    <h1>Welcome to Login Page</h1>
    <input type="text" placeholder='username'/>
    <br /><br />
    <input type="password" placeholder='password'/>
    <br /><br />
    <button>Login</button>
    
    <h1 className='text-2xl font-bold mb-6'>Welcome to login page</h1>
     <input type="text" placeholder='username' classname='border'/>
    <br /><br />
    <input type="password" placeholder='password'/>
    <br /><br />
    <button>login</button>
    <br /><br />
    </div>
  )
}

export default Login
