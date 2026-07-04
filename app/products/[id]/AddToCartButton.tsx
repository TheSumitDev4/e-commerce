"use client";
import { Product } from "@prisma/client";
import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();
  
  return (
    <button className="btn" onClick={() => addToCart(product)}>
      Add to Cart
    </button>
  );
}
