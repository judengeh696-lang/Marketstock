const express = require("express");
const { AppError } = require("./errors");
const { productRepository } = require("./repositories/productRepository");
const { productService } = require("./services/productService");
const { productController } = require("./controllers/productController");
const { productRoutes } = require("./routes/products");
const { authenticate } = require("./middleware/auth");

function createApp(db) {
  const app = express();
  app.use(express.json());
  app.use(express.static("public"));
  app.use("/api", authenticate(db));

  const products = productController(productService(productRepository(db)));
  app.use("/api/products", productRoutes(products));

  // Every thrown error ends up here. Express needs all four parameters.
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err instanceof AppError) {
      return res.status(err.status).json({ error: err.code, message: err.message });
    }
    console.error(err);
    res.status(500).json({ error: "INTERNAL", message: "Something went wrong" });
  });

  return app;
}

module.exports = { createApp };
