const Product = require("../models/Product");

function sendMongooseError(res, error) {
  if (error.name === "CastError") {
    return res.status(400).json({ message: "Некорректный ID товара" });
  }

  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map((item) => item.message);
    return res.status(400).json({ message: messages.join(". ") });
  }

  return res.status(500).json({
    message: "Внутренняя ошибка сервера",
    error: error.message,
  });
}

async function getProducts(req, res) {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    sendMongooseError(res, error);
  }
}

async function getProductById(req, res) {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Товар не найден" });
    }

    res.status(200).json(product);
  } catch (error) {
    sendMongooseError(res, error);
  }
}

async function createProduct(req, res) {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    sendMongooseError(res, error);
  }
}

async function updateProduct(req, res) {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res.status(404).json({ message: "Товар не найден" });
    }

    res.status(200).json(product);
  } catch (error) {
    sendMongooseError(res, error);
  }
}

async function deleteProduct(req, res) {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Товар не найден" });
    }

    res.status(200).json({
      message: "Товар удалён",
      product,
    });
  } catch (error) {
    sendMongooseError(res, error);
  }
}

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
