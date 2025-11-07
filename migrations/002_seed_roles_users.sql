-- 002_seed_roles_users.sql
INSERT INTO roles (name) VALUES ('admin') ON CONFLICT DO NOTHING;
INSERT INTO roles (name) VALUES ('supervisor') ON CONFLICT DO NOTHING;
INSERT INTO roles (name) VALUES ('cashier') ON CONFLICT DO NOTHING;

-- Placeholder users (replace the UUIDs with Supabase Auth user IDs after creating accounts)
INSERT INTO users (id, email, name, role_id) VALUES
  ('00000000-0000-0000-0000-000000000001','patie.banda1979@gmail.com','Patience Banda',(SELECT id FROM roles WHERE name='admin'))
  ON CONFLICT (email) DO NOTHING;

INSERT INTO users (id, email, name, role_id) VALUES
  ('00000000-0000-0000-0000-000000000002','brendaiphani25@gmail.com','Brenda Iphani',(SELECT id FROM roles WHERE name='cashier'))
  ON CONFLICT (email) DO NOTHING;

INSERT INTO users (id, email, name, role_id) VALUES
  ('00000000-0000-0000-0000-000000000003','josephbanda839@gmail.com','Joseph Banda',(SELECT id FROM roles WHERE name='cashier'))
  ON CONFLICT (email) DO NOTHING;

INSERT INTO users (id, email, name, role_id) VALUES
  ('00000000-0000-0000-0000-000000000004','promisebanda25@gmail.com','Promise Banda',(SELECT id FROM roles WHERE name='cashier'))
  ON CONFLICT (email) DO NOTHING;
