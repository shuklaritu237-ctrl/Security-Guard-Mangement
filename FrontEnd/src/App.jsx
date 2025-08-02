import { createBrowserRouter, RouterProvider, redirect } from "react-router-dom";
import { LogIn } from "./components/LogIn";
import { AdminPage } from "./components/AdminPage";
import { GuardPage } from "./components/GuardPage";
import { ErrorPage } from "./components/ErrorPage";
import { GuardError } from "./components/GuardError";
import { Visitors } from "./components/VisitorsDetails";

// Helper: decode JWT payload
const getTokenPayload = () => {
  const token = sessionStorage.getItem("token");
  if (!token) return null;
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
};

// Loader to protect /admin
const adminLoader = () => {
  const payload = getTokenPayload();
  if (!payload || payload.role !== "Admin") {
    return redirect("/");
  }
  return null;
};

const guardLoader = async () => {
  // Add token verification delay
  await new Promise(resolve => setTimeout(resolve, 50));
  
  const token = sessionStorage.getItem('token');
  if (!token) {
    console.error('No token in sessionStorage');
    throw new Response('Unauthorized', { status: 401 });
  }

  try {
    const response = await fetch("http://localhost:5000/visitors/flatDetail", {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Backend rejection:', errorData);
      throw new Response(errorData.msg || 'Unauthorized', { status: 401 });
    }

    return await response.json();
  } catch (error) {
    console.error('Network error:', error);
    throw new Response('Server error', { status: 500 });
  }
};

const VisitorLoader = async () => {

  const token = sessionStorage.getItem('token');
  const payload = getTokenPayload();
  if (!payload || payload.role !== "Admin") {
    return redirect("/");
  }

  try {
    const response = await fetch("http://localhost:5000/visitors/Details", {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Backend rejection:', errorData);
      console.error(errorData.msg || 'Unauthorized', { status: 401 });
    }

    return await response.json();
  } catch (error) {
    console.error('Network error:', error);
    console.error('Server error', { status: 500 });
  } 
  return null;
}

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
    errorElement: <GuardError />,
  },
  {
    path: '/visitors',
    element: <Visitors />,
    loader: VisitorLoader,
  },
  {
    path: "*",
    element: <ErrorPage />,
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
