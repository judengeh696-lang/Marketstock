const express = require("express");
const { AppError } = require("./errors");
const { productRepository } = require("./repositories/productRepository");
const { saleRepository } = require("./repositories/saleRepository");
const { customerRepository } = require("./repositories/customerRepository");
const { reportRepository } = require("./repositories/reportRepository");
const { productService } = require("./services/productService");
const { saleService } = require("./services/saleService");
const { customerService } = require("./services/customerService");
const { reportService } = require("./services/reportService");
const { productController } = require("./controllers/productController");
const { saleController } = require("./controllers/saleController");
const { customerController } = require("./controllers/customerController");
const { reportController } = require("./controllers/reportController");
const { productRoutes } = require("./routes/products");
const { saleRoutes } = require("./routes/sales");
const { customerRoutes } = require("./routes/customers");
const { reportRoutes } = require("./routes/reports");
const { authenticate } = require("./middleware/auth");

function createApp(db) {
  const app = express();
  app.use(express.json());
  app.use(express.static("public"));
  app.use("/api", authenticate(db));

  const productRepo = productRepository(db);
  const saleRepo = saleRepository(db);
  const customerRepo = customerRepository(db);

  app.use("/api/products", productRoutes(productController(productService(productRepo))));
  app.use("/api/sales", saleRoutes(saleController(saleService(db, { productRepo, saleRepo, customerRepo }))));
  app.use("/api/customers", customerRoutes(customerController(customerService(customerRepo))));
  app.use("/api/reports", reportRoutes(reportController(reportService(reportRepository(db)))));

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
