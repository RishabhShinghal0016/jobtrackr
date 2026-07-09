import React from "react";

const StatCard = ({ label, value, accentClass }) => (
  <div className="card p-5">
    <p className="text-sm text-slate-400 font-medium">{label}</p>
    <p className={`font-display text-3xl font-bold mt-1 ${accentClass || "text-slate-100"}`}>{value}</p>
  </div>
);

export default StatCard;
