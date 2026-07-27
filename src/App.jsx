import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PropertyDetails from "./pages/PropertyDetails";
import SellProperty from "./pages/SellProperty";
import RentProperty from "./pages/RentProperty";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { RequireAuth, RequireAdmin, GuestOnly } from "./routes/guards";

// Admin routes are lazy-loaded so they never ship in the bundle a
// regular visitor downloads — they only fetch once someone with an
// admin account navigates into /admin.
const AdminLayout = lazy(() => import("./pages/admin/AdminLayout"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminProperties = lazy(() => import("./pages/admin/AdminProperties"));
const AdminPropertyForm = lazy(() => import("./pages/admin/AdminPropertyForm"));
const AdminLeads = lazy(() => import("./pages/admin/AdminLeads"));
const AdminSellerEnquiries = lazy(() => import("./pages/admin/AdminSellerEnquiries"));
const AdminAppointments = lazy(() => import("./pages/admin/AdminAppointments"));

function AdminFallback() {
  return (
    <div className="min-h-screen bg-navy flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-white/20 border-t-royal-400 rounded-full animate-spin" />
    </div>
  );
}

// Every page on the site — including the homepage — now sits behind
// <RequireAuth>: a visitor without an account is redirected to
// /register first (per current requirements, Register is the front
// door). Once signed in or signed up, admins land in /admin and
// everyone else lands on the homepage. The homepage itself (Home.jsx)
// and every component inside it are otherwise completely unchanged.
export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<GuestOnly><Login /></GuestOnly>} />
      <Route path="/register" element={<GuestOnly><Register /></GuestOnly>} />

      <Route element={<RequireAuth />}>
        <Route path="/" element={<Home />} />
        <Route path="/property/:id" element={<PropertyDetails />} />
        <Route path="/sell" element={<SellProperty />} />
        <Route path="/rent" element={<RentProperty />} />
      </Route>

      <Route element={<RequireAdmin />}>
        <Route
          path="/admin"
          element={
            <Suspense fallback={<AdminFallback />}>
              <AdminLayout />
            </Suspense>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="properties" element={<AdminProperties />} />
          <Route path="properties/new" element={<AdminPropertyForm />} />
          <Route path="properties/:id/edit" element={<AdminPropertyForm />} />
          <Route path="leads" element={<AdminLeads />} />
          <Route path="sellers" element={<AdminSellerEnquiries />} />
          <Route path="appointments" element={<AdminAppointments />} />
        </Route>
      </Route>
    </Routes>
  );
}
