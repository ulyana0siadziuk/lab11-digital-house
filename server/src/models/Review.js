const mongoose = require("mongoose");

// Отзыв о товаре: productId совпадает с id на витрине ("1"…"4"), чтобы форма в модалке знала товар
const reviewSchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      required: [true, "Не указан товар"],
      trim: true,
    },
    author: {
      type: String,
      required: [true, "Имя автора обязательно"],
      trim: true,
      maxlength: [80, "Имя не длиннее 80 символов"],
    },
    text: {
      type: String,
      required: [true, "Текст отзыва обязателен"],
      trim: true,
      maxlength: [1000, "Отзыв не длиннее 1000 символов"],
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Review", reviewSchema);
