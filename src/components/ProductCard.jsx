import { FaStar } from "react-icons/fa";

function ProductCard({ product, onClick }) {
  return (
    <div
      onClick={onClick}
      className="border p-4 cursor-pointer hover:shadow-lg"
    >
      <img
        src={product.image}
        className="h-40 mx-auto object-contain"
      />
      <h3 className="text-sm mt-2 font-semibold">
        {product.title.slice(0, 40)}
      </h3>

      <p className="text-orange-500 font-bold">
        Rs {Math.round(product.price * 280)}
      </p>

      <div className="flex items-center gap-1">
        <FaStar className="text-yellow-400" />
        {product.rating.rate}
      </div>
    </div>
  );
}

export default ProductCard;