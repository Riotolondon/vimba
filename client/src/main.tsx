import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { initFirebaseAnalytics } from "./lib/firebase";

createRoot(document.getElementById("root")!).render(<App />);

// Fire-and-forget; no-op in dev or unsupported browsers.
void initFirebaseAnalytics();
