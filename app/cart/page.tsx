"use client";
import { useCart } from "@/context/CartContext";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Cart() {
  const { cartItems, removeFromCart, cartTotal, clearCart } = useCart();
  const { data: session } = useSession();
  const router = useRouter();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = async () => {
    if (!session) {
      router.push("/login");
      return;
    }
    
    setIsCheckingOut(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cartItems, totalAmount: cartTotal }),
      });
      
      if (res.ok) {
        clearCart();
        alert("Order placed successfully!");
        router.push("/profile");
      } else {
        alert("Failed to place order.");
      }
    } catch (e) {
      alert("Checkout error");
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <div className="container">
      <h1>Your Cart</h1>
      
      {cartItems.length === 0 ? (
        <div className="empty-cart glass">
          <p>Your cart is empty.</p>
          <br />
          <button className="btn" onClick={() => router.push("/")}>Continue Shopping</button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item glass">
                <div className="item-details">
                  <h3>{item.title}</h3>
                  <p>Qty: {item.cartQuantity}</p>
                </div>
                <div className="item-price">
                  <p>${(item.price * item.cartQuantity).toFixed(2)}</p>
                  <button className="btn-remove" onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary glass">
            <h2>Summary</h2>
            <div className="summary-row">
              <span>Total</span>
              <span className="total-price">${cartTotal.toFixed(2)}</span>
            </div>
            <button className="btn checkout-btn" onClick={handleCheckout} disabled={isCheckingOut}>
              {isCheckingOut ? "Processing..." : "Checkout"}
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        h1 {
          margin-bottom: 2rem;
        }
        .empty-cart {
          padding: 4rem;
          text-align: center;
        }
        .cart-layout {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
        }
        @media (max-width: 768px) {
          .cart-layout {
            grid-template-columns: 1fr;
          }
        }
        .cart-items {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .cart-item {
          display: flex;
          justify-content: space-between;
          padding: 1.5rem;
          align-items: center;
        }
        .item-details h3 {
          margin-bottom: 0.5rem;
        }
        .btn-remove {
          background: transparent;
          color: #ef4444;
          border: none;
          cursor: pointer;
          font-weight: 600;
        }
        .btn-remove:hover {
          text-decoration: underline;
        }
        .cart-summary {
          padding: 2rem;
          height: fit-content;
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          margin: 1.5rem 0;
          font-size: 1.25rem;
          font-weight: bold;
        }
        .total-price {
          color: #3b82f6;
        }
        .checkout-btn {
          width: 100%;
        }
      `}</style>
    </div>
  );
}
