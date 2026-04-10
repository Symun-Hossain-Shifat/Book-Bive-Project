import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router'
import Layout from './Layout'
import Home from './HomeSection/Home'
import Books from './Books'
import Graph from './Graph'
import BookDetails from './BookDetails'
import ProjectBookContext from './ProjectContext'



const Router = createBrowserRouter([
  {
    path:'/',
    element: <Layout></Layout>,
    children:[
      { index: true,loader:() => fetch('/booksData.json'),element: <Home></Home> },
      {path:'Books',  element:<Books></Books>},
      {path: 'Graph' , element: <Graph></Graph>},
      {path : '/BookDetails/:id' ,loader:() => fetch('/booksData.json'), element:<BookDetails></BookDetails>}
      
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProjectBookContext>
    <RouterProvider router = {Router}></RouterProvider>
    </ProjectBookContext>
    
  </StrictMode>,
)
