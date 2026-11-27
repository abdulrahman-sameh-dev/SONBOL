-- Sonbol MVP schema. No price, cost or payment columns on purpose: pricing is undecided.
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin','ops','field','engineer')),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE farms (
  id SERIAL PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  owner_name TEXT NOT NULL,
  phone TEXT,
  village TEXT,
  consent BOOLEAN NOT NULL DEFAULT FALSE,
  contact_pref TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE plots (
  id SERIAL PRIMARY KEY,
  farm_id INT NOT NULL REFERENCES farms(id),
  code TEXT NOT NULL UNIQUE,
  crop TEXT,
  variety TEXT,
  growth_stage TEXT,
  irrigation TEXT,
  area_feddan NUMERIC
);
CREATE TABLE cases (
  id SERIAL PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  farm_id INT NOT NULL REFERENCES farms(id),
  plot_id INT NOT NULL REFERENCES plots(id),
  package TEXT NOT NULL DEFAULT 'standard' CHECK (package IN ('basic','standard','premium')),
  status_token TEXT NOT NULL UNIQUE,
  created_by INT REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  closed_at TIMESTAMPTZ
);
CREATE TABLE case_gates (
  case_id INT NOT NULL REFERENCES cases(id),
  gate TEXT NOT NULL CHECK (gate IN ('G1','G2','G3','G4','G5','G6')),
  passed_by INT REFERENCES users(id),
  passed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  note TEXT,
  PRIMARY KEY (case_id, gate)
);
CREATE TABLE samples (
  id SERIAL PRIMARY KEY,
  case_id INT NOT NULL REFERENCES cases(id),
  sample_code TEXT NOT NULL UNIQUE,
  collected_at TIMESTAMPTZ,
  collected_by INT REFERENCES users(id),
  depth_cm TEXT,
  points INT,
  lab_name TEXT,
  dispatched_at TIMESTAMPTZ,
  received_at TIMESTAMPTZ,
  custody_note TEXT,
  identity_ok BOOLEAN NOT NULL DEFAULT FALSE,
  custody_ok BOOLEAN NOT NULL DEFAULT FALSE,
  lab_accepted BOOLEAN NOT NULL DEFAULT FALSE
);
CREATE TABLE lab_reports (
  id SERIAL PRIMARY KEY,
  case_id INT NOT NULL REFERENCES cases(id),
  sample_id INT NOT NULL REFERENCES samples(id),
  report_date DATE,
  methods TEXT,
  results TEXT,
  file_name TEXT,
  file_mime TEXT,
  file_data BYTEA,
  right_sample BOOLEAN NOT NULL DEFAULT FALSE,
  tests_complete BOOLEAN NOT NULL DEFAULT FALSE,
  units_checked BOOLEAN NOT NULL DEFAULT FALSE,
  uploaded_by INT REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE recommendations (
  id SERIAL PRIMARY KEY,
  case_id INT NOT NULL REFERENCES cases(id),
  version INT NOT NULL,
  sections JSONB NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','submitted','approved','superseded')),
  prepared_by INT REFERENCES users(id),
  approved_by INT REFERENCES users(id),
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (case_id, version)
);
CREATE TABLE follow_ups (
  id SERIAL PRIMARY KEY,
  case_id INT NOT NULL REFERENCES cases(id),
  kind TEXT NOT NULL CHECK (kind IN ('visit','call','reanalysis')),
  due_at DATE,
  done_at TIMESTAMPTZ,
  note TEXT,
  farmer_feedback TEXT,
  done_by INT REFERENCES users(id)
);
CREATE TABLE issues (
  id SERIAL PRIMARY KEY,
  case_id INT NOT NULL REFERENCES cases(id),
  kind TEXT NOT NULL CHECK (kind IN ('complaint','safety','compliance','other')),
  critical BOOLEAN NOT NULL DEFAULT FALSE,
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','closed')),
  disposition TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  closed_at TIMESTAMPTZ
);
-- Fertilizer is resold, not made: one simple order record per case, no prices.
CREATE TABLE product_orders (
  id SERIAL PRIMARY KEY,
  case_id INT NOT NULL REFERENCES cases(id),
  product_name TEXT NOT NULL,
  supplier_name TEXT,
  quantity TEXT,
  status TEXT NOT NULL DEFAULT 'requested' CHECK (status IN ('requested','confirmed','delivered')),
  delivery_date DATE,
  docs_checked BOOLEAN NOT NULL DEFAULT FALSE,
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE audit_log (
  id BIGSERIAL PRIMARY KEY,
  at TIMESTAMPTZ NOT NULL DEFAULT now(),
  user_id INT,
  action TEXT NOT NULL,
  entity TEXT NOT NULL,
  entity_id INT,
  detail JSONB
);
CREATE TABLE schema_migrations (name TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT now());
