import { createBrowserRouter } from "react-router-dom";
import Layout from "./Layout";
import LandingPage from "./components/LandingPage";
import NotFound from "./components/NotFound";
import Home from "./navbar/Home";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: "home",
        element: <Home />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default router;
