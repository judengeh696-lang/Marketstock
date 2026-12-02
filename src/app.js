const express = require("express");
const { AppError } = require("./errors");
const { userRepository } = require("./repositories/userRepository");
const { authService } = require("./services/authService");
const { authController } = require("./controllers/authController");
const { authRoutes } = require("./routes/auth");
const { productRepository } = require("./repositories/productRepository");
const { productService } = require("./services/productService");
const { productController } = require("./controllers/productController");
const { productRoutes } = require("./routes/products");
const { customerRepository } = require("./repositories/customerRepository");
const { saleRepository } = require("./repositories/saleRepository");
const { saleService } = require("./services/saleService");
const { saleController } = require("./controllers/saleController");
const { saleRoutes } = require("./routes/sales");
const { authenticate } = require("./middleware/auth");

function createApp(db) {
  const app = express();
  app.use(express.json());
  app.use(express.static("public"));
  app.use("/api", authenticate(db));

  const auth = authController(authService(userRepository(db)));
  app.use("/api/auth", authRoutes(auth));

  const products = productController(productService(productRepository(db)));
  app.use("/api/products", productRoutes(products));

  const sales = saleController(
    saleService(db, {
      productRepo: productRepository(db),
      saleRepo: saleRepository(db),
      customerRepo: customerRepository(db),
    })
  );
  app.use("/api/sales", saleRoutes(sales));

  // Every thrown error ends up here. Express needs all four parameters.
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err instanceof AppError) {
      return res
        .status(err.status)
        .json({ error: err.code, message: err.message });
    }
    if (err.type === "entity.parse.failed") {
      return res.status(400).json({
        error: "VALIDATION_ERROR",
        message: "Request body is not valid JSON",
      });
    }
    console.error(err);
    res
      .status(500)
      .json({ error: "INTERNAL", message: "Something went wrong" });
  });

  return app;
}

module.exports = { createApp };
