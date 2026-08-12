import React, { useEffect, useRef, useState } from "react";
import { FaFilter } from "react-icons/fa";
import FilterSidebar from "../components/products/FilterSidebar";
import SortOptions from "../components/products/SortOptions";
import ProductGrid from "../components/products/ProductGrid";


function CollectionPage() {
  const [products, setProducts] = useState([]);
  const [isFilterbarOpen, setIsFilterBarOpen] = useState(false);
  const sideBarRef = useRef(null);

  const toggleFilterBar = () => {
    setIsFilterBarOpen(!isFilterbarOpen);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (sideBarRef.current && !sideBarRef.current.contains(e.target)) {
        setIsFilterBarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const fetchProducts = [
      {
        _id: 20,
        name: "Mayam Jacket",
        price: 143,
        originalPrice: 185,
        images: [
          {
            url: "https://picsum.photos/200?random=28",
            alt: "maryam",
          },
        ],
      },
      {
        _id: 21,
        name: "Mayam Jacket",
        price: 143,
        originalPrice: 185,
        images: [
          {
            url: "https://picsum.photos/200?random=29",
            alt: "maryam",
          },
        ],
      },
      {
        _id: 22,
        name: "Mayam Jacket",
        price: 143,
        originalPrice: 185,
        images: [
          {
            url: "https://picsum.photos/200?random=30",
            alt: "maryam",
          },
        ],
      },
      {
        _id: 23,
        name: "Mayam Jacket",
        price: 143,
        originalPrice: 185,
        images: [
          {
            url: "https://picsum.photos/200?random=31",
            alt: "maryam",
          },
        ],
      },
      {
        _id: 24,
        name: "Mayam Jacket",
        price: 143,
        originalPrice: 185,
        images: [
          {
            url: "https://picsum.photos/200?random=32",
            alt: "maryam",
          },
        ],
      },
      {
        _id: 25,
        name: "Mayam Jacket",
        price: 143,
        originalPrice: 185,
        images: [
          {
            url: "https://picsum.photos/200?random=33",
            alt: "maryam",
          },
        ],
      },
    ];

    setProducts(fetchProducts);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row z">
      {/* mobile side bar icon */}
      <div className="flex items-center justify-center lg:hidden py-2">
        <button
          onClick={toggleFilterBar}
          className="flex gap-3 border bg-gray-100 hover:bg-gray-400 px-20 py-2 rounded-2xl"
        >
          <FaFilter className="w-5 h-5" /><span> filter </span>
        </button>
      </div>

      {/* filter side bar */}
      <div
        className={`bg-white transition-transform z-50 duration-300 fixed inset-y-0 
            left-0 w-80 shadow-2xl overflow-y-auto lg:static lg:translate-0 ${
          isFilterbarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        ref={sideBarRef}
      >
        <FilterSidebar />
      </div>

        {/* sort options */}
      <div className="grow p-4">
        <h2 className="uppercase text-2xl font-bold">All Collections</h2>
        <SortOptions />
        <ProductGrid products={products} />
      </div>
    </div>
  );
}

export default CollectionPage;
