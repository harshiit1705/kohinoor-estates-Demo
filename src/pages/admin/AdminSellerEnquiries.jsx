import { useState, Fragment } from "react";
import { useAppStore } from "../../store/AppStore";

const statusOptions = ["New", "Contacted", "Site Visit Scheduled", "Listed", "Not Interested"];

export default function AdminSellerEnquiries() {
  const { sellers, updateSellerEnquiry } = useAppStore();
  const [expanded, setExpanded] = useState(null);

  return (
    <div>
      <div className="mb-8">
        <div className="eyebrow mb-2">
          <span className="w-8 h-px bg-royal-600" />
          Sell / Rent Submissions
        </div>
        <h1 className="font-display text-3xl text-navy">Seller Enquiries</h1>
      </div>

      <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-navy/10 text-left text-ink/40 text-[11px] font-mono uppercase tracking-wide">
                <th className="px-6 py-4 font-medium">Owner</th>
                <th className="px-6 py-4 font-medium">Property</th>
                <th className="px-6 py-4 font-medium">Expected Price</th>
                <th className="px-6 py-4 font-medium">Images</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy/5">
              {sellers.map((s) => (
                <Fragment key={s.id}>
                  <tr
                    onClick={() => setExpanded(expanded === s.id ? null : s.id)}
                    className="hover:bg-sand/50 transition-colors cursor-pointer"
                  >
                    <td className="px-6 py-4">
                      <div className="text-navy font-medium">{s.name}</div>
                      <div className="text-ink/40 text-xs">{s.phone}</div>
                    </td>
                    <td className="px-6 py-4 text-ink/60">
                      <div>{s.propertyType} · {s.purpose}</div>
                      <div className="text-xs text-ink/40">{s.city}</div>
                    </td>
                    <td className="px-6 py-4 font-mono text-royal-600">{s.expectedPrice || "—"}</td>
                    <td className="px-6 py-4 text-ink/60 text-xs">{s.images?.length || 0} uploaded</td>
                    <td className="px-6 py-4">
                      <select
                        value={s.status}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => updateSellerEnquiry(s.id, { status: e.target.value })}
                        className="text-xs border border-navy/15 rounded-full px-3 py-1.5 focus:outline-none focus-ring bg-white"
                      >
                        {statusOptions.map((opt) => (
                          <option key={opt}>{opt}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                  {expanded === s.id && (
                    <tr>
                      <td colSpan={5} className="px-6 pb-6 bg-sand/50">
                        <div className="grid sm:grid-cols-2 gap-4 pt-2">
                          <div>
                            <div className="text-[11px] font-mono uppercase tracking-wide text-ink/40 mb-1">Address</div>
                            <p className="text-ink/70 text-sm">{s.address || "—"}</p>
                          </div>
                          <div>
                            <div className="text-[11px] font-mono uppercase tracking-wide text-ink/40 mb-1">Contact</div>
                            <p className="text-ink/70 text-sm">{s.email || "—"}</p>
                          </div>
                          <div className="sm:col-span-2">
                            <div className="text-[11px] font-mono uppercase tracking-wide text-ink/40 mb-1">Description</div>
                            <p className="text-ink/70 text-sm">{s.description || "—"}</p>
                          </div>
                          {s.images?.length > 0 && (
                            <div className="sm:col-span-2 flex gap-2 flex-wrap">
                              {s.images.map((img, i) => (
                                <img key={i} src={img} alt="" className="w-16 h-16 rounded-lg object-cover" />
                              ))}
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
              {sellers.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center text-ink/40 text-sm">
                    No seller enquiries yet. Submissions from "Sell Your
                    Property" and "Rent Your Property" appear here.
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
