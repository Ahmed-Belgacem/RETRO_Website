import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Product from "./pages/Product";
import Retro from "./pages/Retro";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pcs" element={<Catalog category="pcs" />} />
        <Route path="/components" element={<Catalog category="components" />} />
        <Route
          path="/accessories"
          element={<Catalog category="accessories" />}
        />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/retro" element={<Retro />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
