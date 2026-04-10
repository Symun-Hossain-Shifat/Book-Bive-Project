import React, { useContext, useState } from 'react'
import { Projectcontext } from './ProjectContext'
import { HiH3 } from 'react-icons/hi2';

function Boos() {

   const {ReadList , MarkList } = useContext(Projectcontext)
   
   const [Active ,setActive] = useState(false)
   console.log(Active);
  return (
    <div className='container mx-auto py-10'>
      <div className='flex gap-5 items-center'>
              <button onClick={() => {setActive(false)}} className={`btn ${Active === false? 'btn-success , text-white':'btn , text-black'} `}>Read Book</button>
            <button onClick={() => {setActive(true) }} className={`btn ${Active === true? 'btn-success , text-white':'btn, text-black'} `}>Wish List</button>
            </div>
            <div>
              {Active === false?
                ReadList.map(Data => (
                  <div className='flex gap-2 items-center my-10 border-2 border-gray-500 rounded-2xl'>
                  <div className='w-1/10 '><img className='p-4' src={Data.image} alt="" /></div>
                  <div className='w-9/10'>
                    <h3 className='font-bold text-2xl text-black'>{Data.bookName}</h3>
                    <p className='font-semibold text-gray-600'>By : {Data.author}</p>
                    <p className='font-semibold text-gray-600'>{Data.category}</p>
                      <div className='flex gap-5'>
            <div className='flex gap-5'>
            <p className='text-black font-bold'>Tags :</p>
            {
              Data.tags?.map((data , index) => {
                return(
                  <button key={index} className="badge badge-soft badge-success">{data}</button>
                )
              })
            }
            
            </div>
           
            <br />
           
            
            </div>

                  </div>
                </div>
                ))
              :
              MarkList.map(Data => (
                <div className='flex gap-2 items-center p-4 my-10 border-2 border-gray-500 rounded-2xl'>
                  <div className='w-1/10  bg-gray-100 '><img className='p-4' src={Data.image} alt="" /></div>
                  <div className='w-9/10'>
                    <h3 className='font-bold text-2xl text-black' >{Data.bookName}</h3>
                    <p className='font-semibold text-gray-600'>By : {Data.author}</p>
                    <p className='font-semibold text-gray-600'>{Data.category}</p>
                      <div className='flex gap-5'>
            <div className='flex gap-5'>
            <p className='text-black font-bold'>Tags :</p>
            {
              Data.tags?.map((data , index) => {
                return(
                  <button key={index} className="badge badge-soft badge-success">{data}</button>
                )
              })
            }
            
            </div>
           
            <br />
          
            </div>

                  </div>
                </div>
              ))
            }
            </div>
    </div>
  )
}

export default Boos