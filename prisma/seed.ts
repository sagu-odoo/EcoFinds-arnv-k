import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Seed a sample user (Better Auth will handle authentication separately)
  const user = await prisma.user.upsert({
    where: { email: "sample@example.com" },
    update: {},
    create: {
      email: "sample@example.com",
      username: "sampleuser",
      name: "Sample User",
      firstName: "Sample",
      lastName: "User",
      bio: "Sample user for testing the EcoFinds marketplace",
      emailVerified: true,
    },
  });

  // Create additional users
  const users = [];
  const userProfiles = [
    {
      email: "alice@example.com",
      username: "alice_green",
      firstName: "Alice",
      lastName: "Green",
      bio: "Eco-conscious seller passionate about sustainable living",
    },
    {
      email: "bob@example.com",
      username: "bob_earth",
      firstName: "Bob",
      lastName: "Earth",
      bio: "Tech enthusiast selling quality electronics",
    },
    {
      email: "carol@example.com",
      username: "carol_books",
      firstName: "Carol",
      lastName: "Reader",
      bio: "Book lover sharing knowledge through second-hand books",
    },
  ];

  for (const profile of userProfiles) {
    const newUser = await prisma.user.upsert({
      where: { email: profile.email },
      update: {},
      create: {
        ...profile,
        name: `${profile.firstName} ${profile.lastName}`,
        emailVerified: true,
      },
    });
    users.push(newUser);
  }

  // Seed categories
  const categories = [
    "Electronics",
    "Fashion",
    "Home & Garden",
    "Books",
    "Gaming",
    "Photography",
    "Sports & Outdoors",
    "Toys & Games",
    "Art & Crafts",
    "Beauty & Health",
  ];

  const createdCategories = [];
  for (const name of categories) {
    const category = await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    createdCategories.push(category);
  }

  // Seed conditions
  const conditions = [
    { value: "new", label: "Brand New" },
    { value: "like-new", label: "Like New" },
    { value: "excellent", label: "Excellent" },
    { value: "good", label: "Good" },
    { value: "fair", label: "Fair" },
  ];

  const createdConditions = [];
  for (const condition of conditions) {
    const createdCondition = await prisma.condition.upsert({
      where: { value: condition.value },
      update: {},
      create: condition,
    });
    createdConditions.push(createdCondition);
  }

  // Seed locations
  const locations = [
    { value: "new-york", label: "New York, NY" },
    { value: "los-angeles", label: "Los Angeles, CA" },
    { value: "chicago", label: "Chicago, IL" },
    { value: "san-francisco", label: "San Francisco, CA" },
    { value: "oakland", label: "Oakland, CA" },
    { value: "berkeley", label: "Berkeley, CA" },
    { value: "san-jose", label: "San Jose, CA" },
    { value: "palo-alto", label: "Palo Alto, CA" },
  ];

  const createdLocations = [];
  for (const location of locations) {
    const createdLocation = await prisma.location.upsert({
      where: { value: location.value },
      update: {},
      create: location,
    });
    createdLocations.push(createdLocation);
  }

  // Seed sample products with more variety
  const products = [
    {
      title: "iPhone 13 Pro - Space Gray 128GB",
      description: "iPhone 13 Pro in excellent condition. Includes original box, charger, and unused screen protector.",
      price: 749.99,
      originalPrice: 999.0,
      images: ["/placeholder.svg"],
      categoryName: "Electronics",
      conditionValue: "excellent",
      locationValue: "san-francisco",
      views: 456,
      favorites: 28,
    },
    {
      title: "Vintage Leather Jacket - Size M",
      description: "Beautiful vintage leather jacket in excellent condition. Perfect for fall and winter.",
      price: 89.99,
      originalPrice: 150.0,
      images: ["/placeholder.svg"],
      categoryName: "Fashion",
      conditionValue: "excellent",
      locationValue: "oakland",
      views: 234,
      favorites: 12,
    },
    {
      title: "MacBook Air M1 - 256GB",
      description: "MacBook Air with M1 chip, 256GB storage, excellent condition. Perfect for students and professionals.",
      price: 849.99,
      originalPrice: 999.0,
      images: ["/placeholder.svg"],
      categoryName: "Electronics",
      conditionValue: "like-new",
      locationValue: "berkeley",
      views: 623,
      favorites: 45,
    },
    {
      title: "Vintage Camera - Canon AE-1",
      description: "Classic Canon AE-1 film camera in working condition. Perfect for photography enthusiasts.",
      price: 180.0,
      originalPrice: 299.0,
      images: ["/placeholder.svg"],
      categoryName: "Photography",
      conditionValue: "good",
      locationValue: "san-jose",
      views: 145,
      favorites: 8,
    },
    {
      title: "Designer Handbag - Coach",
      description: "Authentic Coach handbag in great condition. Timeless design and premium quality.",
      price: 180.0,
      originalPrice: 350.0,
      images: ["/placeholder.svg"],
      categoryName: "Fashion",
      conditionValue: "good",
      locationValue: "palo-alto",
      views: 189,
      favorites: 15,
    },
    {
      title: "Sustainable Bamboo Coffee Table",
      description: "Beautiful eco-friendly bamboo coffee table. Perfect for environmentally conscious homes.",
      price: 159.99,
      originalPrice: 249.99,
      images: ["/placeholder.svg"],
      categoryName: "Home & Garden",
      conditionValue: "like-new",
      locationValue: "new-york",
      views: 167,
      favorites: 22,
    },
    {
      title: "Programming Books Collection",
      description: "Collection of 5 programming books including Clean Code, Design Patterns, and more.",
      price: 89.99,
      originalPrice: 149.99,
      images: ["/placeholder.svg"],
      categoryName: "Books",
      conditionValue: "good",
      locationValue: "los-angeles",
      views: 98,
      favorites: 11,
    },
    {
      title: "Nintendo Switch OLED - Like New",
      description: "Nintendo Switch OLED model in like-new condition. Includes all original accessories.",
      price: 289.99,
      originalPrice: 349.99,
      images: ["/placeholder.svg"],
      categoryName: "Gaming",
      conditionValue: "like-new",
      locationValue: "chicago",
      views: 445,
      favorites: 67,
    },
  ];

  // Create products using different users
  let userIndex = 0;
  for (const product of products) {
    const category = createdCategories.find(c => c.name === product.categoryName);
    const condition = createdConditions.find(c => c.value === product.conditionValue);
    const location = createdLocations.find(l => l.value === product.locationValue);

    // Rotate through users (including the original sample user)
    const allUsers = [user, ...users];
    const productUser = allUsers[userIndex % allUsers.length];
    userIndex++;

    if (category && condition && location) {
      await prisma.product.create({
        data: {
          title: product.title,
          description: product.description,
          price: product.price,
          originalPrice: product.originalPrice,
          images: product.images,
          views: product.views,
          favorites: product.favorites,
          userId: productUser.id,
          categoryId: category.id,
          conditionId: condition.id,
          locationId: location.id,
        },
      });
    }
  }

  console.log("✅ Database seeded successfully!");
  console.log(`📊 Created: ${users.length + 1} users, ${categories.length} categories, ${conditions.length} conditions, ${locations.length} locations, ${products.length} products`);
} main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("🎉 Seeding complete!");
    process.exit(0);
  })
  .catch(async (e) => {
    console.error("❌ Seeding failed:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
