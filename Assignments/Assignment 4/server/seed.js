// seed.js: puts the 8 products into MongoDB. Run once:  npm run seed
require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/scents_n_stories";

const products = [
  { id: 1, name: "Oud Royale",     price: 3000, category: "men",    image: "images/perfume1.jpg",
    description: "A rich and warm fragrance built around oud, with soft amber and a hint of spice. Long-lasting and perfect for evenings and special occasions.", notes: "Oud, Amber, Spice" },
  { id: 2, name: "Rose Whisper",   price: 3500, category: "women",  image: "images/perfume2.jpg",
    description: "A soft floral fragrance with fresh rose petals, light musk and a touch of vanilla for daytime wear.", notes: "Rose, Musk, Vanilla" },
  { id: 3, name: "Midnight Musk",  price: 4000, category: "unisex", image: "images/perfume3.jpg",
    description: "A deep, smooth musk with woody undertones, made for late evenings and cooler weather.", notes: "Musk, Cedar, Amber" },
  { id: 4, name: "Amber Dreams",   price: 2800, category: "men",    image: "images/perfume4.jpg",
    description: "A warm amber fragrance with spice and a sweet, smooth finish.", notes: "Amber, Cinnamon, Vanilla" },
  { id: 5, name: "Velvet Jasmine", price: 3200, category: "women",  image: "images/perfume5.jpg",
    description: "A creamy jasmine fragrance with a soft powdery base that feels elegant and calm.", notes: "Jasmine, Sandalwood, Musk" },
  { id: 6, name: "Ocean Breeze",   price: 2500, category: "unisex", image: "images/perfume6.jpg",
    description: "A fresh, clean fragrance with sea salt, citrus and light woods, ideal for hot days.", notes: "Sea Salt, Citrus, Cedar" },
  { id: 7, name: "Sandal Nights",  price: 3800, category: "men",    image: "images/perfume7.jpg",
    description: "A creamy sandalwood fragrance with leather and a hint of incense for a bold evening look.", notes: "Sandalwood, Leather, Incense" },
  { id: 8, name: "Citrus Bloom",   price: 2900, category: "women",  image: "images/perfume8.jpg",
    description: "A bright and cheerful blend of orange blossom, lemon and white flowers.", notes: "Orange Blossom, Lemon, White Flowers" }
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  await Product.deleteMany({});            // start clean so running it twice is safe
  await Product.insertMany(products);
  console.log("Seeded " + products.length + " products into " + MONGO_URI);
  await mongoose.disconnect();
}

seed().catch(function (error) {
  console.error("Seed failed:", error.message);
  process.exit(1);
});