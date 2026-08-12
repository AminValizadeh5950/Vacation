import React from "react";
import Hero from "../components/layout/Hero";
import GenderCollectionSection from "../components/products/GenderCollectionSection";
import NewArrivals from "../components/products/NewArrivals";
import ProductDetails from "../components/products/ProductDetails";
import ProductGrid from "../components/products/ProductGrid";
import comfortableMany from "../assets/comortable-many.jpg";
import FeatureSection from "../components/products/FeatureSection";

const menPlaceHolder = [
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

const womenPlaceHolder = [
  {
    _id: 5,
    name: "Mayam Jacket",
    price: 143,
    originalPrice: 185,
    images: [
      {
        url: "https://picsum.photos/200?random=19",
        alt: "maryam",
      },
    ],
  },
  {
    _id: 6,
    name: "Ghader Jacket",
    price: 113,
    originalPrice: 145,
    images: [
      {
        url: "https://picsum.photos/200?random=24",
        alt: "Ghader",
      },
    ],
  },
  {
    _id: 7,
    name: "Darya Jacket",
    price: 100,
    originalPrice: 200,
    images: [
      {
        url: "https://picsum.photos/200?random=25",
        alt: "darya",
      },
    ],
  },
  {
    _id: 8,
    name: "Milad Jacket",
    price: 12,
    originalPrice: 15,
    images: [
      {
        url: "https://picsum.photos/200?random=26",
        alt: "milad",
      },
    ],
  },
  {
    _id: 9,
    name: "Milad Jacket",
    price: 12,
    originalPrice: 15,
    images: [
      {
        url: "https://picsum.photos/200?random=23",
        alt: "milad",
      },
    ],
  },
  {
    _id: 10,
    name: "Milad Jacket",
    price: 12,
    originalPrice: 15,
    images: [
      {
        url: "https://picsum.photos/200?random=20",
        alt: "milad",
      },
    ],
  },
  {
    _id: 11,
    name: "Milad Jacket",
    price: 12,
    originalPrice: 15,
    images: [
      {
        url: "https://picsum.photos/200?random=21",
        alt: "milad",
      },
    ],
  },
  {
    _id: 12,
    name: "Milad Jacket",
    price: 12,
    originalPrice: 15,
    images: [
      {
        url: "https://picsum.photos/200?random=22",
        alt: "milad",
      },
    ],
  },
];

function Home() {
  return (
    <div>
      <Hero />
      <GenderCollectionSection />
      <NewArrivals />

      {/* best seller section */}
      <h2 className="text-2xl font-bold md:text-4xl text-center mb-18">
        BEST SELLER
      </h2>
      <ProductDetails />
      {/* TOP WEARS FOR WONEN */}
      <h2 className="text-2xl font-bold md:text-4xl text-center mb-18 pt-30">
        TOP WEARS FOR MONEN
      </h2>
      <div className="xl:w-7xl mx-auto">
        <ProductGrid products={womenPlaceHolder} />
      </div>

      {/* TOP WEARS FOR NEN */}
      <h2 className="text-2xl font-bold md:text-4xl text-center mb-18 pt-30">
        TOP WEARS FOR NEN
      </h2>
      <div className="xl:w-7xl mx-auto">
        <ProductGrid products={menPlaceHolder} />
      </div>

      {/* poster section */}
      <div className="xl:w-7xl m-auto mt-30 bg-purple-200 flex-col-reverse flex gap-15 justify-between md:flex-row md:rounded-r-xl max-md:rounded-t-xl">
        <div className="md:pt-15 md:pl-15 px-8">
          <p className="text-gray-700 md:pb-10 pb-2">conforable adn style</p>
          <h2 className="font-bold text2xl md:text-4xl">
            Apparel Made For You Every Day
          </h2>
          <p className="md:pt-15 pt-8">
            discover high quality, conforable clothing that effortlessly blends
            fashion and function. Designed to make you look and fell great every
            day
          </p>
          <button
            className="bg-purple-600 border border-white w-full text-white
            hover:bg-purple-100 hover:text-purple-900 hover:border-purple-950 px-7 py-1.5 rounded-full my-10"
          >
            shop now
          </button>
        </div>
        <div className="md:w-full flex justify-end">
          <img
            src={comfortableMany}
            alt="comfortableStyleMany"
            className="w-full md:w-full object-cover md:rounded-r-xl max-md:rounded-t-xl"
          />
        </div>
      </div>


      {/* feature section */}
      <div className="xl:w-7xl mx-auto pt-30">
        <FeatureSection />
      </div>
    </div>
  );
}

export default Home;
