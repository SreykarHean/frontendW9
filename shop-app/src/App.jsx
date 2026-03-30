import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Outlet, Link } from "react-router-dom";
import { staticProducts } from "./data";
import ProductList    from "./pages/ProductList.jsx";
import ProductDetail  from "./pages/ProductDetail.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import ClientShop     from "./pages/ClientShop.jsx";


// Blue nav bar at the top with links to Home and Admin Panel
const ClientLayout = () => (
  <div className="bg-blue-50 min-h-screen">
    <nav className="p-4 bg-blue-600 text-white flex gap-4">
      <Link to="/">Home</Link>
      <Link to="/admin">Admin Panel</Link>
    </nav>
    <div className="p-8">
      <Outlet />
    </div>
  </div>
);


// Dark sidebar on the left with links to Dashboard and Back to Store
const AdminLayout = () => (
  <div className="flex min-h-screen bg-gray-900 text-white">
    <aside className="w-64 p-6 bg-black flex flex-col gap-4">
      <Link to="/admin">Dashboard</Link>
      <Link to="/">Back to Store</Link>
    </aside>
    <div className="p-8 flex-1">
      <Outlet />
    </div>
  </div>
);

function App() {

  useEffect(() => {
    if (!localStorage.getItem("app_products")) {
      localStorage.setItem("app_products", JSON.stringify(staticProducts));
    }
   
    if (!localStorage.getItem("app_user")) {
      localStorage.setItem("app_user", JSON.stringify({ name: "Admin" }));
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
       
        <Route path="/" element={<ClientLayout />}>
         
          <Route index element={<ProductList />} />
       
          <Route path="product/:id" element={<ProductDetail />} />
       
          <Route path="shop" element={<ClientShop />} />
        </Route>

      
        <Route path="/admin" element={<AdminLayout />}>
      
          <Route index element={<AdminDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
