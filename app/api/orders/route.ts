import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { items, totalAmount } = body;

    const order = await prisma.order.create({
      data: {
        userId: (session.user as any).id,
        totalAmount,
        status: "PAID",
        items: {
          create: items.map((item: any) => ({
            productId: item.id,
            quantity: item.cartQuantity,
            priceAtPurchase: item.price,
          })),
        },
      },
    });

    return NextResponse.json({ message: "Order created successfully", order }, { status: 201 });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json({ message: "An error occurred during checkout" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const orders = await prisma.order.findMany({
      where: (session.user as any).role === "ADMIN" ? {} : { userId: (session.user as any).id },
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ orders }, { status: 200 });
  } catch (error) {
    console.error("Fetch orders error:", error);
    return NextResponse.json({ message: "An error occurred" }, { status: 500 });
  }
}
