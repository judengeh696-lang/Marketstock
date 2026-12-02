function reportRepository(db) {
  // created_at is stored in UTC. Cameroon is UTC+1, so we shift by one hour
  // before taking the date, otherwise a sale at 00:30 lands on yesterday.
  function dailyTotals(date) {
    const row = db
      .prepare(
        `SELECT COUNT(DISTINCT s.id) AS sales_count,
                COALESCE(SUM(si.quantity * si.unit_price), 0) AS revenue,
                COALESCE(SUM(si.quantity * (si.unit_price - si.unit_cost)), 0) AS profit
         FROM sales s
         JOIN sale_items si ON si.sale_id = s.id
         WHERE date(s.created_at, '+1 hours') = ?`
      )
      .get(date);
    return { salesCount: row.sales_count, revenue: row.revenue, profit: row.profit };
  }

  return { dailyTotals };
}

module.exports = { reportRepository };