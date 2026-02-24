import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./Home.jsx";
import About from "./About.jsx";
import ProductDetail from "./data/ProductDetail.jsx";
import Image from "./Image.jsx";
import DataLayout from "./data/DataLayout.jsx";
import ProductSearch from "./data/ProductSearch.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/image/*" element={<Image />} />
        <Route path="data" element={<DataLayout />}>
          <Route path="about" element={<Image />} />
          <Route path="products/search" element={<ProductSearch />} />
          <Route path="home" element={<Home />} />
          <Route path="products/:id/detail/:detail/:nama" element={<ProductDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
