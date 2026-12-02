function toCustomer(row) {
  if (!row) return null;
  return { id: row.id, name: row.name, phone: row.phone, balance: row.balance };
}

function customerRepository(db) {
  function findById(id) {
    return toCustomer(db.prepare("SELECT * FROM customers WHERE id = ?").get(id));
  }

  function findOrCreate(name, phone = null) {
    const existing = db
      .prepare("SELECT id FROM customers WHERE lower(name) = lower(?)")
      .get(name.trim());
    if (existing) return existing.id;
    const result = db
      .prepare("INSERT INTO customers (name, phone) VALUES (?, ?)")
      .run(name.trim(), phone);
    return Number(result.lastInsertRowid);
  }

  function addToBalance(id, amount) {
    db.prepare("UPDATE customers SET balance = balance + ? WHERE id = ?").run(id, amount);
  }

  return { findById, findOrCreate, addToBalance };
}

module.exports = { customerRepository };
