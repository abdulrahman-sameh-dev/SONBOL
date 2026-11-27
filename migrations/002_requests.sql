-- Public farmer requests (entered by the farmer himself). No price columns.
CREATE TABLE farm_requests (
  id SERIAL PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  status_token TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  governorate TEXT NOT NULL,
  village TEXT,
  area_feddan NUMERIC,
  crop TEXT NOT NULL,
  irrigation TEXT,
  concern TEXT,
  consent BOOLEAN NOT NULL,
  lang TEXT NOT NULL DEFAULT 'en',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','converted','closed')),
  case_id INT REFERENCES cases(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX farm_requests_phone_idx ON farm_requests(phone, created_at);
