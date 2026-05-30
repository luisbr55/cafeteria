import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router";
import About from "./pages/About";
import Terms from "./pages/Terms";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home/Home";
import CityDetail from "./pages/CityDetail/CityDetail";
import EditCity from "./pages/EditCity/EditCity";



createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/cities/:id" element={<CityDetail />} />
          <Route path="/cities/:id/edit" element={<EditCity />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
