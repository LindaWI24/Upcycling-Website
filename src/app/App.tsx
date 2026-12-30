import { RouterProvider } from "react-router";
import { router } from "./routes";
import { Suspense } from "react";
import { LoadingScreen } from "./components/LoadingScreen";

export default function App() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <RouterProvider router={router} />
    </Suspense>
  );
}