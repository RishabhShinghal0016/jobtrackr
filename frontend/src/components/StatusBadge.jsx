import React from "react";

const styles = {
  Applied: "bg-stage-applied/15 text-stage-applied border-stage-applied/40",
  Interview: "bg-stage-interview/15 text-stage-interview border-stage-interview/40",
  Offer: "bg-stage-offer/15 text-stage-offer border-stage-offer/40",
  Rejected: "bg-stage-rejected/15 text-stage-rejected border-stage-rejected/40",
};

const StatusBadge = ({ status }) => (
  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[status]}`}>
    {status}
  </span>
);

export default StatusBadge;
