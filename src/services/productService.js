import api from "./api";

const STORAGE_KEY = "products";

export const getProducts = async () => {
  try {
    const localProducts = localStorage.getItem(STORAGE_KEY);

    if (localProducts) {
      return JSON.parse(localProducts);
    }

    const response = await api.get("/products");

    localStorage.setItem(STORAGE_KEY, JSON.stringify(response.data));

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getProductById = async (id) => {
  const products = await getProducts();

  return products.find((item) => item.id === Number(id));
};

export const createProduct = async (productData) => {
  const products = await getProducts();

  const newProduct = {
    id: Date.now(),
    ...productData,
  };

  const updatedProducts = [newProduct, ...products];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProducts));

  return newProduct;
};

export const updateProduct = async (id, productData) => {
  const products = await getProducts();

  const updatedProducts = products.map((item) =>
    item.id === Number(id) ? { ...item, ...productData } : item,
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProducts));

  return updatedProducts;
};

export const deleteProduct = async (id) => {
  const products = await getProducts();

  const updatedProducts = products.filter((item) => item.id !== id);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProducts));

  return updatedProducts;
};
