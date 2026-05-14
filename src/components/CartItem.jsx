import useCart from "../hooks/useCart";

function CartItem({ item }) {
  const { dispatch } = useCart();

  const increaseQuantity = () => {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: {
        id: item.id,
        quantity: item.quantity + 1,
      },
    });
  };

  const decreaseQuantity = () => {
    if (item.quantity === 1) return;

    dispatch({
      type: "UPDATE_QUANTITY",
      payload: {
        id: item.id,
        quantity: item.quantity - 1,
      },
    });
  };

  const removeItem = () => {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: item.id,
    });
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-between border rounded-lg p-4 mb-4 shadow-sm">
      <img
        src={item.image}
        alt={item.title}
        className="h-24 w-24 object-contain"
      />

      <div className="flex-1 md:px-5 mt-3 md:mt-0">
        <h2 className="font-semibold text-lg">{item.title}</h2>

        <p className="text-green-600 font-bold mt-1">₹ {item.price}</p>
      </div>

      <div className="flex items-center gap-3 mt-4 md:mt-0">
        <button
          onClick={decreaseQuantity}
          className="bg-gray-200 px-3 py-1 rounded"
        >
          -
        </button>

        <p className="font-semibold">{item.quantity}</p>

        <button
          onClick={increaseQuantity}
          className="bg-gray-200 px-3 py-1 rounded"
        >
          +
        </button>
      </div>

      <div className="mt-4 md:mt-0 md:ml-6">
        <p className="font-bold">₹ {(item.price * item.quantity).toFixed(2)}</p>
      </div>

      <button
        onClick={removeItem}
        className="bg-red-500 text-white px-4 py-2 rounded mt-4 md:mt-0 md:ml-5"
      >
        Remove
      </button>
    </div>
  );
}

export default CartItem;
