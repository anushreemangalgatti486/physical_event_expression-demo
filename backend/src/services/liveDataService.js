import bcrypt from "bcryptjs";
import { getPool, getDatabaseStatus } from "../config/database.js";
import { demoUsers, initialState } from "./mockData.js";

const clone = (value) => JSON.parse(JSON.stringify(value));

const densityState = (density) => {
  if (density >= 75) return "crowded";
  if (density >= 45) return "moderate";
  return "smooth";
};

class LiveDataService {
  constructor() {
    this.state = clone(initialState);
  }

  tick() {
    const now = new Date().toISOString();

    this.state.crowdData = this.state.crowdData.map((zone, index) => {
      const drift = (index % 2 === 0 ? 1 : -1) * (Math.floor(Math.random() * 9) - 4);
      const density_level = Math.max(18, Math.min(96, zone.density_level + drift));
      return {
        ...zone,
        density_level,
        flow_state: densityState(density_level),
        timestamp: now
      };
    });

    this.state.queueStatus = this.state.queueStatus.map((queue, index) => {
      const drift = (index % 2 === 0 ? -1 : 1) * (Math.floor(Math.random() * 5) - 2);
      const wait_time = Math.max(2, Math.min(28, queue.wait_time + drift));
      return {
        ...queue,
        wait_time,
        trend: drift < 0 ? "down" : drift > 0 ? "up" : "steady"
      };
    });

    this.state.parking = this.state.parking.map((zone, index) => {
      const drift = index === 1 ? -2 : Math.floor(Math.random() * 5) - 2;
      const available = Math.max(6, Math.min(zone.total, zone.available + drift));
      return {
        ...zone,
        available
      };
    });
  }

  async authenticate(email, password) {
    const pool = getPool();
    if (pool) {
      const [rows] = await pool.query(
        "SELECT id, name, email, role, seat_no, gate, parking_zone, password_hash FROM Users WHERE email = ? LIMIT 1",
        [email]
      );
      const user = rows[0];
      if (!user) return null;
      const matches = await bcrypt.compare(password, user.password_hash);
      if (!matches) return null;
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        seat_no: user.seat_no,
        gate: user.gate,
        parking_zone: user.parking_zone
      };
    }

    const user = demoUsers.find((item) => item.email.toLowerCase() === email.toLowerCase());
    if (!user) return null;
    const matches = await bcrypt.compare(password, user.passwordHash);
    if (!matches) return null;
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      seat_no: user.seat_no,
      gate: user.gate,
      parking_zone: user.parking_zone
    };
  }

  getTicketForUser(userId) {
    return this.state.tickets.find((ticket) => ticket.user_id === userId);
  }

  buildRouteSuggestions() {
    const sortedZones = [...this.state.crowdData].sort((a, b) => a.density_level - b.density_level);
    const fastest = sortedZones[0];
    const busiest = sortedZones[sortedZones.length - 1];

    return {
      primary: `Use ${fastest.location} for the smoothest movement right now. Estimated traversal time ${Math.max(4, Math.round(fastest.density_level / 8))} minutes.`,
      alternate: `Avoid ${busiest.location} where density is ${busiest.density_level}%. Reroute through the East retail bridge or North promenade.`,
      evacuation: "Primary evacuation route uses the North promenade with South Exit as fallback if west-side density spikes above 90%."
    };
  }

  getAnalytics() {
    const avgWait = Math.round(this.state.queueStatus.reduce((sum, item) => sum + item.wait_time, 0) / this.state.queueStatus.length);
    const feedbackAverage = Number((this.state.feedback.reduce((sum, item) => sum + item.rating, 0) / this.state.feedback.length).toFixed(1));
    const crowdedCount = this.state.crowdData.filter((zone) => zone.flow_state === "crowded").length;

    return {
      averageWaitTime: avgWait,
      satisfactionScore: feedbackAverage,
      crowdedZones: crowdedCount,
      peakCongestionTimes: ["17:40", "18:05", "18:22"],
      evacuationReadiness: 92,
      aiPrediction: "West Concourse density is projected to drop by 12% in the next 15 minutes if east gate throughput remains steady.",
      recommendedGate: this.state.crowdData.reduce((best, current) => current.density_level < best.density_level ? current : best).location
    };
  }

  async addFeedback(payload) {
    const entry = {
      id: this.state.feedback.length + 1,
      rating: Number(payload.rating),
      comments: payload.comments,
      zone: payload.zone || "General",
      created_at: new Date().toISOString()
    };

    const pool = getPool();
    if (pool) {
      await pool.query(
        "INSERT INTO Feedback (rating, comments, zone, created_at) VALUES (?, ?, ?, NOW())",
        [entry.rating, entry.comments, entry.zone]
      );
      const [rows] = await pool.query(
        "SELECT id, rating, comments, zone, created_at FROM Feedback ORDER BY id DESC LIMIT 1"
      );
      this.state.feedback.unshift(rows[0]);
      return rows[0];
    }

    this.state.feedback.unshift(entry);
    return entry;
  }

  async addAdminAlert(payload) {
    const alert = {
      id: this.state.adminAlerts.length + 1,
      title: payload.title,
      message: payload.message,
      priority: payload.priority || "medium",
      created_at: new Date().toISOString()
    };

    this.state.adminAlerts.unshift(alert);
    this.state.notifications.unshift({
      id: this.state.notifications.length + 1,
      message: payload.message,
      user_id: null,
      level: payload.priority === "high" ? "warning" : "info",
      time: new Date().toISOString()
    });
    return alert;
  }

  async getAdminFeedback() {
    const pool = getPool();
    if (pool) {
      const [rows] = await pool.query(
        "SELECT id, rating, comments, zone, created_at FROM Feedback ORDER BY created_at DESC LIMIT 10"
      );
      return rows;
    }
    return this.state.feedback.slice(0, 10);
  }

  async getAttendeeDashboard(user) {
    this.tick();
    const analytics = this.getAnalytics();
    const ticket = this.getTicketForUser(user.id);

    return {
      database: getDatabaseStatus(),
      event: this.state.event,
      attendee: user,
      ticket,
      kpis: {
        averageWaitTime: analytics.averageWaitTime,
        crowdedZones: analytics.crowdedZones,
        availableParking: this.state.parking.reduce((sum, item) => sum + item.available, 0),
        notifications: this.state.notifications.length
      },
      smartNavigation: this.buildRouteSuggestions(),
      crowdData: this.state.crowdData,
      queueStatus: this.state.queueStatus,
      parking: this.state.parking,
      notifications: this.state.notifications.filter((item) => item.user_id === null || item.user_id === user.id),
      schedule: this.state.schedule,
      chatbotPrompts: [
        "Which gate should I use right now?",
        "Where is the shortest food queue?",
        "Guide me to the best exit after the match.",
        "Show me the nearest restroom with the lowest wait."
      ]
    };
  }

  async getPublicLiveData() {
    this.tick();
    const analytics = this.getAnalytics();

    return {
      database: getDatabaseStatus(),
      event: this.state.event,
      crowdData: this.state.crowdData,
      queueStatus: this.state.queueStatus,
      parking: this.state.parking,
      routeSuggestions: this.buildRouteSuggestions(),
      prebookOptions: this.state.servicePrebookOptions,
      analytics
    };
  }

  async getAdminDashboard() {
    this.tick();
    const analytics = this.getAnalytics();
    const feedback = await this.getAdminFeedback();

    return {
      database: getDatabaseStatus(),
      event: this.state.event,
      alerts: this.state.adminAlerts,
      incidents: this.state.incidents,
      notifications: this.state.notifications,
      crowdData: this.state.crowdData,
      queueStatus: this.state.queueStatus,
      parking: this.state.parking,
      analytics,
      feedback,
      operations: {
        staffOnline: 142,
        evacuationTeamsReady: 8,
        queuesOverThreshold: this.state.queueStatus.filter((item) => item.wait_time >= 15).length,
        wearableTracking: "Pilot active in lower bowl"
      }
    };
  }

  async getSocketPayload() {
    const publicData = await this.getPublicLiveData();
    return {
      type: "live-update",
      timestamp: new Date().toISOString(),
      payload: publicData
    };
  }
}

export const liveDataService = new LiveDataService();
