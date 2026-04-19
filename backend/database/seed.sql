USE smart_event_experience;

INSERT INTO Users (id, name, email, password_hash, role, seat_no, gate, parking_zone)
VALUES
  (1, 'Aarav Patel', 'fan@stadiumops.ai', '$2a$10$DdhktPNCMTjDuabujR8CfuhYoAfDysgRc.r1fJnwKC5SlY2uzNKp2', 'user', 'A-12-18', 'Gate 2 - East', 'P2 Blue'),
  (2, 'Maya Singh', 'admin@stadiumops.ai', '$2a$10$KVc1ueYrxa7eLYU00PkrVenpnqU5Zit2ePSAuJPkJAykZZcaq35yK', 'admin', 'OPS-01', 'Operations Gate', 'Staff Lot')
ON DUPLICATE KEY UPDATE name = VALUES(name), role = VALUES(role), seat_no = VALUES(seat_no), gate = VALUES(gate), parking_zone = VALUES(parking_zone);

INSERT INTO Tickets (ticket_id, user_id, seat_no, gate, qr_code)
VALUES
  ('TKT-1001', 1, 'A-12-18', 'Gate 2 - East', 'QR-ENTRY-1001'),
  ('TKT-ADMIN-01', 2, 'OPS-01', 'Operations Gate', 'QR-OPS-0001')
ON DUPLICATE KEY UPDATE gate = VALUES(gate), qr_code = VALUES(qr_code);

INSERT INTO CrowdData (location, density_level, flow_state)
VALUES
  ('North Gate', 32, 'smooth'),
  ('East Gate', 54, 'moderate'),
  ('West Concourse', 86, 'crowded'),
  ('South Exit', 28, 'smooth'),
  ('Lower Bowl', 61, 'moderate');

INSERT INTO QueueStatus (service_type, service_name, wait_time, trend)
VALUES
  ('Entry Gate', 'Gate 2 - East', 10, 'down'),
  ('Food Stall', 'Central Grill', 18, 'up'),
  ('Restroom', 'Upper Deck Restroom', 5, 'steady'),
  ('Merch Store', 'North Team Shop', 7, 'down');

INSERT INTO Notifications (message, user_id, level)
VALUES
  ('Gate 2 security screening moved slightly east to speed up entry.', 1, 'info'),
  ('West Concourse congestion detected. Fans should reroute via the East retail bridge.', NULL, 'warning'),
  ('Rain contingency exit plan prepared for post-match dispersal.', NULL, 'info');

INSERT INTO Feedback (rating, comments, zone)
VALUES
  (5, 'QR lane entry was very smooth.', 'Gate 2 - East'),
  (4, 'Parking signage was good, but halftime food lines were long.', 'P2 Blue');
