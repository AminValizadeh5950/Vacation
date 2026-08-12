import React from "react";
import { Link } from "react-router-dom";

function ManageProducts() {
  const products = [
    {
      _id: 111,
      name: "shirt",
      sku: 10,
      price: 110,
    },
    {
      _id: 112,
      name: "T-shirt",
      sku: 17,
      price: 180,
    },
  ];
  return (
    <div className="max-w-6xl mx-5 mt-10">
      <h2 className="text-2xl py-8 px-4 font-semibold">Products Management</h2>
      <table className="w-full lg:w-4/5">
        <thead className="text-left uppercase bg-gray-300">
          <tr>
            <th className="py-2 pl-2">name</th>
            <th className="py-2 pl-2">sku</th>
            <th className="py-2 pl-2">price</th>
            <th className="py-2 pl-2">options</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((product) => (
              <tr>
                <td className="pt-2 pl-2">{product.name}</td>
                <td className="pt-2 pl-2">{product.sku}</td>
                <td className="pt-2 pl-2">{product.price}</td>
                <td className="pt-2 pl-2">
                    <div className="flex items-center gap-1">
                        <Link to={`/admin/products/${product._id}/edit`} className="bg-yellow-500 hover:bg-yellow-600 text-white 
                        rouded-lg py-1 px-3 hover:cursor-pointer">edit</Link>
                        <button className="bg-red-600 hover:bg-red-700 text-white 
                        rouded-lg py-1 px-3 hover:cursor-pointer">delete</button>
                    </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4}>there is no products yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ManageProducts;
