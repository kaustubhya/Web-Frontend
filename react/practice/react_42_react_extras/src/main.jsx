import { StrictMode, lazy } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import Contact_Us from "./components/Contact_Us.jsx";
// import About_Us from "./components/About_Us.jsx";
// import Home from "./components/Home.jsx";

// eslint-disable-next-line no-unused-vars
const wait = (ms) =>
  new Promise(resolve => setTimeout(resolve, ms));

// eslint-disable-next-line react-refresh/only-export-components
const Contact_Us = lazy(() => import('../src/components/Contact_Us.jsx'))
// eslint-disable-next-line react-refresh/only-export-components
const About_Us = lazy(() => import('../src/components/About_Us.jsx'))
// eslint-disable-next-line react-refresh/only-export-components
const Home = lazy(() =>
  import("./components/Home.jsx").then((module) => ({
    default: module.Home,
  }))
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <h1>404 Not Found</h1>,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/about',
        element: <About_Us />
      },
      {
        path: '/contact',
        element: (
          <Contact_Us />
        ),
      }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
