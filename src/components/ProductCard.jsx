import { useState, useEffect } from "react";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { Link } from "react-router-dom";
import WishlistHeart from "./WishlistHeart";

export default function ProductCard({
  product,
  categoryName,
  companyName,
  onAdd,
  wishlistItems,
  onWishlist,
}) {
  const sizeVariants = product.variants?.filter((variant) => variant.size);

  const [selectedVariant, setSelectedVariant] = useState(
    sizeVariants?.[0] || product.variants?.[0] || null
  );

  useEffect(() => {
    setSelectedVariant(sizeVariants?.[0] || product.variants?.[0] || null);
  }, [product]);

  const price = selectedVariant ? selectedVariant.price : product.price;
  const isVariantAvailable = !!selectedVariant;

  // product add and remove from Card.
  const handleWishlist = (product, variantId) => {
  const likedItems = JSON.parse(localStorage.getItem("likedItems") || "[]");

  if (likedItems.includes(product._id)) {
    onWishlist(product, variantId, "remove");
  } else {
    onWishlist(product, variantId, "add");
  }
};

  return (
    <div className="rounded-xl border-none px-1 ">
      <Link to={`/products/${product._id}`}>
        <img
          src={
            product.imageUrl?.startsWith("http")
              ? product.imageUrl
              : `http://localhost:5000${product.imageUrl}`
          }
          alt={product.name}
          className="h-48 w-full rounded-lg object-cover"
        />
      </Link>

      {/* companyName, wishlistBtn */}
      <div className="flex justify-between items-center mt-1">
        <p className="font-semibold text-xs md:text-sm">{companyName}</p>

        {/* wishlistHeartBtn */}
        {/* <WishlistHeart
          productId={product._id}
          isVariantAvailable={isVariantAvailable}
          wishlistItems={wishlistItems}
          onClick={() => onWishlist(product, selectedVariant?._id)}
        /> */}
        <h3 className="line-clamp-1 text-[11px] md:text-xs text-gray-300 font-bold tracking-wide">
        {product.category?.name}
      </h3>
        
      </div>

      {/* categoryNAme, productName */}
      <p className="text-[10px] md:text-xs text-gray-300"></p>

      
      <h3 className="line-clamp-1 text-[11px] md:text-xs text-gray-300 font-light tracking-wide">
        {product.name}
      </h3>


      {/* price */}
      <div className="mt-1 flex items-center justify-between">
        <span className="font-semibold text-xs md:text-sm">₹{price}</span>

      </div>
    </div>
  );
}
