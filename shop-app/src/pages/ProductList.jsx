import { useState } from "react";
import { Link } from "react-router-dom";

export default function ProductList() {
  
  const [products] = useState(
    JSON.parse(localStorage.getItem("app_products")) || []
  );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Product Store</h1>
      <ul className="space-y-3">
        {products.map((p) => (
          <li key={p.id} className="p-4 bg-white rounded shadow flex justify-between items-center">
            <div>
              <p className="font-bold text-lg">{p.name}</p>
              <p className="text-gray-500">${p.price}</p>
            </div>
           
            <Link
              to={`/product/${p.id}`}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              View Details
            </Link>
          </li>
        ))}
      </ul>

      
      <div className="mt-6">
        <Link to="/shop" className="text-blue-500 underline">
          → Go to Client Shop (suggest a product)
        </Link>
      </div>
    </div>
  );
}
