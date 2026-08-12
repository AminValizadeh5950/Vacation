import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function FilterSidebar() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    category: "",
    gender: "",
    size: [],
    color: "",
    material: [],
    brand: "",
    minPrice: 0,
    maxPrice: 100,
  });

  const categories = ["top wear", "botton wear"];
  const colors = ["orange", "blue", "red", "black", "white", "pink", "yellow"];
  const genders = ["men", "women"];
  const sizes = ["xs", "sm", "md", "lg", "xl", "xxl"];
  const materials = ["cotton", "wool", "denim", "silk", "linen", "viscose"];
  const brands = ["Adidas", "Hermès", "Louis Vuitton", "Chanel", "Dior"];
  const [priceRange, setPriceRange] = useState([0, 100]);

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    setFilters({
      category: params.category || "",
      gender: params.gender || "",
      size: params.size ? params.size.split(",") : [],
      color: params.color || "",
      material: params.material ? params.material.split(",") : [],
      brand: params.brand || "",
      minPrice: params.minPrice || 0,
      maxPrice: params.maxPrice || 100,
    });

    setPriceRange([0, params.maxPrice || 100]);

    console.log(params);
  }, [searchParams]);

  const handleFilterChange = (e) => {
    const { name, value, checked, type } = e.target;
    let newFilters = { ...filters };

    if (type === "checkbox") {
      if (checked) {
        newFilters[name] = [...(newFilters[name] || []), value];
      } else {
        newFilters[name] = newFilters[name].filter((item) => item !== value);
      }
    } else {
      newFilters[name] = value;
    }

    setFilters(newFilters);
    updateUrlParams(newFilters);
  };

  const updateUrlParams = (newFilters) => {
    const params = new URLSearchParams();

    Object.keys(newFilters).forEach((key) => {
      if (Array.isArray(newFilters[key]) && newFilters[key].length > 0) {
        params.append(key, newFilters[key].join(","));
      } else if (newFilters[key]) {
        params.append(key, newFilters[key]);
      }
    });

    setSearchParams(params);
    navigate(`?${params.toString()}`);
  };


  const handelPriceChange = (e) => {
    const newPrice = e.target.value
    setPriceRange(0, newPrice)
    const newFilters = { ...filters, minPrice: 0, maxPrice: newPrice}
    setFilters(filters)
    updateUrlParams(newFilters)
  }

  return (
    <div className="m-5">
      <h2 className="text-xl font-bold mb-6">filter</h2>

      {/* category filter */}
      <label htmlFor="" className="block text-gray-700 mb-2">
        category:
      </label>
      <div className="mb-6">
        {categories.map((category) => (
          <div key={category} className="flex items-center text-gray-600">
            <input
              value={category}
              onChange={handleFilterChange}
              name="category"
              type="radio"
              checked={filters.category === category}
              className="w-4 h-4 ring-blue-600"
            />
            <span className="pl-3">{category}</span>
          </div>
        ))}
      </div>

      {/* genders filter */}
      <label htmlFor="" className="block text-gray-700 mb-2">
        genders:
      </label>
      <div className="mb-6">
        {genders.map((gender) => (
          <div key={gender} className="flex items-center text-gray-600">
            <input
              value={gender}
              onChange={handleFilterChange}
              name="gender"
              type="radio"
              checked={filters.gender === gender}
              className="w-4 h-4 ring-blue-600"
            />
            <span className="pl-3">{gender}</span>
          </div>
        ))}
      </div>

      {/* color filter */}
      <label htmlFor="" className="block text-gray-700 mb-2">
        color:
      </label>
      <div className="flex flex-wrap gap-2 items-center justify-start mb-8">
        {colors.map((color) => (
          <button
            onClick={handleFilterChange}
            value={color}
            name="color"
            key={color}
            className={`w-9 h-9 rounded-full border border-gray-500
            hover:border-gray-700 cursor-pointer ${filters.color === color? 'ring-2 ring-blue-500': ''}`}
            style={{ backgroundColor: color.toLowerCase() }}
          ></button>
        ))}
      </div>

      {/* size filter */}
      <label htmlFor="" className="block text-gray-700 mb-2">
        size:
      </label>
      <div className="mb-4">
        {sizes.map((size) => (
          <div className="flex items-center gap-3 mb-1" key={size}>
            <input
              type="checkbox"
              onChange={handleFilterChange}
              value={size}
              name="size"
              checked={filters.size.includes(size)}
              className="p-2 border rounded bg-gray-200 hover:bg-gray-300 h-4 w-4 focus:ring-blue-400"
            />
            <span className="text-gray-700">{size}</span>
          </div>
        ))}
      </div>

      {/* brands filter */}
      <label htmlFor="" className="block text-gray-700 mb-2">
        brands:
      </label>
      <div className="mb-6">
        {brands.map((brand) => (
          <div key={brand} className="flex items-center text-gray-600">
            <input
              name="brand"
              value={brand}
              onChange={handleFilterChange}
              type="radio"
              checked={filters.brand === brand}
              className="w-4 h-4 ring-blue-600"
            />
            <span className="pl-3">{brand}</span>
          </div>
        ))}
      </div>

      {/* material filter */}
      <label htmlFor="" className="block text-gray-700 mb-2">
        material:
      </label>
      <div className="mb-10">
        {materials.map((material) => (
          <div key={material} className="flex items-center text-gray-600">
            <input
              value={material}
              onChange={handleFilterChange}
              type="checkbox"
              checked={filters.material.includes(material)}
              name="material"
              className="w-4 h-4 ring-blue-600"
            />
            <span className="pl-3">{material}</span>
          </div>
        ))}
      </div>

      {/* price range */}
      <label htmlFor="" className="block text-gray-700 mb-2">
        Price Range
      </label>
      <div className="w-3/4">
        <input
          type="range"
          name="priceRange"
          max={100}
          min={0}
          className="block w-full"
          value={priceRange[1]}
          onChange={handelPriceChange}
        />
        <div className="flex justify-between -mr-3 -ml-1">
          <span>0</span>
          <span>{priceRange[1]}</span>
        </div>
      </div>
    </div>
  );
}

export default FilterSidebar;
