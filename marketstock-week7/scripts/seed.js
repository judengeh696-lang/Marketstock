const { openDatabase } = require("../src/db");
const { hashPassword } = require("../src/middleware/auth");

const db = openDatabase();

const insertUser = db.prepare(
  "INSERT OR IGNORE INTO users (name, phone, password_hash, role) VALUES (?, ?, ?, ?)"
);
insertUser.run("Demo Owner", "670000000", hashPassword("demo-owner"), "owner");
insertUser.run("Demo Seller", "670000001", hashPassword("demo-seller"), "seller");
insertUser.run("Demo Assistant", "670000002", hashPassword("demo-assistant"), "assistant");
const { n } = db.prepare("SELECT COUNT(*) AS n FROM products").get();
if (n === 0) {
  const insertProduct = db.prepare(
    `INSERT INTO products (name, unit, buy_price, sell_price, quantity, min_quantity)
     VALUES (?, ?, ?, ?, ?, ?)`
  );
  insertProduct.run("Rice (1 kg)", "kg", 600, 750, 40, 10);
  insertProduct.run("Cooking oil (1 L)", "litre", 1000, 1300, 5, 5); // exactly at alert level
  insertProduct.run("Salt (500 g)", "pack", 150, 200, 2, 5); // below alert level
  insertProduct.run("Sugar (1 kg)", "kg", 750, 900, 20, 5);
}

console.log("Seeded: owner 670000000 / demo-owner, seller 670000001 / demo-seller");