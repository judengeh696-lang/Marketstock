const express = require("express");
const { requireRole } = require("../middleware/auth");

function saleRoutes(controller) {
  const router = express.Router();
  router.post("/", controller.create);
  router.get("/report", requireRole("owner"), controller.report);
  return router;
}

module.exports = { saleRoutes };
