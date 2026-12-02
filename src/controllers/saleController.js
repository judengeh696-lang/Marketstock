function saleController(service) {
  return {
    create(req, res) {
      res.status(201).json(service.recordSale(req.user.id, req.body));
    },
    report(req, res) {
      res.json(service.dailyReport(req.query.day));
    },
  };
}

module.exports = { saleController };
