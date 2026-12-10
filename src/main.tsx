
  import "./instrument";

  import * as Sentry from "@sentry/react";
  import { createRoot } from "react-dom/client";
  import { injectSpeedInsights } from "@vercel/speed-insights";
  import App from "./app/App.tsx";
  import "./styles/index.scss";

  injectSpeedInsights();

  createRoot(document.getElementById("root")!).render(
    <Sentry.ErrorBoundary fallback={<p>Something went wrong.</p>}>
      <App />
    </Sentry.ErrorBoundary>
  );
