
  import "./instrument";

  import * as Sentry from "@sentry/react";
  import { createRoot } from "react-dom/client";
  import App from "./app/App.tsx";
  import "./styles/index.scss";

  createRoot(document.getElementById("root")!).render(
    <Sentry.ErrorBoundary fallback={<p>Something went wrong.</p>}>
      <App />
    </Sentry.ErrorBoundary>
  );
