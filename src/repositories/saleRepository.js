function saleRepository(db) {
  function insert({ userId, customerId, paymentMethod, total }) {
    const result = db
      .prepare(
        `INSERT INTO sales (user_id, customer_id, payment_method, total)
         VALUES (?, ?, ?, ?)`
      )
      .run(userId, customerId, paymentMethod, total);
    return Number(result.lastInsertRowid);
  }

  function insertItem({ saleId, productId, quantity, unitPrice, unitCost }) {
    db.prepare(
      `INSERT INTO sale_items (sale_id, product_id, quantity, unit_price, unit_cost)
       VALUES (?, ?, ?, ?, ?)`
    ).run(saleId, productId, quantity, unitPrice, unitCost);
  }

  function findById(id) {
    const sale = db.prepare("SELECT * FROM sales WHERE id = ?").get(id);
    if (!sale) return null;
    const items = db
      .prepare("SELECT * FROM sale_items WHERE sale_id = ?")
      .all(id);
    return {
      id: sale.id,
      customerId: sale.customer_id,
      paymentMethod: sale.payment_method,
      total: sale.total,
      createdAt: sale.created_at,
      items: items.map((i) => ({
        productId: i.product_id,
        quantity: i.quantity,
        unitPrice: i.unit_price,
      })),
    };
  }

  // Dates are stored in UTC. Cameroon is UTC+1, so add one hour before
  // taking the date, otherwise a sale at 00:30 lands in yesterday's report.
  // Profit is selling price minus buying price, times quantity.
  function dailyReport(day) {
    const row = db
      .prepare(
        `SELECT COALESCE(SUM(si.quantity * si.unit_price), 0) AS revenue,
                COALESCE(SUM(si.quantity * (si.unit_price - si.unit_cost)), 0) AS profit
         FROM sale_items si
         JOIN sales s ON s.id = si.sale_id
         WHERE date(s.created_at, '+1 hour') = ?`
      )
      .get(day);
    return { day, revenue: row.revenue, profit: row.profit };
  }

  return { insert, insertItem, findById, dailyReport };
}

module.exports = { saleRepository };
