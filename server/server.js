require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const connectDB = require("./src/config/db");
const productRoutes = require("./src/routes/productRoutes");
const { SECURE } = require("./src/utils/sanitize");

const app = express();
const PORT = process.env.PORT || 5318;

app.use(cors());
// Лимит тела: отзыв короткий, большой JSON не нужен
app.use(express.json({ limit: "10kb" }));

// Helmet + CSP только в защищённом режиме. CSP на API — второй рубеж, если HTML всё же попадёт в ответ
if (SECURE) {
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          scriptSrcAttr: ["'none'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          imgSrc: ["'self'", "data:"],
          objectSrc: ["'none'"],
          frameAncestors: ["'none'"],
        },
      },
    }),
  );
}

app.get("/", (req, res) => {
  res.status(200).json({
    project: "Digital House API",
    lab: 11,
    variant: 3,
    security: SECURE ? "on" : "off",
    endpoints: {
      products: "GET /api/products",
      reviews: "GET /api/products/:id/reviews",
      addReview: "POST /api/products/:id/reviews",
    },
  });
});

app.use("/api/products", productRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Маршрут не найден" });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Некорректный JSON" });
  }
  console.error(err);
  res.status(500).json({ message: "Внутренняя ошибка сервера" });
});

async function start() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Digital House API: http://localhost:${PORT} (защита: ${SECURE ? "ВКЛ" : "ВЫКЛ"})`);
    });
  } catch (error) {
    console.error("Не удалось запустить сервер:", error.message);
    process.exit(1);
  }
}

start();
