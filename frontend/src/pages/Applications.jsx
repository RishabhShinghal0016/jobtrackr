import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import StatusBadge from "../components/StatusBadge";
import api from "../api/axios";

const FILTERS = ["All", "Applied", "Interview", "Offer", "Rejected"];

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    setLoading(true);
    const { data } = await api.get("/applications", { params: { status: filter, search } });
    setApplications(data);
    setLoading(false);
  };

  useEffect(() => {
    const timer = setTimeout(fetchApplications, 250);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, search]);

  const handleDelete = async (id) => {
    if (!confirm("Delete this application?")) return;
    await api.delete(`/applications/${id}`);
    fetchApplications();
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h1 className="font-display text-2xl font-bold text-slate-100">Applications</h1>
          <input
            type="text"
            placeholder="Search company or role..."
            className="input-field sm:w-64"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex gap-2 mb-6 flex-wrap">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                filter === f
                  ? "bg-signal-500 text-ink-950 border-signal-500"
                  : "bg-ink-900 text-slate-400 border-ink-700 hover:text-slate-100"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="text-slate-500 text-sm">Loading...</p>
        ) : applications.length === 0 ? (
          <div className="card p-10 text-center">
            <p className="text-slate-400 mb-4">No applications match this view.</p>
            <Link to="/applications/new" className="btn-primary inline-block">
              Add your first application
            </Link>
          </div>
        ) : (
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ink-700 text-left text-slate-400">
                  <th className="px-4 py-3 font-medium">Company</th>
                  <th className="px-4 py-3 font-medium">Role</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Match</th>
                  <th className="px-4 py-3 font-medium">Applied</th>
                  <th className="px-4 py-3 font-medium"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-800">
                {applications.map((app) => (
                  <tr key={app._id} className="hover:bg-ink-800/50 transition-colors">
                    <td className="px-4 py-3 text-slate-100 font-medium">{app.company}</td>
                    <td className="px-4 py-3 text-slate-300">{app.role}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={app.status} />
                    </td>
                    <td className="px-4 py-3">
                      {app.matchScore != null ? (
                        <span
                          className={`text-sm font-semibold ${
                            app.matchScore >= 75
                              ? "text-stage-offer"
                              : app.matchScore >= 50
                              ? "text-stage-interview"
                              : "text-stage-rejected"
                          }`}
                        >
                          {app.matchScore}%
                        </span>
                      ) : (
                        <span className="text-sm text-slate-600">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-400">
                      {new Date(app.appliedDate).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-right space-x-3 whitespace-nowrap">
                      <Link to={`/applications/${app._id}/edit`} className="text-signal-500 hover:text-signal-400 font-medium">
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(app._id)}
                        className="text-stage-rejected hover:text-red-400 font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default Applications;
