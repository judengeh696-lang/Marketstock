const { ValidationError } = require("../errors");

// Today's date in the shop's time zone (Africa/Douala is UTC+1, no daylight saving)
function todayInDouala() {
  return new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 10);
}

function reportService(repo) {
  function daily(date = todayInDouala()) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new ValidationError("date must look like 2026-12-02");
    }
    return { date, ...repo.dailyTotals(date) };
  }

  return { daily };
}

module.exports = { reportService };
