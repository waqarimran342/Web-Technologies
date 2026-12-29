// seed.js: fills the products collection. Run with:  npm run seed
require("dotenv").config({ quiet: true });

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const { P } = require("./config/personal");

// exactly P = 10 products
const products = [
  {
    name: "Oud Royale", price: 3000, category: "Men", image: "/images/perfume1.jpg", stock: 12,
    description: "A rich and warm fragrance built around oud, with soft amber and a hint of spice. Long-lasting and perfect for evenings and special occasions. Eau de Parfum, 100 ml."
  },
  {
    name: "Rose Whisper", price: 3500, category: "Women", image: "/images/perfume2.jpg", stock: 8,
    description: "A soft floral fragrance with fresh rose petals, light musk and a touch of vanilla for daytime wear. Eau de Parfum, 100 ml."
  },
  {
    name: "Midnight Musk", price: 4000, category: "Unisex", image: "/images/perfume3.jpg", stock: 3,
    description: "A deep, smooth musk with woody undertones, made for late evenings and cooler weather. Eau de Parfum, 100 ml."
  },
  {
    name: "Amber Dreams", price: 2800, category: "Men", image: "/images/perfume4.jpg", stock: 15,
    description: "A warm amber fragrance with spice and a sweet, smooth finish. Eau de Parfum, 100 ml."
  },
  {
    name: "Velvet Jasmine", price: 3200, category: "Women", image: "/images/perfume5.jpg", stock: 0,
    description: "A creamy jasmine fragrance with a soft powdery base that feels elegant and calm. Eau de Parfum, 100 ml."
  },
  {
    // no stock given here, so the default of the schema (10) is used
    name: "Ocean Breeze", price: 2500, category: "Unisex", image: "/images/perfume6.jpg",
    description: "A fresh, clean fragrance with sea salt, citrus and light woods, ideal for hot days. Eau de Parfum, 100 ml."
  },
  {
    name: "Sandal Nights", price: 3800, category: "Men", image: "/images/perfume7.jpg", stock: 6,
    description: "A creamy sandalwood fragrance with leather and a hint of incense for a bold evening look. Eau de Parfum, 100 ml."
  },
  {
    name: "Citrus Bloom", price: 2900, category: "Women", image: "/images/perfume8.jpg", stock: 9,
    description: "A bright and cheerful blend of orange blossom, lemon and white flowers. Eau de Parfum, 100 ml."
  },
  {
    name: "Oud Royale Pocket Spray", price: 650, category: "Men", image: "/images/perfume1.jpg", stock: 20,
    description: "The same oud, amber and spice blend in a 10 ml travel spray. Fits in a pocket and is a good way to try the scent first."
  },
  {
    name: "Rose Whisper Pocket Spray", price: 550, category: "Women", image: "/images/perfume2.jpg", stock: 20,
    description: "Fresh rose petals, light musk and vanilla in a 10 ml travel spray for your handbag."
  }
];

async function seed() {
  if (products.length !== P) {
    throw new Error("Expected " + P + " products but found " + products.length);
  }

  await connectDB();
  await Product.deleteMany({});         // empty the collection first, so there are never duplicates
  await Product.insertMany(products);   // every product is checked against the schema
  console.log("Seeded " + products.length + " products");
  await mongoose.disconnect();
}

seed().catch(function (error) {
  console.error("Seed failed: " + error.message);
  process.exit(1);
});
