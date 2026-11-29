import React, { lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { PageLoader } from "./shared/PageLoader/PageLoader";

const RootPage = lazy(() => import("./pages/RootPage"));
const NotFound = lazy(() => import("./pages/NotFound/NotFound"));

function App() {
  console.log("App");

  const routes = createBrowserRouter([
    {
      path: "/",
      element: <RootPage />,
    },
    {
      path: "*",
      element: <NotFound />,
    },
  ]);

  return (
    <>
      <React.Suspense fallback={<PageLoader />}>
        <RouterProvider router={routes} />
      </React.Suspense>
    </>
  );
}

export default App;
