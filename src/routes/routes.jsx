import { createBrowserRouter } from "react-router";
import Homelayout from "../Layouts/Homelayout";
import Home from "../Pages/Home";
import Catagory from "../Pages/Catagory";

const router = createBrowserRouter([
    {
        path:"/",
        element:<Homelayout></Homelayout>,
        children:[
            {
                path:"",
                element:<Home></Home>
            },
            {
                path:"/category/:id",
                element:<Catagory></Catagory>
            }
        ]
    },
    {
        path:"/auth",
        element:<h1>Authentication Layout</h1>
    },
    {
        path:"/news",
        element:<h1>News Layout</h1>
    },
    {
        path:"/*",
        element:<h1>Error404</h1>
    }
])
export default router;