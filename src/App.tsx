import React, { lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { PageLoader } from "./shared/PageLoader/PageLoader";

const RootPage = lazy(() => import("./pages/RootPage"));

function App() {
  console.log("App");

  const routes = createBrowserRouter([
    {
      path: "/",
      element: <RootPage />,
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
