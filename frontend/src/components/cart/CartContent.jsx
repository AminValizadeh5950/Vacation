import { MdDelete } from "react-icons/md";

function CartContent() {
  const cartProducts = [
    {
      productId: 1,
      name: "T-shirt",
      size: "M",
      color: "black",
      price: 35,
      quantity: 1,
      image: "https://picsum.photos/200?random=1",
    },
    {
      productId: 2,
      name: "Jeans",
      size: "XL",
      color: "gray",
      price: 48,
      quantity: 2,
      image: "https://picsum.photos/200?random=2",
    },
  ];
  return (
    <div className="">
      {cartProducts.map((product) => (
        <div key={product.productId} className="py-2 border-b border-gray-300 flex items-start justify-between">
          <div className="flex items-start gap-6">
            <img src={product.image} alt="" className="w-20 h-30 rounded" />
            <div>
              <h3 className="font-semibold"> {product.name} </h3>
              <p className="text-gray-600 text-sm"> size: {product.size} |  color: {product.color} </p>
              <button className="border border-gray-400 px-3 py-1 hover:bg-gray-100 rounded mt-8"> + </button>
              <span className="px-3">0</span>
              <button className="border border-gray-400 px-3 py-1 hover:bg-gray-100 rounded mt-8"> - </button>
            </div>
          </div>

          <div className="space-y-3">
            <p>$ {product.price}</p>
            <MdDelete className="text-red-700 w-8 h-8"/>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CartContent;
