"use client";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // New product state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      if ((session?.user as any)?.role !== "ADMIN") {
        router.push("/");
      } else {
        fetchOrders();
      }
    }
  }, [status, session, router]);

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

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, price, category, imageUrl, stockQuantity }),
      });
      if (res.ok) {
        alert("Product created!");
        setTitle("");
        setDescription("");
        setPrice("");
        setCategory("");
        setImageUrl("");
        setStockQuantity("");
      } else {
        alert("Failed to create product");
      }
    } catch (e) {
      console.error(e);
    }
  };

  if (status === "loading" || loading) return <div className="container">Loading...</div>;

  return (
    <div className="container admin-dashboard">
      <h1>Admin Dashboard</h1>
      
      <div className="admin-grid">
        <div className="admin-section glass">
          <h2>Create New Product</h2>
          <form onSubmit={handleCreateProduct}>
            <div className="form-group">
              <label>Title</label>
              <input type="text" className="input-field" value={title} onChange={e => setTitle(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea className="input-field" value={description} onChange={e => setDescription(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Price</label>
              <input type="number" step="0.01" className="input-field" value={price} onChange={e => setPrice(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Category</label>
              <input type="text" className="input-field" value={category} onChange={e => setCategory(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Image URL</label>
              <input type="url" className="input-field" value={imageUrl} onChange={e => setImageUrl(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Stock Quantity</label>
              <input type="number" className="input-field" value={stockQuantity} onChange={e => setStockQuantity(e.target.value)} required />
            </div>
            <button type="submit" className="btn" style={{ width: "100%" }}>Create Product</button>
          </form>
        </div>

        <div className="admin-section glass">
          <h2>All Orders</h2>
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order.id} className="admin-order-card">
                <p><strong>Order:</strong> {order.id}</p>
                <p><strong>User ID:</strong> {order.userId}</p>
                <p><strong>Total:</strong> ${order.totalAmount.toFixed(2)}</p>
                <p><strong>Status:</strong> {order.status}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .admin-dashboard h1 {
          margin-bottom: 2rem;
        }
        .admin-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }
        @media (max-width: 768px) {
          .admin-grid {
            grid-template-columns: 1fr;
          }
        }
        .admin-section {
          padding: 2rem;
        }
        .admin-section h2 {
          margin-bottom: 1.5rem;
          color: #f8fafc;
        }
        .orders-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-height: 600px;
          overflow-y: auto;
        }
        .admin-order-card {
          background: rgba(15, 23, 42, 0.5);
          padding: 1rem;
          border-radius: 8px;
          border: 1px solid #334155;
        }
        .admin-order-card p {
          margin: 0.25rem 0;
          font-size: 0.9rem;
        }
      `}</style>
    </div>
  );
}
