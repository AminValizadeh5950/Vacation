import React from "react";
import { useSearchParams } from "react-router-dom";

function SortOptions() {
  const [searchparams, setSearchParams] = useSearchParams();

  const handelSortBy = (e) => {
    const sort = e.target.value;
    searchparams.set("sortBy", sort);
    setSearchParams(searchparams);
  };
  return (
    <div className="flex items-center justify-end">
      <select
        className="border focus:outline-none border-gray-800 px-4 py-1 rounded"
        id="sortBy"
        value={searchparams.get("sortBy") || ""}
        onChange={handelSortBy}
      >
        <option value="">default</option>
        <option value="priceAsc">price: high to low</option>
        <option value="priceDesc">price: low to high</option>
        <option value="popularity">popularity</option>
      </select>
    </div>
  );
}

export default SortOptions;
