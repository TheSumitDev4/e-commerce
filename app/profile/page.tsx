"use client";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Profile() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      fetchOrders();
    }
  }, [status, router]);

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/orders");
      if (res.ok) {
        const data = await res.json();
        setOrders(data.orders);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading" || loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div className="profile-header glass">
        <h1>My Profile</h1>
        <p><strong>Name:</strong> {session?.user?.name}</p>
        <p><strong>Email:</strong> {session?.user?.email}</p>
      </div>

      <div className="orders-section">
        <h2>Order History</h2>
        {orders.length === 0 ? (
          <p>You have no orders yet.</p>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order.id} className="order-card glass">
                <div className="order-header">
                  <span><strong>Order ID:</strong> {order.id}</span>
                  <span className="status">Status: {order.status}</span>
                </div>
                <div className="order-date">
                  Placed on: {new Date(order.createdAt).toLocaleDateString()}
                </div>
                <div className="order-items">
                  {order.items.map((item: any) => (
                    <div key={item.id} className="order-item-row">
                      <span>{item.product.title} (x{item.quantity})</span>
                      <span>${(item.priceAtPurchase * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="order-total">
                  Total: ${order.totalAmount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        .profile-header {
          padding: 2rem;
          margin-bottom: 3rem;
        }
        .profile-header h1 {
          margin-bottom: 1.5rem;
        }
        .profile-header p {
          margin-bottom: 0.5rem;
          font-size: 1.1rem;
        }
        .orders-section h2 {
          margin-bottom: 1.5rem;
        }
        .orders-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .order-card {
          padding: 1.5rem;
        }
        .order-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.5rem;
          font-size: 1.1rem;
        }
        .status {
          color: #3b82f6;
          font-weight: bold;
        }
        .order-date {
          color: #94a3b8;
          font-size: 0.9rem;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .order-item-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.5rem;
          color: #cbd5e1;
        }
        .order-total {
          margin-top: 1.5rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          text-align: right;
          font-size: 1.25rem;
          font-weight: bold;
          color: #3b82f6;
        }
      `}</style>
    </div>
  );
}
