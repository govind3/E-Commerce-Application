import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";

import { getProducts } from "../services/productService";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const data = await getProducts();

      setProducts(data);
    } catch (error) {
      console.log(error);
      alert("Failed To Fetch Products");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto p-5 mt-14">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Products</h1>

          <a
            href="/add-product"
            className="bg-black text-white px-5 py-3 rounded-lg"
          >
            Add Product
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              refreshProducts={fetchProducts}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;
