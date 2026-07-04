"use client";
import { Product } from "@prisma/client";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card glass">
      <Link href={`/products/${product.id}`} className="card-link">
        <div className="image-container">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.title} />
          ) : (
            <div className="placeholder-img" />
          )}
        </div>
        <div className="product-info-top">
          <h3>{product.title}</h3>
        </div>
      </Link>
      <div className="product-info-bottom">
        <p className="price">${product.price.toFixed(2)}</p>
        <button className="btn add-to-cart" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
      <style jsx>{`
        .product-card {
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.3s ease;
        }
        .product-card:hover {
          transform: translateY(-5px);
        }
        .card-link {
          display: block;
          text-decoration: none;
          color: inherit;
        }
        .image-container {
          height: 200px;
          overflow: hidden;
          background: #1e293b;
        }
        .image-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .placeholder-img {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #1e293b, #334155);
        }
        .product-info-top {
          padding: 1.5rem 1.5rem 0 1.5rem;
        }
        .product-info-bottom {
          padding: 0.5rem 1.5rem 1.5rem 1.5rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        h3 {
          margin-bottom: 0.5rem;
          font-size: 1.1rem;
        }
        .price {
          color: #3b82f6;
          font-weight: 700;
          font-size: 1.25rem;
          margin-bottom: 1rem;
        }
        .add-to-cart {
          margin-top: auto;
          width: 100%;
        }
      `}</style>
    </div>
  );
}
