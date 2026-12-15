-- Example UNSAFE migration (will trigger PG001, PG003, PG008)
CREATE INDEX idx_orders_user_id ON orders (user_id);
ALTER TABLE orders ADD CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users(id);

-- Example SAFE zero-downtime rewrite:
-- SET lock_timeout = '2s';
-- CREATE INDEX CONCURRENTLY idx_orders_user_id ON orders (user_id);
-- ALTER TABLE orders ADD CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users(id) NOT VALID;
-- ALTER TABLE orders VALIDATE CONSTRAINT fk_orders_user;
