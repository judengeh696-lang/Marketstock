// PRACTICE STAND-IN for the lecturer's starter middleware/auth.js.
// Replace it with the original if you get it.
const crypto = require("node:crypto");
const { AppError } = require("../errors");

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const [salt, hash] = stored.split(":");
  const attempt = crypto.scryptSync(password, salt, 64);
  return crypto.timingSafeEqual(attempt, Buffer.from(hash, "hex"));
}

function login(db, req, res) {
  const { phone, password } = req.body || {};
  const user = db.prepare("SELECT * FROM users WHERE phone = ?").get(phone);
  if (!user || typeof password !== "string" || !verifyPassword(password, user.password_hash)) {
    throw new AppError(401, "UNAUTHORIZED", "Wrong phone number or password");
  }
  const token = crypto.randomBytes(32).toString("hex");
  db.prepare("INSERT INTO sessions (token, user_id) VALUES (?, ?)").run(token, user.id);
  res.json({ token, name: user.name, role: user.role });
}

// Handles POST /api/auth/login itself, and checks the token on every other request.
function authenticate(db) {
  return (req, res, next) => {
    if (req.method === "POST" && req.path === "/auth/login") {
      return login(db, req, res);
    }
    const header = req.get("Authorization") || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    const user = token
      ? db
          .prepare(
            `SELECT users.id, users.name, users.role FROM sessions
             JOIN users ON users.id = sessions.user_id WHERE sessions.token = ?`
          )
          .get(token)
      : null;
    if (!user) throw new AppError(401, "UNAUTHORIZED", "Please log in");
    req.user = user;
    next();
  };
}

function requireRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) {
      throw new AppError(403, "FORBIDDEN", `Only the ${role} can do this`);
    }
    next();
  };
}

module.exports = { authenticate, requireRole, hashPassword, verifyPassword };
