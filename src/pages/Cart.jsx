import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import CartItem from "../components/CartItem";
import useCart from "../hooks/useCart";
import { useMemo, useState } from "react";

function Cart() {
  const { cart, subtotal, tax } = useCart();

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [message, setMessage] = useState("");

  const applyCoupon = () => {
    if (coupon === "SAVE10") {
      setDiscount(subtotal * 0.1);
      setMessage("Coupon Applied Successfully");
    } else {
      setDiscount(0);
      setMessage("Invalid Coupon Code");
    }
  };

  const finalTotal = useMemo(() => {
    return subtotal + tax - discount;
  }, [subtotal, tax, discount]);

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto p-5 mt-14">
        <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="text-center mt-20">
            <h2 className="text-2xl font-semibold">Your cart is empty</h2>

            <Link
              to="/"
              className="inline-block mt-5 bg-black text-white px-5 py-3 rounded-lg"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {cart.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            <div className="border rounded-xl shadow-md p-5 h-fit">
              <h2 className="text-2xl font-bold mb-5">Order Summary</h2>

              <div className="mb-5">
                <input
                  type="text"
                  placeholder="Enter Coupon Code"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  className="w-full border p-3 rounded-lg"
                />

                <button
                  onClick={applyCoupon}
                  className="w-full bg-black text-white py-3 rounded-lg mt-3"
                >
                  Apply Coupon
                </button>

                {message && (
                  <p className="text-sm mt-2 text-green-600">{message}</p>
                )}
              </div>

              <div className="space-y-3 text-lg">
                <div className="flex justify-between">
                  <p>Subtotal</p>
                  <p>₹ {subtotal.toFixed(2)}</p>
                </div>

                <div className="flex justify-between">
                  <p>GST (18%)</p>
                  <p>₹ {tax.toFixed(2)}</p>
                </div>

                <div className="flex justify-between text-green-600">
                  <p>Discount</p>
                  <p>- ₹ {discount.toFixed(2)}</p>
                </div>

                <hr />

                <div className="flex justify-between text-2xl font-bold">
                  <p>Total</p>
                  <p>₹ {finalTotal.toFixed(2)}</p>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block text-center bg-black text-white py-3 rounded-lg mt-6"
              >
                Proceed To Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Cart;
