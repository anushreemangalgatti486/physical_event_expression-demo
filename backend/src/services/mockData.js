import bcrypt from "bcryptjs";

const now = Date.now();

export const demoUsers = [
  {
    id: 1,
    name: "Aarav Patel",
    email: "fan@stadiumops.ai",
    role: "user",
    seat_no: "A-12-18",
    gate: "Gate 2 - East",
    parking_zone: "P2 Blue",
    passwordHash: bcrypt.hashSync("fan123", 10)
  },
  {
    id: 2,
    name: "Maya Singh",
    email: "admin@stadiumops.ai",
    role: "admin",
    seat_no: "OPS-01",
    gate: "Operations Gate",
    parking_zone: "Staff Lot",
    passwordHash: bcrypt.hashSync("admin123", 10)
  }
];

export const initialState = {
  event: {
    name: "National Cup Final",
    venue: "Smart Arena",
    status: "Live Operations",
    capacity: 65000,
    weather: "24C, clear skies",
    kickoffTime: "19:00"
  },
  tickets: [
    { ticket_id: "TKT-1001", user_id: 1, seat_no: "A-12-18", gate: "Gate 2 - East", qr_code: "QR-ENTRY-1001" },
    { ticket_id: "TKT-ADMIN-01", user_id: 2, seat_no: "OPS-01", gate: "Operations Gate", qr_code: "QR-OPS-0001" }
  ],
  crowdData: [
    { id: 1, location: "North Gate", density_level: 32, flow_state: "smooth", timestamp: new Date(now - 1000 * 60 * 2).toISOString() },
    { id: 2, location: "East Gate", density_level: 54, flow_state: "moderate", timestamp: new Date(now - 1000 * 60 * 2).toISOString() },
    { id: 3, location: "West Concourse", density_level: 86, flow_state: "crowded", timestamp: new Date(now - 1000 * 60 * 2).toISOString() },
    { id: 4, location: "South Exit", density_level: 28, flow_state: "smooth", timestamp: new Date(now - 1000 * 60 * 2).toISOString() },
    { id: 5, location: "Lower Bowl", density_level: 61, flow_state: "moderate", timestamp: new Date(now - 1000 * 60 * 2).toISOString() }
  ],
  queueStatus: [
    { id: 1, service_type: "Entry Gate", name: "Gate 2 - East", wait_time: 10, trend: "down", prebook_available: false, fast_lane: true },
    { id: 2, service_type: "Food Stall", name: "Central Grill", wait_time: 18, trend: "up", prebook_available: true, fast_lane: true },
    { id: 3, service_type: "Restroom", name: "Upper Deck Restroom", wait_time: 5, trend: "steady", prebook_available: false, fast_lane: false },
    { id: 4, service_type: "Merch Store", name: "North Team Shop", wait_time: 7, trend: "down", prebook_available: true, fast_lane: true }
  ],
  parking: [
    { id: 1, zone: "P1 Platinum", available: 34, total: 120, gate: "VIP Gate", walking_minutes: 4, guidance: "Follow boulevard lane A" },
    { id: 2, zone: "P2 Blue", available: 104, total: 240, gate: "Gate 2 - East", walking_minutes: 7, guidance: "Use service road 3 for the shortest walk" },
    { id: 3, zone: "P3 Green", available: 22, total: 190, gate: "Gate 1 - North", walking_minutes: 11, guidance: "Take the north footbridge to avoid crowd spillover" }
  ],
  notifications: [
    { id: 1, message: "Gate 2 security screening moved slightly east to speed up entry.", user_id: 1, level: "info", time: new Date(now - 1000 * 60 * 5).toISOString() },
    { id: 2, message: "West Concourse congestion detected. Fans should reroute via the East retail bridge.", user_id: null, level: "warning", time: new Date(now - 1000 * 60 * 10).toISOString() },
    { id: 3, message: "Rain contingency exit plan prepared for post-match dispersal.", user_id: null, level: "info", time: new Date(now - 1000 * 60 * 20).toISOString() }
  ],
  feedback: [
    { id: 1, rating: 5, comments: "QR lane entry was very smooth.", zone: "Gate 2 - East", created_at: new Date(now - 1000 * 60 * 30).toISOString() },
    { id: 2, rating: 4, comments: "Parking signage was good, but halftime food lines were long.", zone: "P2 Blue", created_at: new Date(now - 1000 * 60 * 45).toISOString() }
  ],
  adminAlerts: [
    { id: 1, title: "Crowd surge alert", message: "West Concourse exceeded 85% density. Redirect spectators toward East concessions.", priority: "high", created_at: new Date(now - 1000 * 60 * 8).toISOString() },
    { id: 2, title: "Parking rebalance", message: "Late arrivals should be directed to P2 Blue where over 100 spaces remain.", priority: "medium", created_at: new Date(now - 1000 * 60 * 14).toISOString() }
  ],
  incidents: [
    { id: 1, title: "Medical assistance requested", zone: "Lower Bowl", severity: "high", status: "assigned", owner: "Team Echo", updated_at: new Date(now - 1000 * 60 * 4).toISOString() },
    { id: 2, title: "Queue spike near Central Grill", zone: "West Concourse", severity: "medium", status: "monitoring", owner: "Retail Ops", updated_at: new Date(now - 1000 * 60 * 6).toISOString() }
  ],
  schedule: [
    { id: 1, time: "17:30", title: "Gates open", status: "done" },
    { id: 2, time: "18:15", title: "Warm-up session", status: "live" },
    { id: 3, time: "19:00", title: "Kickoff", status: "upcoming" },
    { id: 4, time: "20:45", title: "Expected exit wave", status: "upcoming" }
  ],
  servicePrebookOptions: [
    { id: 1, item: "Combo Meal", pickup_point: "Snack Hub East", ready_in: "12 min" },
    { id: 2, item: "Family Beverage Pack", pickup_point: "Central Grill Express", ready_in: "8 min" },
    { id: 3, item: "Merch Pickup", pickup_point: "North Team Shop", ready_in: "6 min" }
  ]
};
