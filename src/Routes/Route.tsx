import { createBrowserRouter } from "react-router";
import MainLayOut from "../Layout/MainLayOut";
import Home from '../Pages/Home';
import Shop from '../Pages/Shop';
import AboutUs from '../Pages/AboutUs';
import ContactUs from '../Pages/ContactUs';
import Blog from '../Pages/Blog';
import Pages from '../Pages/Pages';


export const route = createBrowserRouter([
    {
        path: '/',
        element: <MainLayOut />,
        children: [
            {
                path: '/',
                element: <Home/>
            },
            {
                path: '/shop',
                element: <Shop />
            },
            {
                path:'/page',
                element: <Pages />
            },
            {
                path:'blog',
                element:<Blog />
            },
            {
                path:'/about',
                element:<AboutUs />
            },
            {
                path:'/contact',
                element:<ContactUs />
            }
        ]
    }
]);

export default route;
