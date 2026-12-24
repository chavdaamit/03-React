import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { lazy, Suspense } from "react";

// Normal Import
import LoadingPage from "./components/ui/LoadingPage";
import Booking from "./components/pages/Booking";
import ProtectedRoute from "./routes/ProtectedRoute";
import MyBookings from "./components/pages/MyBookings";

// Lazy Loading
const MainLayout = lazy(() => import("./routes/MainLayout"));
const ControlComponents = lazy(() => import("./components/pages/home"));
const Trips = lazy(() => import("./components/pages/Trips"));
const TripDetail = lazy(() => import("./components/pages/TripDetail"));
const Login = lazy(() => import("./components/pages/Login"));
const ErrorPage = lazy(() => import("./components/ui/ErrorPage"));

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      errorElement: <ErrorPage />,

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
          path: "tripDetails/:id",
          element: <TripDetail />,
        },
        {
          path: "login",
          element: <Login />,
        },
        {
          element: <ProtectedRoute />,
          children: [
            {
              path: "booking/:id",
              element: <Booking />,
            },
            {
              path: "my-bookings",
              element: <MyBookings />,
            },
          ],
        },
      ],
    },
  ]);

  return (
    <Suspense fallback={<LoadingPage />}>
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default App;
