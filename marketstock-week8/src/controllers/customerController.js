function customerController(service) {
  return {
    get(req, res) {
      res.json(service.get(Number(req.params.id)));
    },
  };
}

module.exports = { customerController };
