import React from 'react'


const CardData = () => {
  return (
    <div className='flex ' >
      <div className='border p-4 rounded-lg shadow-lg w-80 m-8'>
        <img src="https://m.media-amazon.com/images/I/6154Bwvu4vL._AC_UF894,1000_QL80_.jpg" alt="" />
        <h2 className='text-xl font-bold mt-4'>Anime </h2>
      </div>
        <div className='border p-4 rounded-lg shadow-lg w-80 m-8'>
        <img src="https://play-lh.googleusercontent.com/UV4ptzFCTi4sprj3kA1FXpQuGMjl7oFhWHUOqPH5cNgwcmiatn3KNfZ7DTInLZbPzvdR6AElXJj2Encuwmga" alt="" />
        <h2 className='text-xl font-bold mt-4'>Car</h2>
      </div>
       <div className='border p-4 rounded-lg shadow-lg w-80 m-8'>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQca_aRrd_E6Qgh_Q1FneyHcPgLva3PSto9Vox-rqVobA&s=10" />
        <h2 className='text-xl font-bold mt-4'>Bike</h2>
      </div>
    </div>
  )
}


export default CardData



