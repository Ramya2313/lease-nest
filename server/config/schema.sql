CREATE TABLE rentals (
  id INTEGER PRIMARY KEY,
  property_id INTEGER,
  tenant_name TEXT,
  status TEXT
);

CREATE TABLE payments (
  id INTEGER PRIMARY KEY,
  user_id INTEGER,
  amount INTEGER,
  property TEXT,
  status TEXT,
  date TEXT
);

CREATE TABLE lease_agreements (
  id INTEGER PRIMARY KEY,
  user_id INTEGER,
  property_id INTEGER,
  start_date TEXT,
  end_date TEXT,
  rent_amount INTEGER
);