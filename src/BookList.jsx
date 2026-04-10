


import { FaRegStar } from 'react-icons/fa';
import { NavLink, useLoaderData } from 'react-router';





function BookList() {
   const Datas = useLoaderData()
  

  


  return (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-3 w-10/12 mx-auto md:w-full '>
      {
        Datas.map( (Data , index) => {
        return(
        <div key={index} className='border-2 border-gray-400 p-5 space-y-2'>
          <div className='bg-gray-100 rounded-2xl py-5'>
            <img className='w-40 h-50 mx-auto' src={Data.image} alt="BOOK PIC" />
          </div>
          <div className='flex gap-5'>
            {
              Data.tags?.map((data , index) => {
                return(
                  <button key={index} className="badge badge-soft badge-success">{data}</button>
                )
              })
            }

          </div>
          <h3 className='text-2xl font-bold'>{Data.bookName}</h3>
          <p className='text-1xl font-semibold'>By: {Data.author}</p>
          <div className='flex justify-between'>
            <p>Fiction :</p>
            <h5 className='font-bold flex gap-5 items-center'>{Data.rating} <span>< FaRegStar /></span></h5>
          </div>
          <NavLink to={`/BookDetails/${Data.bookId}`} className='btn btn-success btn-outline'>View Details</NavLink>
        </div>
      )})
      }
    </div>
  )
}

export default BookList