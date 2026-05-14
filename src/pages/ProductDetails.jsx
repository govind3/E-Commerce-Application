import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import useCart from "../hooks/useCart";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const { dispatch } = useCart();

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    const res = await api.get(`/products/${id}`);
    setProduct(res.data);
  };

  if (!product) return <Loader />;

  return (
    <>
      <Navbar />
      <div className="p-5 mt-14">
        <img src={product.image} className="h-60" />

        <h1 className="text-2xl font-bold mt-4">{product.title}</h1>

        <p>{product.description}</p>

        <button
          onClick={() => dispatch({ type: "ADD_TO_CART", payload: product })}
          className="bg-black text-white px-5 py-2 rounded mt-4"
        >
          Add To Cart
        </button>
      </div>
    </>
  );
}

export default ProductDetails;
