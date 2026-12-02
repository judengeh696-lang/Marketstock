const express = require("express");

function customerRoutes(controller) {
  const router = express.Router();
  router.get("/:id", controller.get);
  return router;
}

module.exports = { customerRoutes };
