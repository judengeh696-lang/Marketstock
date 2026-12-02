const { NotFoundError } = require("../errors");

function customerService(repo) {
  function get(id) {
    const customer = repo.findById(id);
    if (!customer) throw new NotFoundError(`No customer with id ${id}`);
    return customer;
  }

  return { get };
}

module.exports = { customerService };
