import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import seedProperties from "../data/properties";

/**
 * Frontend-only data layer for the demo.
 *
 * There is no real backend in this project, so every "database" here is
 * localStorage. Swap the read/write calls in this file for real API calls
 * (REST/GraphQL) once a backend exists — every component only talks to
 * the hook below, never to localStorage directly, so that swap is
 * isolated to this one file.
 */

const KEYS = {
  properties: "kohinoor_properties_v1",
  leads: "kohinoor_leads_v1",
  sellers: "kohinoor_seller_enquiries_v1",
  appointments: "kohinoor_appointments_v1",
  auth: "kohinoor_admin_auth_v1",
  users: "kohinoor_admin_users_v1",
};

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — fail silently in this demo */
  }
}

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

// The single email address that gets admin access. This is checked
// explicitly on every login and registration below, regardless of
// whatever role happens to be stored for the account — so this one
// line is the actual source of truth for who is an admin, not the
// stored `role` field. Change this value to change who's an admin.
const ADMIN_EMAIL = "kohinoor.owner@internal-access.in";

function roleForEmail(email) {
  return email.trim().toLowerCase() === ADMIN_EMAIL ? "admin" : "customer";
}

function seedWithDefaults() {
  return seedProperties.map((p) => ({
    ...p,
    images: p.images || [p.image],
    purpose: p.purpose || "Buy",
    listingStatus: p.listingStatus || "Featured",
    views: p.views ?? Math.floor(40 + Math.random() * 200),
    createdAt: p.createdAt || new Date().toISOString(),
  }));
}

// Seed account so the panel is usable on first load without a signup
// step. This is a frontend-only demo — the check happens in this same
// bundle that ships to the browser, so it is not a substitute for real
// server-side auth. Swap this whole module for real API calls before
// handling anything sensitive.
function seedUsers() {
  return [
    {
      id: "user-seed",
      name: "Property Admin",
      email: ADMIN_EMAIL,
      password: "Estates#2026",
      role: "admin",
    },
  ];
}

const AppStoreContext = createContext(null);

export function AppStoreProvider({ children }) {
  const [properties, setProperties] = useState(() => load(KEYS.properties, null) || seedWithDefaults());
  const [leads, setLeads] = useState(() => load(KEYS.leads, []));
  const [sellers, setSellers] = useState(() => load(KEYS.sellers, []));
  const [appointments, setAppointments] = useState(() => load(KEYS.appointments, []));
  const [users, setUsers] = useState(() => load(KEYS.users, null) || seedUsers());
  const [currentUser, setCurrentUser] = useState(() => load(KEYS.auth, null));
  const isAuthenticated = Boolean(currentUser);
  const isAdmin = currentUser?.role === "admin";

  useEffect(() => save(KEYS.properties, properties), [properties]);
  useEffect(() => save(KEYS.leads, leads), [leads]);
  useEffect(() => save(KEYS.sellers, sellers), [sellers]);
  useEffect(() => save(KEYS.appointments, appointments), [appointments]);
  useEffect(() => save(KEYS.users, users), [users]);
  useEffect(() => save(KEYS.auth, currentUser), [currentUser]);

  // ---- Auth -------------------------------------------------------------
  const login = useCallback(
    (email, password) => {
      const match = users.find(
        (u) => u.email.trim().toLowerCase() === email.trim().toLowerCase() && u.password === password
      );
      if (match) {
        // The email address decides the role here, not whatever is
        // stored on the account — see roleForEmail / ADMIN_EMAIL above.
        const session = { id: match.id, name: match.name, email: match.email, role: roleForEmail(match.email) };
        setCurrentUser(session);
        return { ok: true, user: session };
      }
      return { ok: false, error: "Incorrect email or password." };
    },
    [users]
  );

  const register = useCallback(
    (name, email, password) => {
      const exists = users.some((u) => u.email.trim().toLowerCase() === email.trim().toLowerCase());
      if (exists) return { ok: false, error: "An account with this email already exists." };
      const role = roleForEmail(email);
      const user = { id: uid("USER"), name, email, password, role };
      setUsers((list) => [...list, user]);
      const session = { id: user.id, name: user.name, email: user.email, role };
      setCurrentUser(session);
      return { ok: true, user: session };
    },
    [users]
  );

  const logout = useCallback(() => setCurrentUser(null), []);

  // ---- Properties ---------------------------------------------------------
  const addProperty = useCallback((data) => {
    const property = {
      id: data.id || uid("KE"),
      views: 0,
      createdAt: new Date().toISOString(),
      listingStatus: data.listingStatus || "Draft",
      ...data,
    };
    setProperties((list) => [property, ...list]);
    return property;
  }, []);

  const updateProperty = useCallback((id, patch) => {
    setProperties((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }, []);

  const deleteProperty = useCallback((id) => {
    setProperties((list) => list.filter((p) => p.id !== id));
  }, []);

  const setListingStatus = useCallback(
    (id, listingStatus) => updateProperty(id, { listingStatus }),
    [updateProperty]
  );

  // ---- Leads --------------------------------------------------------------
  const addLead = useCallback((data) => {
    const lead = {
      id: uid("LEAD"),
      status: "New",
      leadScore: data.leadScore ?? 50,
      source: data.source || "Website",
      assignedAgent: data.assignedAgent || "Unassigned",
      lastUpdated: new Date().toISOString(),
      ...data,
    };
    setLeads((list) => [lead, ...list]);
    return lead;
  }, []);

  const updateLead = useCallback((id, patch) => {
    setLeads((list) =>
      list.map((l) => (l.id === id ? { ...l, ...patch, lastUpdated: new Date().toISOString() } : l))
    );
  }, []);

  // ---- Seller enquiries -----------------------------------------------------
  const addSellerEnquiry = useCallback((data) => {
    const enquiry = {
      id: uid("SELL"),
      status: "New",
      createdAt: new Date().toISOString(),
      ...data,
    };
    setSellers((list) => [enquiry, ...list]);
    return enquiry;
  }, []);

  const updateSellerEnquiry = useCallback((id, patch) => {
    setSellers((list) => list.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }, []);

  // ---- Appointments -------------------------------------------------------
  const addAppointment = useCallback((data) => {
    const appointment = {
      id: uid("APPT"),
      status: "Upcoming",
      createdAt: new Date().toISOString(),
      ...data,
    };
    setAppointments((list) => [appointment, ...list]);
    return appointment;
  }, []);

  const updateAppointment = useCallback((id, patch) => {
    setAppointments((list) => list.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  }, []);

  const value = useMemo(
    () => ({
      properties,
      leads,
      sellers,
      appointments,
      isAdmin,
      isAuthenticated,
      currentUser,
      login,
      register,
      logout,
      addProperty,
      updateProperty,
      deleteProperty,
      setListingStatus,
      addLead,
      updateLead,
      addSellerEnquiry,
      updateSellerEnquiry,
      addAppointment,
      updateAppointment,
    }),
    [
      properties,
      leads,
      sellers,
      appointments,
      isAdmin,
      isAuthenticated,
      currentUser,
      login,
      register,
      logout,
      addProperty,
      updateProperty,
      deleteProperty,
      setListingStatus,
      addLead,
      updateLead,
      addSellerEnquiry,
      updateSellerEnquiry,
      addAppointment,
      updateAppointment,
    ]
  );

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error("useAppStore must be used inside <AppStoreProvider>");
  return ctx;
}
