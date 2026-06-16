import React from 'react'


const Reg = () => {
  return (
    <div>
      <h1 className='text-3xl font-bold mb-4 mt-12'>Welcome to Registration Page</h1>
      <input type="text" placeholder='Name' className='border p-2 rounded w-80 ' />
      <br /><br />
       <input type="number" placeholder='Age' className='border p-2 rounded w-80 ' />
        <br /><br />
         <input type="text" placeholder='Place' className='border p-2 rounded w-80 ' />
      <br /><br /> <input type="text" placeholder='Password' className='border p-2 rounded w-80 ' />
      <br /><br />
      <button className='bg-blue-500 text-white px-4 py-2 rounded'>Register</button>
    </div>
  )
}


export default Reg



