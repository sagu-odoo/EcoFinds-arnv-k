import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // Predefined categories
  const categories = [
    'Electronics',
    'Books',
    'Clothing',
    'Home & Living',
    'Sports',
    'Toys',
    'Other',
  ];

  for (const name of categories) {
    await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  // Demo user
  const user = await prisma.user.upsert({
    where: { email: 'demo@ecofinds.com' },
    update: {},
    create: {
      email: 'demo@ecofinds.com',
      password: 'password123', // In production, hash passwords!
      username: 'DemoUser',
    },
  });

  // Demo products
  const demoProducts = [
    {
      title: 'Eco-Friendly Water Bottle',
      description: 'Reusable stainless steel bottle.',
      price: 12.99,
      categoryName: 'Home & Living',
      image: null,
    },
    {
      title: 'Pre-loved Novel',
      description: 'A classic book in great condition.',
      price: 5.5,
      categoryName: 'Books',
      image: null,
    },
  ];

  for (const prod of demoProducts) {
    const category = await prisma.category.findUnique({ where: { name: prod.categoryName } });
    if (category) {
      await prisma.product.create({
        data: {
          title: prod.title,
          description: prod.description,
          price: prod.price,
          image: prod.image,
          categoryId: category.id,
          ownerId: user.id,
        },
      });
    }
  }
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
