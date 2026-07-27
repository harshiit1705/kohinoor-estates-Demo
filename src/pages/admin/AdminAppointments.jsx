import { useState } from "react";
import { useAppStore } from "../../store/AppStore";

const tabs = ["Upcoming", "Completed", "Cancelled", "Rescheduled"];

export default function AdminAppointments() {
  const { appointments, updateAppointment } = useAppStore();
  const [tab, setTab] = useState("Upcoming");

  const filtered = appointments.filter((a) => a.status === tab);

  return (
    <div>
      <div className="mb-8">
        <div className="eyebrow mb-2">
          <span className="w-8 h-px bg-royal-600" />
          Site Visits
        </div>
        <h1 className="font-display text-3xl text-navy">Appointments</h1>
      </div>

      <div className="flex gap-2 flex-wrap mb-6">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide border transition-colors focus-ring ${
              tab === t
                ? "bg-navy text-white border-navy"
                : "bg-white text-navy/60 border-navy/15 hover:border-navy/40"
            }`}
          >
            {t} ({appointments.filter((a) => a.status === t).length})
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((a) => (
          <div key={a.id} className="bg-white rounded-2xl shadow-soft p-6">
            <div className="text-navy font-medium mb-1">{a.property || "General Enquiry"}</div>
            <div className="text-ink/50 text-xs mb-4">
              {a.leadName || "Website Visitor"}{a.phone ? ` · ${a.phone}` : ""}
            </div>
            <div className="font-mono text-xs text-ink/40 mb-5">
              Requested {new Date(a.createdAt).toLocaleDateString()}
            </div>
            <div className="flex gap-2 flex-wrap">
              {tabs.filter((t) => t !== a.status).map((t) => (
                <button
                  key={t}
                  onClick={() => updateAppointment(a.id, { status: t })}
                  className="text-[11px] font-medium text-navy/60 bg-sand border border-navy/10 rounded-full px-3 py-1.5 hover:border-royal-400 hover:text-royal-600 transition-colors"
                >
                  Mark {t}
                </button>
              ))}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="sm:col-span-2 lg:col-span-3 bg-white rounded-2xl shadow-soft px-6 py-16 text-center text-ink/40 text-sm">
            No {tab.toLowerCase()} appointments.
          </div>
        )}
      </div>
    </div>
  );
}
