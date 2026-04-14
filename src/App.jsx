import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom";
import HomePage from "./HomePage";
import PriceChecker from "./PriceChecker";
import ApiPractice from "./ApiPractice";

function Layout() {
  return (
    <div>
      <nav style={{ padding: "10px", background: "#333", color: "#fff" }}>
        <Link to="/" style={{ marginRight: "10px", color: "#fff" }}>Home</Link>
        <Link to="/price-checker" style={{ marginRight: "10px", color: "#fff" }}>Price Checker</Link>
        <Link to="/api-practice" style={{ color: "#fff" }}>API Practice</Link>
      </nav>
      <Outlet />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="price-checker" element={<PriceChecker />} />
          <Route path="api-practice" element={<ApiPractice />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}