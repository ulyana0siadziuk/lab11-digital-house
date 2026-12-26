const mongoose = require("mongoose");

// Подключение к MongoDB по строке из .env (локальный контейнер, без секретов Atlas)
async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("Переменная MONGODB_URI не задана в файле .env");
  }

  await mongoose.connect(uri);
  console.log(`MongoDB подключена: ${mongoose.connection.name}`);
}

module.exports = connectDB;
