import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./routes/MainLayout";
import ControlComponents from "./components/pages/home";
import Trips from "./components/pages/Trips";
import TripDetail from "./components/pages/TripDetail";
import Login from "./components/pages/Login";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <ControlComponents />,
        },
        {
          path: "trips",
          element: <Trips />,
        },
        {
          path: "/tripDetails/:id",
          element: <TripDetail />,
        },
        {
          path: "login",
          element: <Login />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router}></RouterProvider>;
};

export default App;
