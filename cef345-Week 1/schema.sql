-- schema.sql
-- MarketStock: Week 5 in-class practical
-- Tables: sales and sale_items (SQLite syntax)
--
-- The tables they point to (users, customers, products) come from the ERD
-- in marketstock-erd.drawio.svg.
-- All money columns are whole XAF integers (no decimals).

-- One row per sale.
CREATE TABLE sales (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id        INTEGER NOT NULL,              -- the assistant or owner who made the sale
    customer_id    INTEGER,                       -- may be empty (customer who pays at once)
    payment_method TEXT    NOT NULL,
    total          INTEGER NOT NULL CHECK (total >= 0),
    created_at     TEXT    NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (user_id)     REFERENCES users (id),
    FOREIGN KEY (customer_id) REFERENCES customers (id)
);

-- One row per product in a sale (one sale has many items).
CREATE TABLE sale_items (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    sale_id     INTEGER NOT NULL,
    product_id  INTEGER NOT NULL,
    quantity    INTEGER NOT NULL CHECK (quantity > 0),  -- cannot sell zero or a negative amount
    unit_price  INTEGER NOT NULL,                       -- price at the time of the sale
    unit_cost   INTEGER NOT NULL,                       -- cost at the time of the sale
    FOREIGN KEY (sale_id)    REFERENCES sales (id),
    FOREIGN KEY (product_id) REFERENCES products (id)
);
