import { adminEmail, adminPassword, adminPhoneNumber, mongodb_url } from "../constants.js";
// @ts-expect-error bcrypt types are not installed in this project
import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import mongoose from "mongoose";
import Product from "../models/product.model.js";
import Category from "../models/category.model.js";
const createSeed = async () => {
  try {
    await mongoose.connect(mongodb_url);

    const hashedPassword = await bcrypt.hash(
      adminPassword,
      10
    );

    await User.deleteMany({});

    await User.create({
      name: "admin9393",
      email: adminEmail,
      phoneNumber: adminPhoneNumber,
      password: hashedPassword,
      role: "admin",
    });

    await seedProducts();

    console.log("Database seeded successfully.");

  } catch (err) {
    console.error("Seed failed:", err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

 createSeed();


const seedProducts = async () => {
  const categoryNames = [
    ...new Set(
      productSeeds.flatMap((product) => product.categoryNames)
    ),
  ];


  await Product.deleteMany({});
  await Category.deleteMany({});
  const categories = await Category.insertMany(
    categoryNames.map((name) => ({
      name: name,
    }))
  );

  const categoryMap = new Map(
    categories.map((category) => [
      category.name,
      category._id,
    ])
  );

  // 5. Prepare products with category ObjectIds
  const products = productSeeds.map(
    ({ categoryNames, ...product }) => ({
      ...product,
      categories: categoryNames.map(
        (name) => categoryMap.get(name)!
      ),
    })
  );

  await Product.insertMany(products);

  console.log(`${categories.length} categories created`);
  console.log(`${products.length} products created`);
};

const productSeeds = [
  {
    title: "Apple iPhone 16",
    price: 69999,
    descriptions: "Apple iPhone 16 with 128GB storage, A18 chip, advanced dual camera system and Super Retina XDR display.",
    stock: 25,
    rating: 4.8,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1592750475338-74b7b21085ab"],
    categoryNames: ["Electronics", "Mobiles"],
  },
  {
    title: "Samsung Galaxy S24",
    price: 54999,
    descriptions: "Samsung Galaxy S24 featuring AMOLED display, powerful processor and professional-grade camera.",
    stock: 30,
    rating: 4.6,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"],
    categoryNames: ["Electronics", "Mobiles"],
  },
  {
    title: "Sony WH-1000XM5",
    price: 24999,
    descriptions: "Premium wireless headphones with industry-leading noise cancellation and exceptional audio quality.",
    stock: 18,
    rating: 4.7,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1546435770-a3e426bf472b"],
    categoryNames: ["Electronics", "Accessories"],
  },
  {
    title: "Apple MacBook Air M3",
    price: 104999,
    descriptions: "Apple MacBook Air powered by M3 chip with 13-inch Liquid Retina display and 256GB SSD.",
    stock: 12,
    rating: 4.9,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8"],
    categoryNames: ["Electronics", "Laptops"],
  },
  {
    title: "Logitech MX Master 3S",
    price: 8999,
    descriptions: "Ergonomic wireless productivity mouse with precision tracking and customizable buttons.",
    stock: 40,
    rating: 4.5,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1527814050087-3793815479db"],
    categoryNames: ["Electronics", "Accessories"],
  },
  {
    title: "Nike Air Max Sneakers",
    price: 7999,
    descriptions: "Comfortable everyday sneakers with Air cushioning technology and modern athletic design.",
    stock: 35,
    rating: 4.4,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff"],
    categoryNames: ["Fashion", "Footwear"],
  },
  {
    title: "Adidas Running Shoes",
    price: 4999,
    descriptions: "Lightweight running shoes designed for everyday training and comfortable long-distance running.",
    stock: 45,
    rating: 4.3,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1460353581641-37baddab0fa2"],
    categoryNames: ["Fashion", "Footwear"],
  },
  {
    title: "Classic Cotton T-Shirt",
    price: 699,
    descriptions: "Premium breathable cotton T-shirt with a regular fit, suitable for everyday casual wear.",
    stock: 100,
    rating: 4.2,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"],
    categoryNames: ["Fashion", "Clothing"],
  },
  {
    title: "Men's Denim Jacket",
    price: 2499,
    descriptions: "Classic blue denim jacket featuring durable fabric, button closure and a timeless design.",
    stock: 28,
    rating: 4.1,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1516257984-b1b4d707412e"],
    categoryNames: ["Fashion", "Clothing"],
  },
  {
    title: "Casio G-Shock Watch",
    price: 8999,
    descriptions: "Durable digital sports watch with shock resistance, water resistance and multiple useful features.",
    stock: 20,
    rating: 4.6,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30"],
    categoryNames: ["Fashion", "Accessories"],
  },
  {
    title: "Minimalist Leather Wallet",
    price: 1299,
    descriptions: "Compact premium leather wallet with multiple card slots and a minimalist design.",
    stock: 60,
    rating: 4.2,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1627123424574-724758594e93"],
    categoryNames: ["Fashion", "Accessories"],
  },
  {
    title: "Philips Air Fryer",
    price: 8999,
    descriptions: "Digital air fryer with adjustable temperature controls for preparing healthier meals.",
    stock: 15,
    rating: 4.5,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec"],
    categoryNames: ["Home Appliances", "Kitchen"],
  },
  {
    title: "Prestige Induction Cooktop",
    price: 2499,
    descriptions: "Energy-efficient induction cooktop with multiple cooking modes and temperature settings.",
    stock: 32,
    rating: 4.3,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1556911220-bff31c812dba"],
    categoryNames: ["Home Appliances", "Kitchen"],
  },
  {
    title: "Dyson Vacuum Cleaner",
    price: 29999,
    descriptions: "Powerful cordless vacuum cleaner with advanced filtration and efficient cleaning performance.",
    stock: 8,
    rating: 4.7,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1558317374-067fb5f30001"],
    categoryNames: ["Home Appliances"],
  },
  {
    title: "Ceramic Coffee Mug Set",
    price: 799,
    descriptions: "Set of two elegant ceramic coffee mugs suitable for everyday coffee and tea.",
    stock: 75,
    rating: 4.1,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1514228742587-6b1558fcca3d"],
    categoryNames: ["Home & Kitchen", "Kitchen"],
  },
  {
    title: "Modern Table Lamp",
    price: 1599,
    descriptions: "Minimalist bedside table lamp with a warm ambient glow and contemporary design.",
    stock: 24,
    rating: 4.3,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1507473885765-e6ed057f782c"],
    categoryNames: ["Home & Kitchen", "Home Decor"],
  },
  {
    title: "The Psychology of Money",
    price: 399,
    descriptions: "A personal finance book exploring human behavior, wealth building and financial decision-making.",
    stock: 90,
    rating: 4.8,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1544947950-fa07a98d237f"],
    categoryNames: ["Books"],
  },
  {
    title: "Atomic Habits",
    price: 499,
    descriptions: "A practical guide to building good habits, breaking bad ones and improving consistently.",
    stock: 110,
    rating: 4.9,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1512820790803-83ca734da794"],
    categoryNames: ["Books"],
  },
  {
    title: "Yoga Exercise Mat",
    price: 999,
    descriptions: "Non-slip exercise mat with comfortable cushioning for yoga, stretching and home workouts.",
    stock: 55,
    rating: 4.4,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1592432678016-e910b452f9a2"],
    categoryNames: ["Sports", "Fitness"],
  },
  {
    title: "Adjustable Dumbbell Set",
    price: 3999,
    descriptions: "Adjustable dumbbell set designed for strength training and home fitness workouts.",
    stock: 14,
    rating: 4.5,
    isActive: true,
    images: ["https://images.unsplash.com/photo-1583454110551-21f2fa2afe61"],
    categoryNames: ["Sports", "Fitness"],
  },
];

