import React from "react";
import { Link } from "react-router-dom";

function ProductGrid({products}) {

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <Link to={`/product/${product._id}`} key={product._id} className="flex flex-col items-start mx-4 space-y-2 shadow p-4 rounded">
          <img
            src={product.images[0].url}
            alt={product.images[0].alt}
            className="w-full object-cover"
          />
          <h2 className="text-lg font-semibold"> {product.name} </h2>
          <div>
            <span> {product.price} </span>
            <span className="line-through text-gray-500 ml-10">
              {product.originalPrice}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default ProductGrid;
