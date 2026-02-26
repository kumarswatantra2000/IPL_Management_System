import { createBrowserRouter } from "react-router-dom";
import Layout from "./Layout";
import LandingPage from "./components/LandingPage";
import NotFound from "./components/NotFound";
import Home from "./navbar/Home";
// import 


const router=createBrowserRouter([
    {
        path: "/",
        element:<Layout />,
        children:[
            {
                path: " ",
                index: true,
                element:<LandingPage />
            },
            {
                path: "/",
                element: <Home />
            },
            

            {
                path: "#",
                element: <NotFound />
            }
        ]
    }
]);

export default router;
