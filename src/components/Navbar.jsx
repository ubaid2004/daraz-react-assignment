import { FaShoppingCart, FaSearch } from "react-icons/fa";

function Navbar() {
  return (
    <div className="flex items-center gap-4 p-4 bg-orange-500 text-white">
      <h1 className="text-2xl font-bold">daraz</h1>

      <div className="flex flex-1 bg-white rounded overflow-hidden">
        <input className="flex-1 px-3 text-black" placeholder="Search" />
        <button className="px-3 text-orange-500">
          <FaSearch />
        </button>
      </div>

      <FaShoppingCart size={22} />
    </div>
  );
}

export default Navbar;