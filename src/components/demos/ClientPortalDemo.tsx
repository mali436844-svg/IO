import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface ProjectRow {
  id: string;
  client: string;
  deliverable: string;
  amountUSD: string;
  status: "Active" | "Completed" | "Review";
}

const INITIAL_ROWS: ProjectRow[] = [
  { id: "PRJ-108", client: "Apex Advisory Group", deliverable: "WhatsApp Lead & Booking Bot", amountUSD: "$850", status: "Active" },
  { id: "PRJ-107", client: "Nordic Media Labs", deliverable: "YouTube Automation Pipeline", amountUSD: "$1,200", status: "Completed" },
  { id: "PRJ-106", client: "Gulf Capital Partners", deliverable: "Bilingual Corporate Website", amountUSD: "$1,450", status: "Completed" },
  { id: "PRJ-105", client: "Pulse Fitness Studio", deliverable: "Member Booking Web App", amountUSD: "$2,600", status: "Review" },
  { id: "PRJ-104", client: "Crest Legal Clinic", deliverable: "CRM Portal & Auto Alerts", amountUSD: "$1,900", status: "Active" },
];

export function ClientPortalDemo() {
  const [rows, setRows] = useState<ProjectRow[]>(INITIAL_ROWS);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [clientName, setClientName] = useState("");
  const [scope, setScope] = useState("Custom Web App");

  const filtered = rows.filter((r) => {
    const matchStatus = filter === "All" || r.status === filter;
    const q = search.toLowerCase();
    return matchStatus && (!q || r.client.toLowerCase().includes(q) || r.deliverable.toLowerCase().includes(q));
  });

  const addProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) return;
    setRows((prev) => [
      { id: `PRJ-${109 + prev.length}`, client: clientName.trim(), deliverable: scope, amountUSD: "$1,150", status: "Active" },
      ...prev,
    ]);
    setClientName("");
    setShowAdd(false);
  };

  const badge = (s: ProjectRow["status"]) =>
    s === "Completed"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : s === "Active"
      ? "bg-blue-50 text-[#0A66C2] border-blue-200"
      : "bg-amber-50 text-amber-700 border-amber-200";

  return (
    <div className="min-h-screen bg-[#F3F2EF] text-[#0F172A] antialiased font-sans flex">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col justify-between w-56 bg-white border-e border-[#DFDCD6] p-5 shrink-0">
        <div>
          <div className="flex items-center gap-2.5 pb-5 mb-5 border-b border-[#E2E8F0]">
            <div className="w-8 h-8 rounded-lg bg-[#0A66C2] text-white flex items-center justify-center font-extrabold text-[13px]">
              CP
            </div>
            <div>
              <div className="font-extrabold text-[14px] leading-none">ClientPulse</div>
              <div className="text-[10px] text-[#64748B] mt-0.5">Business Web App</div>
            </div>
          </div>
          <nav className="space-y-1 text-[13px] font-medium">
            <div className="px-3 py-2 rounded-lg bg-[#EFF6FF] text-[#0A66C2] font-semibold">
              <i className="bi bi-grid-1x2-fill me-2" />Dashboard
            </div>
            <div className="px-3 py-2 rounded-lg text-[#475569]"><i className="bi bi-kanban me-2" />Projects</div>
            <div className="px-3 py-2 rounded-lg text-[#475569]"><i className="bi bi-receipt me-2" />Invoices</div>
            <div className="px-3 py-2 rounded-lg text-[#475569]"><i className="bi bi-people me-2" />Clients</div>
          </nav>
        </div>
        <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 text-[11px] text-[#475569]">
          <div className="font-bold text-[#0F172A]">Cloud Sync Active</div>
          <div className="text-emerald-700 font-mono mt-0.5">99.98% uptime SLA</div>
        </div>
      </aside>

      <main className="flex-1 min-w-0 p-4 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <div className="text-[11px] font-mono text-[#64748B] uppercase">Custom Web App · SaaS Portal</div>
            <h1 className="text-[22px] font-extrabold text-[#0F172A] mt-0.5">Executive Client Portal</h1>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search client..."
              className="li-input px-3 py-1.5 rounded-lg text-[12.5px] w-36 sm:w-48"
            />
            <button
              type="button"
              onClick={() => setShowAdd(true)}
              className="px-3.5 py-2 rounded-lg bg-[#0A66C2] text-white text-[12px] font-bold cursor-pointer"
            >
              + New Project
            </button>
          </div>
        </div>

        {/* KPIs */}
        <div className="row g-3 mb-5">
          {[
            { label: "Total Revenue (Q1)", value: "$24,800", sub: "+21% growth" },
            { label: "Active Client Portals", value: "14 Live", sub: "3 in final QA" },
            { label: "Invoices Collected", value: "96.4%", sub: "Automated reminders" },
            { label: "Avg. Turnaround", value: "8 Days", sub: "On-schedule SLA" },
          ].map((k) => (
            <div key={k.label} className="col-6 col-xl-3 flex">
              <div className="bg-white rounded-2xl border border-[#DFDCD6] p-4 flex-1 shadow-sm">
                <div className="text-[11.5px] text-[#64748B] font-medium">{k.label}</div>
                <div className="text-[21px] sm:text-[25px] font-extrabold font-mono text-[#0F172A] mt-1">{k.value}</div>
                <div className="text-[11px] text-[#0A66C2] font-semibold mt-1">{k.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-[#DFDCD6] shadow-sm overflow-hidden">
          <div className="p-4 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[14.5px] font-bold">Client Deliverables &amp; Billing</h2>
            <div className="flex items-center gap-1.5">
              {["All", "Active", "Completed", "Review"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setFilter(s)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                    filter === s ? "bg-[#0F172A] text-white" : "bg-[#F1F5F9] text-[#475569]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead>
                <tr className="bg-[#F8FAFC] text-[#64748B] font-mono text-[10.5px] uppercase border-b border-[#E2E8F0]">
                  <th className="py-2.5 px-4">ID</th>
                  <th className="py-2.5 px-3">Client</th>
                  <th className="py-2.5 px-3">Deliverable</th>
                  <th className="py-2.5 px-3">Fee</th>
                  <th className="py-2.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-[#F8FAFC]">
                    <td className="py-3 px-4 font-mono text-[#64748B] font-semibold">{r.id}</td>
                    <td className="py-3 px-3 font-bold text-[#0F172A]">{r.client}</td>
                    <td className="py-3 px-3 text-[#475569]">{r.deliverable}</td>
                    <td className="py-3 px-3 font-mono font-semibold text-[#0F172A]">{r.amountUSD}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${badge(r.status)}`}>
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <AnimatePresence>
        {showAdd && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40"
              onClick={() => setShowAdd(false)}
            />
            <motion.form
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18 }}
              onSubmit={addProject}
              className="relative z-10 bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl space-y-3 border border-[#DFDCD6]"
            >
              <h3 className="text-[17px] font-bold">Add Client Project</h3>
              <input
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Client company name"
                className="li-input w-full px-3 py-2 rounded-lg text-[13px]"
              />
              <select
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                className="li-input w-full px-3 py-2 rounded-lg text-[13px]"
              >
                <option>Custom Web App</option>
                <option>Business Website</option>
                <option>WhatsApp Automation</option>
                <option>YouTube Automation</option>
              </select>
              <button type="submit" className="w-full py-2.5 rounded-lg bg-[#0A66C2] text-white text-[13px] font-bold cursor-pointer">
                Create Record
              </button>
              <button type="button" onClick={() => setShowAdd(false)} className="w-full py-1 text-[12px] text-[#64748B] cursor-pointer">
                Cancel
              </button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
