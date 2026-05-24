module.exports = (db) => {

  // 🟢 USERS
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE,
      password TEXT,
      role TEXT CHECK(role IN ('admin','owner','tenant')),
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 🏠 PROPERTIES
  db.run(`
    CREATE TABLE IF NOT EXISTS properties (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      owner_id INTEGER,
      title TEXT,
      description TEXT,
      location TEXT,
      city TEXT,
      property_type TEXT,
      rent_amount TEXT,
      status TEXT DEFAULT 'Available',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 🖼️ PROPERTY IMAGES
  db.run(`
    CREATE TABLE IF NOT EXISTS property_images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      property_id INTEGER,
      image_url TEXT
    )
  `);

  // 📩 RENTAL REQUESTS
  db.run(`
    CREATE TABLE IF NOT EXISTS rentals (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     property_id INTEGER,
     tenant_id INTEGER,
     status TEXT DEFAULT 'Requested',
     start_date TEXT,
     end_date TEXT,
     created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // 📜 LEASE AGREEMENTS
  db.run(`
    CREATE TABLE IF NOT EXISTS lease_agreements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      rental_request_id INTEGER,
      tenant_id INTEGER,
      property_id INTEGER,
      start_date TEXT,
      end_date TEXT,
      rent_amount TEXT,
      agreement_file TEXT,
      status TEXT DEFAULT 'Active',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 💰 PAYMENTS
  db.run(`
    CREATE TABLE IF NOT EXISTS rental_payments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tenant_id INTEGER,
      property_id INTEGER,
      lease_id INTEGER,
      amount TEXT,
      payment_date TEXT,
      payment_method TEXT,
      status TEXT DEFAULT 'Paid',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 👤 TENANTS
  db.run(`
    CREATE TABLE IF NOT EXISTS tenants (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      property_id INTEGER,
      lease_id INTEGER,
      move_in_date TEXT,
      status TEXT DEFAULT 'Active'
    )
  `);

  // 🔔 NOTIFICATIONS
  db.run(`
    CREATE TABLE IF NOT EXISTS notifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      message TEXT,
      type TEXT,
      is_read INTEGER DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 🛠️ MAINTENANCE (ADD THIS HERE)
  db.run(`
    CREATE TABLE IF NOT EXISTS maintenance (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      property_id INTEGER,
      tenant_id INTEGER,
      issue TEXT,
      status TEXT DEFAULT 'Pending',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 💳 SAMPLE PAYMENT (REMOVE LATER IN PRODUCTION)
  db.run(`
    INSERT INTO rental_payments (tenant_id, property_id, amount, payment_date, status)
    VALUES (1, 1, '15000', '2026-05-23', 'Paid')
  `);
  db.run(`
  CREATE TABLE IF NOT EXISTS payments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tenant_id INTEGER,
    property_id INTEGER,
    amount TEXT,
    payment_date TEXT,
    status TEXT DEFAULT 'Paid',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);


};