import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { API_BASE, apiRequest } from "../utils/api";
import { useAuth } from "./AuthContext";

const EventContext = createContext(null);

const emptyData = {
  live: null,
  attendee: null,
  admin: null
};

export function EventProvider({ children }) {
  const { token, user } = useAuth();
  const [data, setData] = useState(emptyData);
  const [status, setStatus] = useState("idle");
  const [lastUpdated, setLastUpdated] = useState(null);
  const [socketState, setSocketState] = useState("offline");

  useEffect(() => {
    let isActive = true;

    async function loadData() {
      if (!token || !user) {
        setData(emptyData);
        return;
      }

      setStatus("loading");
      try {
        const live = await apiRequest("/api/live", {}, token);
        const attendee = await apiRequest("/api/attendee/dashboard", {}, token);
        const admin = user.role === "admin" ? await apiRequest("/api/admin/dashboard", {}, token) : null;

        if (!isActive) return;
        setData({ live, attendee, admin });
        setLastUpdated(new Date());
        setStatus("ready");
      } catch (error) {
        if (!isActive) return;
        setStatus("error");
      }
    }

    loadData();
    const interval = setInterval(loadData, 12000);

    return () => {
      isActive = false;
      clearInterval(interval);
    };
  }, [token, user]);

  useEffect(() => {
    if (!token || !user) return undefined;

    const wsBase = API_BASE.replace(/^http/, "ws");
    const socket = new WebSocket(`${wsBase}/ws`);

    socket.onopen = () => setSocketState("live");
    socket.onclose = () => setSocketState("offline");
    socket.onerror = () => setSocketState("error");
    socket.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        if (message.type === "live-update") {
          setData((current) => ({
            ...current,
            live: message.payload,
            attendee: current.attendee
              ? {
                  ...current.attendee,
                  crowdData: message.payload.crowdData,
                  queueStatus: message.payload.queueStatus,
                  parking: message.payload.parking,
                  smartNavigation: message.payload.routeSuggestions,
                  kpis: {
                    ...current.attendee.kpis,
                    averageWaitTime: message.payload.analytics.averageWaitTime,
                    crowdedZones: message.payload.analytics.crowdedZones,
                    availableParking: message.payload.parking.reduce((sum, item) => sum + item.available, 0)
                  }
                }
              : current.attendee,
            admin: current.admin
              ? {
                  ...current.admin,
                  crowdData: message.payload.crowdData,
                  queueStatus: message.payload.queueStatus,
                  parking: message.payload.parking,
                  analytics: {
                    ...current.admin.analytics,
                    ...message.payload.analytics
                  }
                }
              : current.admin
          }));
          setLastUpdated(new Date());
        }
      } catch {
        setSocketState("error");
      }
    };

    return () => socket.close();
  }, [token, user]);

  const submitFeedback = async (payload) => {
    const response = await apiRequest("/api/feedback", {
      method: "POST",
      body: JSON.stringify(payload)
    }, token);

    setData((current) => ({
      ...current,
      admin: current.admin
        ? { ...current.admin, feedback: [response.feedback, ...current.admin.feedback] }
        : current.admin
    }));

    return response.feedback;
  };

  const publishAlert = async (payload) => {
    const response = await apiRequest("/api/admin/alerts", {
      method: "POST",
      body: JSON.stringify(payload)
    }, token);

    setData((current) => ({
      ...current,
      admin: current.admin
        ? { ...current.admin, alerts: [response.alert, ...current.admin.alerts] }
        : current.admin
    }));

    return response.alert;
  };

  const value = useMemo(() => ({ ...data, status, lastUpdated, socketState, submitFeedback, publishAlert }), [data, status, lastUpdated, socketState]);

  return <EventContext.Provider value={value}>{children}</EventContext.Provider>;
}

export function useEventData() {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error("useEventData must be used inside EventProvider");
  }
  return context;
}
