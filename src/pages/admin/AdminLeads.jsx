import { useState } from "react";
import { useAppStore } from "../../store/AppStore";

const statusOptions = ["New", "Contacted", "Qualified", "Site Visit", "Negotiation", "Closed", "Lost"];

const scoreColor = (score) => {
  if (score >= 75) return "bg-orange-50 text-orange-600";
  if (score >= 50) return "bg-amber-50 text-amber-600";
  return "bg-ink/10 text-ink/50";
};

export default function AdminLeads() {
  const { leads, updateLead } = useAppStore();
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = statusFilter === "All" ? leads : leads.filter((l) => l.status === statusFilter);

  return (
    <div>
      <div className="mb-8">
        <div className="eyebrow mb-2">
          <span className="w-8 h-px bg-royal-600" />
          Pipeline
        </div>
        <h1 className="font-display text-3xl text-navy">Leads</h1>
      </div>

      <div className="flex gap-2 flex-wrap mb-6">
        {["All", ...statusOptions].map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide border transition-colors focus-ring ${
              statusFilter === s
                ? "bg-navy text-white border-navy"
                : "bg-white text-navy/60 border-navy/15 hover:border-navy/40"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-navy/10 text-left text-ink/40 text-[11px] font-mono uppercase tracking-wide">
                <th className="px-6 py-4 font-medium">Lead</th>
                <th className="px-6 py-4 font-medium">Contact</th>
                <th className="px-6 py-4 font-medium">Interested In</th>
                <th className="px-6 py-4 font-medium">Budget</th>
                <th className="px-6 py-4 font-medium">Score</th>
                <th className="px-6 py-4 font-medium">Source</th>
                <th className="px-6 py-4 font-medium">Agent</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy/5">
              {filtered.map((l) => (
                <tr key={l.id} className="hover:bg-sand/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="text-navy font-medium">{l.name || "Unnamed"}</div>
                    <div className="text-ink/40 text-xs font-mono">{new Date(l.lastUpdated).toLocaleDateString()}</div>
                  </td>
                  <td className="px-6 py-4 text-ink/60">
                    <div>{l.phone || "—"}</div>
                    <div className="text-xs text-ink/40">{l.email || ""}</div>
                  </td>
                  <td className="px-6 py-4 text-ink/60 max-w-[160px] truncate">
                    {l.interestedProperty || l.location || "—"}
                  </td>
                  <td className="px-6 py-4 font-mono text-navy/70">{l.budget || "—"}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[11px] font-mono px-2 py-1 rounded-full ${scoreColor(l.leadScore)}`}>
                      {l.leadScore}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-ink/60 text-xs">{l.source}</td>
                  <td className="px-6 py-4 text-ink/60 text-xs">{l.assignedAgent}</td>
                  <td className="px-6 py-4">
                    <select
                      value={l.status}
                      onChange={(e) => updateLead(l.id, { status: e.target.value })}
                      className="text-xs border border-navy/15 rounded-full px-3 py-1.5 focus:outline-none focus-ring bg-white"
                    >
                      {statusOptions.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-6 py-16 text-center text-ink/40 text-sm">
                    No leads yet. Submissions from the contact form and AI
                    assistant will appear here automatically.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
