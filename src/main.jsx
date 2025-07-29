import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { InputProvider } from "./appContext/InputContext.jsx";

createRoot(document.getElementById("root")).render(
  <InputProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </InputProvider>
);
