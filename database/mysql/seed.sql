INSERT IGNORE INTO roles (name, description) VALUES
  ('admin', 'Acceso total al sistema'),
  ('user', 'Usuario estandar');

INSERT IGNORE INTO statuses (name, description) VALUES
  ('active', 'Usuario habilitado'),
  ('inactive', 'Usuario deshabilitado temporalmente'),
  ('blocked', 'Usuario bloqueado');