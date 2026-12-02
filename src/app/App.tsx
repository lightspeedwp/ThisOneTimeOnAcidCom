import { RouterProvider } from "react-router";
import * as Sentry from "@sentry/react";
import ErrorBoundary from "../components/ErrorBoundary";
import { router } from "./routes";

export default function App() {
  return (
    <ErrorBoundary>
      <RouterProvider router={router} onError={function reportRouteError(error) {
        Sentry.captureException(error);
      }} />
    </ErrorBoundary>
  );
}
