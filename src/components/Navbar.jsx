import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import useCart from "../hooks/useCart";

function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();

  return (
    <div className="bg-black text-white p-4 flex justify-between  fixed top-0 w-full">
      <Link to="/">E-Commerce</Link>

      <div className="flex gap-4">
        <Link to="/cart">Cart ({cart.length})</Link>

        {user ? (
          <button onClick={logout}>Logout</button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </div>
  );
}

export default Navbar;
