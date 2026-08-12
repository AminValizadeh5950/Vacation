import React, { useState } from "react";
import { IoSearch } from "react-icons/io5";
import { IoCloseSharp } from "react-icons/io5";

function SearchBar() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleSearchToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleSearch = () => {console.log(searchTerm)} 
  return (
    <div
      className={`flex items-center justify-center transition-all duration-300 ${
        isOpen ? "absolute top-0 left-0 bg-white w-full h-20 z-50" : "w-auto"
      }`}
    >
      {isOpen ? (
        <form
          onSubmit={handleSearch}
          action=""
          className="relative w-full flex items-center justify-center"
        >
          <div className="relative w-1/2">
            <input
              onChange={(e) => setSearchTerm(e.target.value)}
              type="text"
              className="bg-gray-200 text-gray-600 w-full py-1 px-5 rounded focus:outline-none"
              placeholder="search"
              value={searchTerm}
            />

            {/* search icon */}
            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-900">
              <IoSearch className="w-5 h-5" />
            </button>

            {/* close icon */}
            <button
              onClick={handleSearchToggle}
              className="absolute -right-1/4 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-900"
            >
              <IoCloseSharp className="w-7 h-7" />
            </button>
          </div>
        </form>
      ) : (
        <button onClick={handleSearchToggle}>
          <IoSearch className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
