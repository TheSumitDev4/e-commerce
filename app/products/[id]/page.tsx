import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import AddToCartButton from "./AddToCartButton";

export default async function ProductDetails({ params }: { params: { id: string } }) {
  const product = await prisma.product.findUnique({
    where: { id: params.id }
  });

  if (!product) {
    notFound();
  }

  return (
    <div className="container product-details-page">
      <div className="details-grid">
        <div className="details-image-section glass">
           {product.imageUrl ? <img src={product.imageUrl} alt={product.title} /> : <div className="details-placeholder" />}
        </div>
        <div className="info-section glass">
          <h1>{product.title}</h1>
          <p className="info-category">{product.category}</p>
          <p className="info-price">${product.price.toFixed(2)}</p>
          <div className="description-box">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>
          <p className="info-stock">In Stock: {product.stockQuantity}</p>
          
          <div className="action-row">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  )
}
