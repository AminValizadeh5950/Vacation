import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import ProductGrid from "./ProductGrid";

const product = {
  name: "mmad jacket",
  price: 100,
  originalPrice: 133,
  description:
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti, atque.",
  brand: "Zara",
  material: "leather",
  colors: ["yellow", "red", "blue"],
  sizes: ["S", "M", "L", "XL"],
  images: [
    {
      url: "https://picsum.photos/200?random=10",
      alt: "mmad1",
    },
    {
      url: "https://picsum.photos/200?random=11",
      alt: "mmad2",
    },
  ],
};

const similarProducts = [
  {
    _id: 1,
    name: "Mayam Jacket",
    price: 143,
    originalPrice: 185,
    images: [
      {
        url: "https://picsum.photos/200?random=12",
        alt: "maryam",
      },
    ],
  },
  {
    _id: 2,
    name: "Ghader Jacket",
    price: 113,
    originalPrice: 145,
    images: [
      {
        url: "https://picsum.photos/200?random=13",
        alt: "Ghader",
      },
    ],
  },
  {
    _id: 3,
    name: "Darya Jacket",
    price: 100,
    originalPrice: 200,
    images: [
      {
        url: "https://picsum.photos/200?random=14",
        alt: "darya",
      },
    ],
  },
  {
    _id: 4,
    name: "Milad Jacket",
    price: 12,
    originalPrice: 15,
    images: [
      {
        url: "https://picsum.photos/200?random=15",
        alt: "milad",
      },
    ],
  },
];

function ProductDetails() {
  const [mainImage, setMainImage] = useState(null);
  const [quantity, setQuantity] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [isButtonDisable, setIsButtonDisable] = useState(false);

  const presentColor = (color) => {
    switch (color) {
      case "yellow":
        return "bg-yellow-500";
        break;
      case "red":
        return "bg-red-500";
        break;
      case "blue":
        return "bg-blue-500";
        break;
      case "black":
        return "bg-black";
        break;
      case "white":
        return "bg-white border-0.5";
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    if (product?.images?.length > 0) {
      setMainImage(product.images[0].url);
    }
  }, []);

  const handleQuantityChange = (value) => {
    if (value === "minus" && quantity > 0) {
      setQuantity(quantity - 1);
    } else if (value === "plus") {
      setQuantity(quantity + 1);
    }
  };

  const handelAddToCart = () => {
    if (quantity < 1 || !selectedColor || !selectedSize) {
      toast.error("please select a size and color before adding to cart!", {
        duration: 2000,
      });
      return;
    }
    setIsButtonDisable(true);

    setTimeout(() => {
      toast.success("product added to cart successfully", { duration: 2000 });
      setIsButtonDisable(false);
    }, 2000);
  };

  return (
    <div className="xl:w-7xl mx-auto  max-md:mx-4">
      <div className="grid grid-cols-2 gap-15">
        {/* product images section */}
        <div className="col-span-2 md:col-span-1">
          <div className="flex max-md:flex-col gap-10">
            <div className="flex flex-row md:flex-col gap-5">
              {product.images.map((image) => (
                <button
                  className="block w-1/5 md:w-2/3"
                  key={image.url}
                  onClick={() => setMainImage(image.url)}
                >
                  <img
                    src={image.url}
                    alt={image.alt}
                    className={`object-cover rounded-2xl border-2 ${
                      image.url === mainImage
                        ? "border-black"
                        : "border-gray-300"
                    }`}
                  />
                </button>
              ))}
            </div>

            <img
              src={mainImage}
              alt={product.images[0].alt}
              className="w-full rounded-3xl"
            />
          </div>
        </div>

        {/* product information section */}
        <div className="col-span-2 md:col-span-1">
          <h2 className="text-xl font-bold"> {product.name} </h2>
          <p className="mt-1 max-md:text-sm text-gray-600 tracking-tighter pb-4">
            {product.description}
          </p>
          <div className="flex items-center gap-4">
            <span className="line-through decoration-gray-600 text-gray-500 text-sm">
              $ {product.originalPrice}
            </span>
            <span className="text-lg"> $ {product.price} </span>
          </div>
          <h3 className="font-semibold pt-6"> Colors: </h3>
          <div className="flex gap-5 pt-2">
            {product.colors.map((color) => (
              <button key={color} className="" onClick={() => setSelectedColor(color)}>
                <div
                  key={color}
                  className={`w-8 h-8 rounded-full ${presentColor(
                    color
                  )} border-2 ${
                    selectedColor === color ? "border-black" : "border-gray-400"
                  }`}
                ></div>
              </button>
            ))}
          </div>

          <h3 className="font-semibold pt-6"> Sizes: </h3>
          <div className="flex gap-5 pt-2">
            {product.sizes.map((size) => (
              <button
                onClick={() => setSelectedSize(size)}
                key={size}
                className={`px-4 max-md:text-xs py-2 shadow hover:shadow-2xl hover:text-gray-600 ${
                  selectedSize === size ? "bg-gray-200" : null
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          <h3 className="font-semibold pt-6"> Quantity: </h3>
          <button
            onClick={() => handleQuantityChange("plus")}
            className="bg-gray-300 text-black px-2 rounded py-1"
          >
            +
          </button>
          <span className="mx-3"> {quantity} </span>
          <button
            className="bg-gray-300 text-black px-2.5 py-1 rounded"
            onClick={() => handleQuantityChange("minus")}
          >
            -
          </button>
          <div className="max-md:text-center">
            <button
              onClick={handelAddToCart}
              disabled={isButtonDisable}
              className={`mt-10 py-3 rounded-full text-white bg-black w-2/3 ${
                isButtonDisable
                  ? "opacity-40 cursor-not-allowed"
                  : "hover:bg-gray-800"
              }`}
            >
              {isButtonDisable ? "Adding To Cart..." : "Add To Cart"}
            </button>
          </div>

          <h3 className="font-semibold pt-12 pb-3"> Charecterestics: </h3>
          <table className="w-1/2 text-left text-xs md:text-sm text-gray-600">
            <tbody>
              <tr>
                <td className="pt-1">brand:</td>
                <td className="pt-1">{product.brand}</td>
              </tr>
              <tr>
                <td className="pt-1">material:</td>
                <td className="pt-1"> {product.material} </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* similar products section */}
      <div className="pt-30 text-center">
        <h2 className="text-2xl md:text-4xl font-bold pb-18">
          YOU MAY ALSO LIKE
        </h2>
        <div className="flex justify-center">
          <div className="w-4/5">
            <ProductGrid products={similarProducts}/>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
