import { useContext, useState } from 'react';
import { useLoaderData, useParams } from 'react-router'
import { Projectcontext } from './ProjectContext';

function BookDetails() {
    const Datas = useLoaderData()
    
    const params = useParams()

  
    const [Active ,setActive] = useState(false)
    const ID = params.id;
    const Exist = Datas.find( Data => Data.bookId == ID);
    const { ReadHandle , WishHandle} = useContext(Projectcontext);
   
    

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-5 p-10  '>
        <div className=' bg-gray-100 p-5' >
            <img className='w-1/2 mx-auto my-auto ' src={Exist.image} alt="" />
        </div>
        <div className=' space-y-4 p-10'>
          <h2 className='font-bold text-2xl'>{Exist.bookName}</h2>
          <p className='font-semibold text-gray-600'>By : {Exist.author}</p>
          <p className='font-semibold text-gray-600'>{Exist.category}</p>
          <p className='text-black font-bold'>Review : <span className='text-gray-600 font-semibold'>{Exist.review}</span></p>
          
          <div className='flex gap-5'>
            <p className='text-black font-bold'>Tags :</p>
            {
              Exist.tags?.map((data , index) => {
                return(
                  <button key={index} className="badge badge-soft badge-success">{data}</button>
                )
              })
            }
            
            </div>

            <table>
              <tbody>
              <tr>
                <td className='font-semibold text-gray-600'>Number Of Pages : </td>
                <td className='text-black font-bold px-10'>{Exist.totalPages}</td>
              </tr>
              <tr>
                <td className='font-semibold text-gray-600'>Publisher : </td>
                <td className='text-black font-bold px-10'>{Exist.publisher}</td>
              </tr>
              <tr>
                <td className='font-semibold text-gray-600'>Year of Publishing : </td>
                <td className='text-black font-bold px-10'>{Exist.yearOfPublishing}</td>
              </tr>
              <tr>
                <td className='font-semibold text-gray-600'>Rating : </td>
                <td className='text-black font-bold px-10'>{Exist.rating}</td>
              </tr>
              </tbody>
              
            </table>
            <div className='flex gap-5 items-center'>
              <button onClick={() => {setActive(false),ReadHandle(Exist)}} className={`btn ${Active === false? 'btn-success , text-white':'btn , text-black'} `}>Read Book</button>
            <button onClick={() => {setActive(true) , WishHandle(Exist)}} className={`btn ${Active === true? 'btn-success , text-white':'btn, text-black'} `}>Wish List</button>
            </div>
           
        
        
        </div>



     
    </div>
  )
}

export default BookDetails