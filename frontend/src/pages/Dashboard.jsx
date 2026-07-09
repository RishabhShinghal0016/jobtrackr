import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const STAGES = [
  { key: "Applied", color: "bg-stage-applied", text: "text-stage-applied" },
  { key: "Interview", color: "bg-stage-interview", text: "text-stage-interview" },
  { key: "Offer", color: "bg-stage-offer", text: "text-stage-offer" },
  { key: "Rejected", color: "bg-stage-rejected", text: "text-stage-rejected" },
];

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const [statsRes, appsRes] = await Promise.all([
        api.get("/applications/stats"),
        api.get("/applications"),
      ]);
      setStats(statsRes.data);
      setRecent(appsRes.data.slice(0, 5));
    };
    fetchData();
  }, []);

  const maxStage = stats ? Math.max(1, ...STAGES.map((s) => stats[s.key])) : 1;

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="font-display text-2xl font-bold text-slate-100">
            Hey {user?.name?.split(" ")[0]}, here's your pipeline
          </h1>
          <p className="text-slate-400 mt-1 text-sm">Every application, one stage at a time.</p>
        </div>

        {stats && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-8">
              <StatCard label="Total" value={stats.total} />
              <StatCard label="Applied" value={stats.Applied} accentClass="text-stage-applied" />
              <StatCard label="Interview" value={stats.Interview} accentClass="text-stage-interview" />
              <StatCard label="Offer" value={stats.Offer} accentClass="text-stage-offer" />
              <StatCard label="Rejected" value={stats.Rejected} accentClass="text-stage-rejected" />
            </div>

            <div className="card p-6 mb-8">
              <h2 className="font-display font-semibold text-slate-100 mb-5">Pipeline breakdown</h2>
              <div className="space-y-4">
                {STAGES.map((s) => (
                  <div key={s.key} className="flex items-center gap-4">
                    <span className={`w-20 text-sm font-medium ${s.text}`}>{s.key}</span>
                    <div className="flex-1 h-2.5 bg-ink-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${s.color}`}
                        style={{ width: `${(stats[s.key] / maxStage) * 100}%` }}
                      />
                    </div>
                    <span className="w-6 text-sm text-slate-400 text-right">{stats[s.key]}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-slate-100">Recent applications</h2>
            <Link to="/applications" className="text-sm text-signal-500 hover:text-signal-400 font-medium">
              View all →
            </Link>
          </div>
          {recent.length === 0 ? (
            <p className="text-sm text-slate-500">
              No applications yet. Add your first one to start the pipeline.
            </p>
          ) : (
            <div className="divide-y divide-ink-700">
              {recent.map((app) => (
                <div key={app._id} className="py-3 flex items-center justify-between">
                  <div>
                    <p className="text-slate-100 font-medium">{app.role}</p>
                    <p className="text-sm text-slate-400">{app.company}</p>
                  </div>
                  <span className="text-xs text-slate-500">
                    {new Date(app.appliedDate).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
