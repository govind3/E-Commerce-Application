// src/components/ProductCard.jsx

import { Link } from "react-router-dom";
import useCart from "../hooks/useCart";
import { deleteProduct } from "../services/productService";

function ProductCard({ product, refreshProducts }) {
  const { dispatch } = useCart();

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) return;

    try {
      await deleteProduct(product.id);

      alert("Product Deleted Successfully");

      refreshProducts();
    } catch (error) {
      console.log(error);
      alert("Failed To Delete Product");
    }
  };

  return (
    <div className="border rounded-xl p-4 shadow">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 mx-auto object-contain"
      />

      <h2 className="font-bold mt-4 line-clamp-2">{product.title}</h2>

      <p className="text-green-600 font-bold mt-2">₹ {product.price}</p>

      <div className="flex gap-2 mt-4 flex-wrap ">
        <Link
          to={`/product/${product.id}`}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          View
        </Link>

        <Link
          to={`/edit-product/${product.id}`}
          className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
        >
          Edit
        </Link>

        <button
          onClick={handleDelete}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Delete
        </button>

        <button
          onClick={() =>
            dispatch({
              type: "ADD_TO_CART",
              payload: product,
            })
          }
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
