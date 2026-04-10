import React, { createContext, useState } from 'react'


export const Projectcontext = createContext();


function ProjectBookContext ({children}) {
    const [MarkList , setMarkList] = useState([]);
    const [ReadList , setReadList] = useState([]);
    const ReadHandle = (Exist) => {
     const IsExist = ReadList.find( data => data.bookId == Exist.bookId);
      if(IsExist){
        alert('This Is Already Marked as Read');
        return;
      }else{
        setReadList([...ReadList , Exist]);
      }
    }
    console.log(ReadList);
    const WishHandle = (Exist) => {
     const IsExist = MarkList.find( data => data.bookId == Exist.bookId);
      if(IsExist){
        alert('This Is Already Marked as Wish');
        return;
      }else{
        setMarkList([...MarkList , Exist]);
      }
    }
    console.log(MarkList);
  const data = { MarkList , setMarkList , ReadList , setReadList , ReadHandle , WishHandle};

  return <Projectcontext.Provider value={data}>
    {children}
  </Projectcontext.Provider>
}

export default ProjectBookContext;