const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  // Check if admin user exists
  const adminEmail = 'admin@example.com';
  let admin = await prisma.user.findUnique({ where: { email: adminEmail } });
  
  if (!admin) {
    const passwordHash = await bcrypt.hash('admin123', 10);
    admin = await prisma.user.create({
      data: {
        name: 'Admin User',
        email: adminEmail,
        passwordHash,
        role: 'ADMIN',
      },
    });
    console.log('Created Admin user:', admin.email);
  }

  // Check if products exist
  const productCount = await prisma.product.count();
  if (productCount === 0) {
    await prisma.product.createMany({
      data: [
        {
          title: 'Premium Wireless Headphones',
          description: 'Experience high-fidelity audio with our premium noise-canceling wireless headphones. Built for comfort and long battery life.',
          price: 299.99,
          imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop',
          category: 'Electronics',
          stockQuantity: 50,
        },
        {
          title: 'Mechanical Keyboard',
          description: 'Tactile mechanical keyboard with customizable RGB backlighting and durable PBT keycaps.',
          price: 149.50,
          imageUrl: 'https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=1000&auto=format&fit=crop',
          category: 'Accessories',
          stockQuantity: 120,
        },
        {
          title: 'Ergonomic Office Chair',
          description: 'Stay comfortable during long working hours with this fully adjustable ergonomic office chair.',
          price: 199.00,
          imageUrl: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=1000&auto=format&fit=crop',
          category: 'Furniture',
          stockQuantity: 25,
        },
        {
          title: '4K Ultra HD Monitor',
          description: 'Stunning visuals and vibrant colors with this 27-inch 4K monitor. Perfect for gaming and design.',
          price: 399.99,
          imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1000&auto=format&fit=crop',
          category: 'Electronics',
          stockQuantity: 15,
        }
      ],
    });
    console.log('Seeded database with initial products.');
  } else {
    console.log('Products already exist, skipping seed.');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
