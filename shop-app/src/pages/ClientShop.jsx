import { useState } from "react";
import { Link } from "react-router-dom";

export default function ClientShop() {
  // Read the current product list from LocalStorage (default to empty array)
  const [products, setProducts] = useState(
    JSON.parse(localStorage.getItem("app_products")) || []
  );

  const addNewItem = () => {
    const newItem = { id: Date.now(), name: "Headphones", price: 120 };

    const newList = [...products, newItem];

    setProducts(newList);
    localStorage.setItem("app_products", JSON.stringify(newList));
  };

  return (
    <div className="p-5 bg-blue-50">
      <button
        onClick={addNewItem}
        className="bg-green-600 text-white p-2 rounded"
      >
        + Suggest New Product
      </button>

      <ul className="mt-4 space-y-2">
        {products.map((p) => (
          <li key={p.id} className="p-3 bg-white rounded shadow">
            <Link to={`/product/${p.id}`} className="text-blue-600 font-bold">
              {p.name}
            </Link>
            {p.price && <span className="ml-2 text-gray-500">${p.price}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
