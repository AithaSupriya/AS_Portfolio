import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import Portfolio from "./features/Portfolio.jsx";
import "./globals.css";
import "./fonts.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter><Portfolio /></BrowserRouter>
);
