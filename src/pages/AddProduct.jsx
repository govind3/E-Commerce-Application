import { Formik, Form, Field, ErrorMessage } from "formik";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { createProduct } from "../services/productService";
import { productSchema } from "../utils/productValidation";

function AddProduct() {
  const navigate = useNavigate();

  const initialValues = {
    title: "",
    price: "",
    category: "",
    description: "",
    image: "",
  };

  const handleSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      await createProduct(values);

      alert("Product Created Successfully");

      resetForm();

      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Failed To Create Product");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-2xl mx-auto p-5 mt-14">
        <div className="border p-6 rounded-xl shadow">
          <h1 className="text-3xl font-bold mb-6">Add Product</h1>

          <Formik
            initialValues={initialValues}
            validationSchema={productSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-4">
               
                <div>
                  <label className="block mb-2 font-medium">Product Name</label>

                  <Field
                    name="title"
                    placeholder="Enter product name"
                    className="w-full border p-3 rounded-lg"
                  />

                  <ErrorMessage
                    name="title"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

              
                <div>
                  <label className="block mb-2 font-medium">Price</label>

                  <Field
                    type="number"
                    name="price"
                    placeholder="Enter price"
                    className="w-full border p-3 rounded-lg"
                  />

                  <ErrorMessage
                    name="price"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

               
                <div>
                  <label className="block mb-2 font-medium">Category</label>

                  <Field
                    name="category"
                    placeholder="Enter category"
                    className="w-full border p-3 rounded-lg"
                  />

                  <ErrorMessage
                    name="category"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                
                <div>
                  <label className="block mb-2 font-medium">Description</label>

                  <Field
                    as="textarea"
                    rows="4"
                    name="description"
                    placeholder="Enter description"
                    className="w-full border p-3 rounded-lg"
                  />

                  <ErrorMessage
                    name="description"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                
                <div>
                  <label className="block mb-2 font-medium">Image URL</label>

                  <Field
                    name="image"
                    placeholder="Enter image URL"
                    className="w-full border p-3 rounded-lg"
                  />

                  <ErrorMessage
                    name="image"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-black text-white w-full py-3 rounded-lg"
                >
                  {isSubmitting ? "Creating..." : "Create Product"}
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </>
  );
}

export default AddProduct;
