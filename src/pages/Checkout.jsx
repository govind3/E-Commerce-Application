import Navbar from "../components/Navbar";
import useCart from "../hooks/useCart";
import { useMemo } from "react";

function Checkout() {
  const { cart, subtotal, tax } = useCart();

  const discount = useMemo(() => {
    if (subtotal > 5000) {
      return subtotal * 0.1;
    }

    return 0;
  }, [subtotal]);

  const finalTotal = useMemo(() => {
    return subtotal + tax - discount;
  }, [subtotal, tax, discount]);

  return (
    <>
      <Navbar />

      <div className="max-w-5xl mx-auto p-5 mt-14">
        <h1 className="text-3xl font-bold mb-6">Checkout Summary</h1>

        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col md:flex-row items-center justify-between border rounded-lg p-4 shadow-sm"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-24 w-24 object-contain"
              />

              <div className="flex-1 md:px-5 mt-4 md:mt-0">
                <h2 className="font-semibold text-lg">{item.title}</h2>

                <p className="text-gray-600 mt-1">Quantity: {item.quantity}</p>

                <p className="text-green-600 font-bold mt-1">₹ {item.price}</p>
              </div>

              <div className="font-bold text-lg mt-4 md:mt-0">
                ₹ {(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        <div className="border rounded-xl shadow-md p-6 mt-8">
          <h2 className="text-2xl font-bold mb-5">Order Summary</h2>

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
              <p>Total Payable</p>
              <p>₹ {finalTotal.toFixed(2)}</p>
            </div>
          </div>

          <button className="bg-black text-white w-full py-3 rounded-lg mt-6 hover:opacity-90">
            Place Order
          </button>
        </div>
      </div>
    </>
  );
}

export default Checkout;
