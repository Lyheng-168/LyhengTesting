import { createBrowserRouter, RouterProvider } from "react-router-dom"
import RootLayout from "./Layout/RootLayout"
import Home from "./pages/Home.jsx"
import ProductDetail from "./pages/ProductDetail.jsx"
const router = createBrowserRouter([
  {
    path:"/",
    element:<RootLayout/>,
    children:[
      {
        index:true,
        element: <Home/>
      },
      {
        path:":id",
        element:<ProductDetail/>
      }
      ,
      {
        path:"service",
        element: <h2>Service Page</h2>
      },
      {
        path:"accessories",
        element: <h2>Accesories Page</h2>
      },
      {
        path:"about",
        element: <h2>About Page</h2>
      }
    ]
  }
])
const App = () => {
  return (
   <>
    <RouterProvider router={router}></RouterProvider>
   </>
  )
}

export default App