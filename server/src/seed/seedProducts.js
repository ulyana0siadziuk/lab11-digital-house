require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Product = require("../models/Product");
const Review = require("../models/Review");

// Те же 4 товара, что на витрине ЛР10
const products = [
  {
    name: "Умный дом. Базовый курс",
    description: "Электронная книга по сценариям освещения и климата.",
    price: 29,
    imageUrl: "/images/book.jpeg",
    rating: 4.2,
    inStock: true,
    stock: 18,
  },
  {
    name: "Digital House. Практикум",
    description: "Цифровое пособие по настройке умного дома.",
    price: 35,
    imageUrl: "/images/book.jpeg",
    rating: 4.8,
    inStock: true,
    stock: 9,
  },
  {
    name: "Домашняя автоматизация",
    description: "Сборник готовых схем и чек-листов для проекта.",
    price: 19,
    imageUrl: "/images/book.jpeg",
    rating: 4.0,
    inStock: true,
    stock: 24,
  },
  {
    name: "Сценарии освещения Pro",
    description: "Расширенные схемы управления светом и датчиками.",
    price: 42,
    imageUrl: "/images/book.jpeg",
    rating: 4.5,
    inStock: false,
    stock: 0,
  },
];

async function seed() {
  try {
    await connectDB();
    await Product.deleteMany();
    await Review.deleteMany();
    const created = await Product.insertMany(products);
    console.log(`Добавлено товаров: ${created.length}`);
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Ошибка заполнения БД:", error.message);
    process.exit(1);
  }
}

seed();
