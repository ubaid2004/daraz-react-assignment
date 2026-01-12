import { FaStar } from "react-icons/fa";

function ProductModal({ product, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 max-w-md rounded">
        <img src={product.image} className="h-40 mx-auto object-contain" />
        <h2 className="font-bold mt-3">{product.title}</h2>
        <p className="text-sm">{product.description}</p>

        <div className="flex gap-1 mt-2">
          <FaStar className="text-yellow-400" />
          {product.rating.rate}
        </div>

        <button
          onClick={onClose}
          className="mt-4 bg-orange-500 text-white px-4 py-2 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default ProductModal;