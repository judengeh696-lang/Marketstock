function customerRepository(db) {
  function findById(id) {
    return db.prepare("SELECT * FROM customers WHERE id = ?").get(id) ?? null;
  }

  // Reuse the customer if the name already exists, otherwise create one.
  function findOrCreate(name, phone) {
    const found = db
      .prepare("SELECT id FROM customers WHERE name = ?")
      .get(name);
    if (found) return found.id;
    const result = db
      .prepare("INSERT INTO customers (name, phone) VALUES (?, ?)")
      .run(name, phone ?? null);
    return Number(result.lastInsertRowid);
  }

  function addToBalance(id, amount) {
    db.prepare("UPDATE customers SET balance = balance + ? WHERE id = ?").run(
      amount,
      id
    );
  }

  return { findById, findOrCreate, addToBalance };
}

module.exports = { customerRepository };
