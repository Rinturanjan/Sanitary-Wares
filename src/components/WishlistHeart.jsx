import { useState, useEffect } from "react";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";

export default function WishlistHeart({ productId, onClick, isVariantAvailable, wishlistItems }) {
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const likedItems = JSON.parse(localStorage.getItem("likedItems") || "[]");
    const fromLocal = likedItems.includes(productId);
    const fromServer =
      Array.isArray(wishlistItems) && wishlistItems.some((it) => it._id === productId);
    setLiked(fromLocal || fromServer);
  }, [productId, wishlistItems]);

  const handleClick = () => {
    if (!isVariantAvailable) return;

    const likedItems = JSON.parse(localStorage.getItem("likedItems") || "[]");

    if (!liked) {
      localStorage.setItem("likedItems", JSON.stringify([...likedItems, productId]));
    } else {
      localStorage.setItem(
        "likedItems",
        JSON.stringify(likedItems.filter((id) => id !== productId))
      );
    }

    setLiked(!liked);
    onClick(); // ProductCard already passes a closure with product + variantId
  };

  return (
    <button
      onClick={handleClick}
      disabled={!isVariantAvailable}
      className={`relative inline-flex items-center justify-center px-2 pt-2 rounded-full
        transform transition-all duration-75 ease-in-out active:scale-95
        ${isVariantAvailable ? "cursor-pointer" : "opacity-50 cursor-not-allowed"}`}
    >
      {liked ? (
        <AiFillHeart size={18} className="text-red-600 transition-all duration-150 ease-in-out" />
      ) : (
        <AiOutlineHeart size={18} className="text-gray-500 transition-all duration-150 ease-in-out" />
      )}
    </button>
  );
}
