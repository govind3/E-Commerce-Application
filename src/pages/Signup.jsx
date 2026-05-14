import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { signupSchema } from "../utils/validationSchemas";

function Signup() {
  const navigate = useNavigate();

  const initialValues = {
    name: "",
    email: "",
    password: "",
  };

  const handleSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      console.log(values);

      alert("Signup Successful");

      resetForm();

      navigate("/login");
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4 mt-14">
        <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
          <h1 className="text-3xl font-bold text-center mb-6">Signup</h1>

          <Formik
            initialValues={initialValues}
            validationSchema={signupSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-4">
                <div>
                  <label className="block mb-2 font-medium">Name</label>

                  <Field
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    className="w-full border p-3 rounded-lg outline-none"
                  />

                  <ErrorMessage
                    name="name"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">Email</label>

                  <Field
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    className="w-full border p-3 rounded-lg outline-none"
                  />

                  <ErrorMessage
                    name="email"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">Password</label>

                  <Field
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    className="w-full border p-3 rounded-lg outline-none"
                  />

                  <ErrorMessage
                    name="password"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-black text-white py-3 rounded-lg hover:opacity-90"
                >
                  {isSubmitting ? "Creating Account..." : "Signup"}
                </button>

                <p className="text-center text-sm mt-4">
                  Already have an account?{" "}
                  <Link to="/login" className="text-blue-600 font-semibold">
                    Login
                  </Link>
                </p>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </>
  );
}

export default Signup;
