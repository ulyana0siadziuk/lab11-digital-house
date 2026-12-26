const express = require("express");
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const { list, create } = require("../controllers/reviewController");

const router = express.Router();

router.get("/", getProducts);
// Отзывы раньше /:id, иначе Express примет "reviews" за идентификатор
router.get("/:id/reviews", list);
router.post("/:id/reviews", create);
router.get("/:id", getProductById);
router.post("/", createProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;
