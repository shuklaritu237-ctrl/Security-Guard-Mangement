import { createBrowserRouter, RouterProvider, redirect  } from "react-router-dom";
import { LogIn } from "./components/LogIn";
import { AdminPage } from "./components/AdminPage";
import { GuardPage } from "./components/GuardPage";
import { ErrorPage } from "./components/ErrorPage";

// Loader to protect /admin (only Admin can access)
const adminLoader = () => {
  const role = sessionStorage.getItem("userRole");
  if (!role) return redirect("/");            
  if (role !== "Admin") return redirect("/");  
  return null;
};

// Loader to protect /guard (Admin or Guard can access)
const guardLoader = () => {
  const role = sessionStorage.getItem("userRole");
  if (!role) return redirect("/"); 
  return null;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <LogIn />,
  },
  {
    path: "/admin",
    element: <AdminPage />,
     loader: adminLoader,
  },
  {
    path: "/guard",
    element: <GuardPage />,
    loader: guardLoader,
  },
  {
    path: "*",
    element: <ErrorPage />
  }
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
