import { useState } from "react";
import { Link } from "react-router-dom";
import {
  HiOutlinePlus,
  HiOutlinePencilSquare,
  HiOutlineTrash,
  HiOutlineArchiveBox,
  HiOutlineStar,
  HiChevronDown,
} from "react-icons/hi2";
import { useAppStore } from "../../store/AppStore";

const statusStyles = {
  Available: "bg-emerald-50 text-emerald-700",
  Featured: "bg-royal-50 text-royal-600",
  Sold: "bg-navy/10 text-navy",
  Rented: "bg-amber-50 text-amber-700",
  Draft: "bg-ink/10 text-ink/60",
  Archived: "bg-ink/5 text-ink/40",
};

export default function AdminProperties() {
  const { properties, setListingStatus, deleteProperty } = useAppStore();
  const [filter, setFilter] = useState("All");
  const [openMenu, setOpenMenu] = useState(null);

  const filtered =
    filter === "All" ? properties : properties.filter((p) => p.listingStatus === filter);

  const confirmDelete = (id, title) => {
    if (window.confirm(`Delete "${title}"? This can't be undone.`)) {
      deleteProperty(id);
    }
    setOpenMenu(null);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <div className="eyebrow mb-2">
            <span className="w-8 h-px bg-royal-600" />
            Listings
          </div>
          <h1 className="font-display text-3xl text-navy">Properties</h1>
        </div>
        <Link to="/admin/properties/new" className="btn-primary !py-2.5">
          <HiOutlinePlus /> Add Property
        </Link>
      </div>

      <div className="flex gap-2 flex-wrap mb-6">
        {["All", "Available", "Featured", "Sold", "Rented", "Draft", "Archived"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide border transition-colors focus-ring ${
              filter === s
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
                <th className="px-6 py-4 font-medium">Property</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium">Location</th>
                <th className="px-6 py-4 font-medium">Price</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy/5">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-sand/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt="" className="w-11 h-11 rounded-lg object-cover shrink-0" />
                      <div className="min-w-0">
                        <div className="text-navy font-medium truncate max-w-[180px]">{p.title}</div>
                        <div className="text-ink/40 text-xs font-mono">{p.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-ink/60">{p.type}</td>
                  <td className="px-6 py-4 text-ink/60 max-w-[160px] truncate">{p.location}</td>
                  <td className="px-6 py-4 font-mono text-royal-600">{p.priceLabel}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[11px] font-mono px-2.5 py-1 rounded-full ${statusStyles[p.listingStatus] || "bg-ink/10 text-ink/60"}`}>
                      {p.listingStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-1 relative">
                      <Link
                        to={`/admin/properties/${p.id}/edit`}
                        aria-label="Edit property"
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-navy/50 hover:bg-navy/5 hover:text-navy transition-colors"
                      >
                        <HiOutlinePencilSquare />
                      </Link>
                      <button
                        onClick={() => setListingStatus(p.id, "Archived")}
                        aria-label="Archive property"
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-navy/50 hover:bg-navy/5 hover:text-navy transition-colors"
                      >
                        <HiOutlineArchiveBox />
                      </button>
                      <button
                        onClick={() => confirmDelete(p.id, p.title)}
                        aria-label="Delete property"
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-navy/50 hover:bg-red-50 hover:text-red-600 transition-colors"
                      >
                        <HiOutlineTrash />
                      </button>
                      <div className="relative">
                        <button
                          onClick={() => setOpenMenu(openMenu === p.id ? null : p.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-navy/50 hover:bg-navy/5 hover:text-navy transition-colors"
                          aria-label="More actions"
                        >
                          <HiChevronDown />
                        </button>
                        {openMenu === p.id && (
                          <div className="absolute right-0 top-9 z-10 bg-white rounded-xl shadow-premium border border-navy/5 py-1.5 w-40">
                            {[
                              ["Mark Available", "Available"],
                              ["Mark Featured", "Featured"],
                              ["Mark Sold", "Sold"],
                              ["Mark Rented", "Rented"],
                              ["Save as Draft", "Draft"],
                            ].map(([label, status]) => (
                              <button
                                key={status}
                                onClick={() => {
                                  setListingStatus(p.id, status);
                                  setOpenMenu(null);
                                }}
                                className="w-full text-left px-4 py-2 text-xs text-navy/70 hover:bg-sand transition-colors flex items-center gap-2"
                              >
                                {status === "Featured" && <HiOutlineStar className="text-royal-500" size={12} />}
                                {label}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-ink/40 text-sm">
                    No properties match this filter.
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
