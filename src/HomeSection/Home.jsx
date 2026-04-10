import React, { useState } from 'react'
import BookList from '../BookList'
import { useLoaderData } from 'react-router'

function Home() {
  const Datas = useLoaderData();
 

  
  

  return (
    <div className='container mx-auto py-20 '>
      <section className='bg-gray-100 grid grid-cols-1  md:grid-cols-2 my-5 container mx-auto gap-10 rounded-2xl  py-5'>
        <div className='content-center justify-center mx-5 space-y-3'>
          <h1 className='font-bold text-4xl'>Books to freshen up <br /> your bookshelf</h1>
          <button className='btn btn-success'>View The LIst</button>
        </div>
        <div className=' items-center mx-5 justify-center'>
          <img className='md:w-2/3  md:mx-auto' src="src/assets/hero_img.jpg" alt="Hero Book Pic " />
        </div>
      </section>
      <h2 className='text-center font-bold text-3xl my-10'>Books</h2>
      <BookList  Datas = {Datas}></BookList>

    </div>
  )
}

export default Home