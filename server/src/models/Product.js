const mongoose = require("mongoose");

// Схема товара из ЛР8: обязательны name и price
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Название товара обязательно"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Цена товара обязательна"],
      min: [0, "Цена не может быть отрицательной"],
    },
    imageUrl: {
      type: String,
      default: "",
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    rating: {
      type: Number,
      default: 0,
      min: [0, "Рейтинг не может быть меньше 0"],
      max: [5, "Рейтинг не может быть больше 5"],
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    stock: {
      type: Number,
      default: 0,
      min: [0, "Количество не может быть отрицательным"],
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Product", productSchema);
