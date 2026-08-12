import React from "react";
import manModel from "../../assets/manModel.jpg";
import womanModel from "../../assets/womanModel.jpg";
import { Link } from "react-router-dom";

function GenderCollectionSection() {
  return (
    <div className="xl:w-7xl mx-auto grid grid-cols-2 gap-10 md:gap-20 pt-20 max-md:mx-4">
      <div className="relative col-span-1">
        <img src={manModel} alt="manModer" className="rounded-2xl" />
        <div className="absolute bottom-8 left-4 bg-white/60 px-3 py-1 md:px-6 md:py-4 rounded">
          <h4 className="font-bold md:text-4xl "> men's collection</h4>
          <Link
            className="text-sm md:text-xl relative font-medium hover:text-gray-800 
         after:content-[''] after:absolute after:left-0 after:bottom-0 
         after:h-0.5 after:bg-gray-800 after:w-0 pb-0.5
         after:transition-all after:duration-300
         hover:after:w-full"
          >
            Shop Now
          </Link>
        </div>
      </div>
      

      <div className="relative col-span-1">
        <img src={womanModel} alt="manModer" className="rounded-2xl" />
        <div className="absolute bottom-8 left-4 bg-white/60 px-3 py-1 md:px-6 md:py-4 rounded">
          <h4 className="font-bold md:text-4xl "> women's collection</h4>
          <Link
            className="text-sm md:text-xl relative font-medium hover:text-gray-800 
         after:content-[''] after:absolute after:left-0 after:bottom-0 
         after:h-0.5 after:bg-gray-800 after:w-0 pb-0.5
         after:transition-all after:duration-300
         hover:after:w-full"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default GenderCollectionSection;
