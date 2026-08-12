import React from "react";
import heroImage from "../../assets/heroImage.webp";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="relative xl:w-7xl mx-auto w-full flex items-center justify-center my-2">
      <img src={heroImage} alt="heroImage" className="w-full object-fill" />
      <div className="absolute inset-0 xl:w-7xl bg-black/50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl md:text-9xl text-white">VACATION</h1>
          <h2 className="text-3xl md:text-7xl text-white pt-3">READY</h2>

          <p className="text-white max-md:text-sm tracking-tight pt-10">
            explore our vacation-ready outfit with fast worldwide shopping!{" "}
          </p>
          <div className="mt-10">
            <Link
              to="#"
              className="px-18 py-4 text-center mt-10 hover:bg-black/65 bg-transparent font-bold 
           border-2 border-white hover:border-none text-white rounded-2xl"
            >
              SHOP NOW
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
