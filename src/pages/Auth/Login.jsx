import { useSetRecoilState } from "recoil";
import { authAtom } from "../../recoil/authAtom";
import { cartAtom } from "../../recoil/cartAtom.js";
import { login } from "../../services/authService";
import { useNavigate } from "react-router-dom";
import { getCart } from "../../services/cartService.js";

import { useState, useEffect } from "react";
import Loader from "../../components/Loader.jsx";

export default function Login() {
  const setAuth = useSetRecoilState(authAtom);
  const setCart = useSetRecoilState(cartAtom);
  const nav = useNavigate();

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    setLoading(true); // ✅ Show loader while login is processing

    try {
      const res = await login({
        email: form.get("email"),
        password: form.get("password"),
      });

      if (!res || !res.token) {
        alert(res?.message || "User not registered or invalid credentials!");
        setLoading(false); // ✅ Stop loader if login fails
        return;
      }

      localStorage.setItem("token", res.token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          _id: res._id,
          name: res.name,
          number: res.number,
          email: res.email,
          role: res.role,
        })
      );

      setAuth({
        isLoggedIn: true,
        token: res.token,
        user: {
          _id: res._id,
          name: res.name,
          number: res.number,
          email: res.email,
          role: res.role,
        },
        role: res.role || "user",
      });

      // ✅ Fetch cart after successful login
      const cartData = await getCart();
      setCart({
        items: cartData.items,
        totalQuantity: cartData.items.reduce((a, i) => a + i.quantity, 0),
        totalPrice: cartData.totalAmount,
      });

      nav(res.user?.role === "admin" ? "/dashboard/admin" : "/dashboard/user");
    } catch (error) {
      console.error("Login failed:", error);
      alert("User not registered or invalid credentials!");
    } finally {
      setLoading(false); // ✅ Stop loader when all done
    }
  };

  if (loading) return <Loader />;

  return (
    <form onSubmit={handleLogin} className="mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-bold">Login</h1>
      <input
        name="email"
        placeholder="Email"
        className="w-full rounded border p-2"
        required
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        className="w-full rounded border p-2"
        required
      />
      <button className="w-full rounded bg-black p-2 text-white cursor-pointer transform transition-all duration-75 ease-in-out active:scale-95">
        Sign In
      </button>
    </form>
  );
}
