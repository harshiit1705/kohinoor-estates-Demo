import { Link } from "react-router-dom";
import {
  HiOutlineBuildingOffice2,
  HiOutlineTag,
  HiOutlineKey,
  HiOutlineStar,
  HiOutlineUserGroup,
  HiOutlineCalendarDays,
  HiOutlineHomeModern,
  HiOutlineEye,
} from "react-icons/hi2";
import { useAppStore } from "../../store/AppStore";

function StatCard({ icon: Icon, label, value, to }) {
  const content = (
    <div className="bg-white rounded-2xl shadow-soft p-6 hover:shadow-premium transition-shadow h-full">
      <div className="w-10 h-10 rounded-xl bg-navy flex items-center justify-center mb-4">
        <Icon className="text-royal-300 text-lg" />
      </div>
      <div className="font-display text-2xl text-navy">{value}</div>
      <div className="text-ink/50 text-xs mt-1">{label}</div>
    </div>
  );
  return to ? <Link to={to}>{content}</Link> : content;
}

function isToday(iso) {
  if (!iso) return false;
  const d = new Date(iso);
  const now = new Date();
  return d.toDateString() === now.toDateString();
}

export default function AdminDashboard() {
  const { properties, leads, sellers, appointments } = useAppStore();

  const forSale = properties.filter((p) => (p.purpose || "Buy") === "Buy" && p.listingStatus !== "Archived");
  const forRent = properties.filter((p) => p.purpose === "Rent" && p.listingStatus !== "Archived");
  const featured = properties.filter((p) => p.listingStatus === "Featured");
  const todaysLeads = leads.filter((l) => isToday(l.lastUpdated) || isToday(l.createdAt));
  const upcomingAppointments = appointments.filter((a) => a.status === "Upcoming");

  const stats = [
    { icon: HiOutlineBuildingOffice2, label: "Total Properties", value: properties.length, to: "/admin/properties" },
    { icon: HiOutlineTag, label: "Properties for Sale", value: forSale.length, to: "/admin/properties" },
    { icon: HiOutlineKey, label: "Properties for Rent", value: forRent.length, to: "/admin/properties" },
    { icon: HiOutlineStar, label: "Featured Properties", value: featured.length, to: "/admin/properties" },
    { icon: HiOutlineUserGroup, label: "Today's Leads", value: todaysLeads.length, to: "/admin/leads" },
    { icon: HiOutlineCalendarDays, label: "Appointments", value: upcomingAppointments.length, to: "/admin/appointments" },
    { icon: HiOutlineHomeModern, label: "Seller Enquiries", value: sellers.length, to: "/admin/sellers" },
  ];

  const recentLeads = [...leads].slice(0, 6);
  const recentSellers = [...sellers].slice(0, 4);
  const mostViewed = [...properties].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <div className="eyebrow mb-2">
            <span className="w-8 h-px bg-royal-600" />
            Overview
          </div>
          <h1 className="font-display text-3xl text-navy">Dashboard</h1>
        </div>
        <Link to="/admin/properties" className="btn-primary !py-2.5">
          + Add Property
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-soft p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-lg text-navy">Latest Messages</h2>
            <Link to="/admin/leads" className="text-xs text-royal-600 font-medium hover:underline">
              View all
            </Link>
          </div>
          {recentLeads.length === 0 ? (
            <p className="text-ink/40 text-sm py-8 text-center">
              No leads yet — enquiries from the site will show up here.
            </p>
          ) : (
            <div className="divide-y divide-navy/5">
              {recentLeads.map((l) => (
                <div key={l.id} className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-royal-50 text-royal-600 flex items-center justify-center text-xs font-medium shrink-0">
                      {(l.name || "?").slice(0, 1).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="text-navy text-sm font-medium truncate">{l.name || "Unnamed lead"}</div>
                      <div className="text-ink/40 text-xs truncate">
                        {l.interestedProperty || l.source || "General enquiry"}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-ink/40 shrink-0">{l.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-soft p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-lg text-navy">Most Viewed</h2>
            <HiOutlineEye className="text-ink/30" />
          </div>
          <div className="space-y-3">
            {mostViewed.map((p) => (
              <div key={p.id} className="flex items-center gap-3">
                <img src={p.image} alt="" className="w-10 h-10 rounded-lg object-cover shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-navy text-xs font-medium truncate">{p.title}</div>
                  <div className="text-ink/40 text-[11px]">{p.views || 0} views</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-soft p-6 mt-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-lg text-navy">Recent Seller Enquiries</h2>
          <Link to="/admin/sellers" className="text-xs text-royal-600 font-medium hover:underline">
            View all
          </Link>
        </div>
        {recentSellers.length === 0 ? (
          <p className="text-ink/40 text-sm py-8 text-center">
            No seller enquiries yet — submissions from "Sell / Rent Your
            Property" will show up here.
          </p>
        ) : (
          <div className="divide-y divide-navy/5">
            {recentSellers.map((s) => (
              <div key={s.id} className="flex items-center justify-between py-3">
                <div>
                  <div className="text-navy text-sm font-medium">{s.name}</div>
                  <div className="text-ink/40 text-xs">
                    {s.propertyType} · {s.city} · {s.purpose}
                  </div>
                </div>
                <span className="text-[11px] font-mono text-ink/40">{s.expectedPrice || "—"}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
