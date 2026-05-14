import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import useAuth from "../hooks/useAuth";
import { loginSchema } from "../utils/validationSchemas";

function Login() {
  const { login } = useAuth();

  const navigate = useNavigate();

  const initialValues = {
    email: "",
    password: "",
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const fakeToken = "jwt-token";

      localStorage.setItem("token", fakeToken);

      login(values);

      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Invalid Credentials");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4 mt-14">
        <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
          <h1 className="text-3xl font-bold text-center mb-6">Login</h1>

          <Formik
            initialValues={initialValues}
            validationSchema={loginSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-4">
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

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-black text-white py-3 rounded-lg hover:opacity-90"
                >
                  {isSubmitting ? "Logging in..." : "Login"}
                </button>

                {/* Signup Redirect */}
                <p className="text-center text-sm mt-4">
                  Don’t have an account?{" "}
                  <Link to="/signup" className="text-blue-600 font-semibold">
                    Signup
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

export default Login;
