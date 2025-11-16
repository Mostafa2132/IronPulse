import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Home from "./Pages/Home/Home";
import ExercisesDetails from "./Pages/ExercisesDetails/ExercisesDetails";
import NotFound from "./Pages/NotFound/NotFound";
import ExercisesById from "./Pages/ExercisesById/ExercisesById";
import Programs from "./Pages/Programs/Programs";
import Trainers from "./Pages/Trainers/Trainers";
import Plans from "./Pages/Plans/Plans";
import Contact from "./Pages/Contact/Contact";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/programs",
        element: <Programs />,
      },
      {
        path: "/trainers",
        element: <Trainers />,
      },
      {
        path: "/plans",
        element: <Plans />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      { path: "exercises/:muscle", element: <ExercisesDetails /> },
      { path: "exById/:id", element: <ExercisesById /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

// Create a client
const queryClient = new QueryClient();

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={routes} />
      </QueryClientProvider>
    </>
  );
}

export default App;
