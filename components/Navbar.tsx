"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { data: session } = useSession();
  const { cartItems } = useCart();
  
  const cartCount = cartItems.reduce((acc, item) => acc + item.cartQuantity, 0);

  return (
    <nav className="navbar glass">
      <div className="nav-brand">
        <Link href="/">PrimeCommerce</Link>
      </div>
      <div className="nav-links">
        <Link href="/cart">Cart ({cartCount})</Link>
        {session ? (
          <>
            {/* @ts-ignore - session.user.role exists from our custom callback */}
            {session.user?.role === "ADMIN" && <Link href="/admin">Admin</Link>}
            <button className="btn-secondary" onClick={() => signOut()}>Logout</button>
          </>
        ) : (
          <Link href="/login" className="btn">Login</Link>
        )}
      </div>
      <style jsx>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 2rem;
          border-radius: 0;
          border-left: none;
          border-right: none;
          border-top: none;
        }
        .nav-brand {
          font-size: 1.5rem;
          font-weight: 800;
        }
        .nav-brand a {
          background: linear-gradient(to right, #3b82f6, #8b5cf6);
          -webkit-background-clip: text;
          color: transparent;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          font-weight: 500;
        }
        .btn-secondary {
          background: transparent;
          color: #f8fafc;
          border: 1px solid #334155;
          padding: 8px 16px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: background 0.2s ease;
        }
        .btn-secondary:hover {
          background: #1e293b;
        }
      `}</style>
    </nav>
  );
}
