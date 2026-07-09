import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const AIToolsPanel = ({ applicationId }) => {
  const [matchLoading, setMatchLoading] = useState(false);
  const [letterLoading, setLetterLoading] = useState(false);
  const [match, setMatch] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const runMatchScore = async () => {
    setError("");
    setMatchLoading(true);
    setMatch(null);
    try {
      const { data } = await api.post("/ai/match-score", { applicationId });
      setMatch(data);
    } catch (err) {
      setError(err.response?.data?.message || "Match scoring failed");
    } finally {
      setMatchLoading(false);
    }
  };

  const runCoverLetter = async () => {
    setError("");
    setLetterLoading(true);
    setCoverLetter("");
    try {
      const { data } = await api.post("/ai/cover-letter", { applicationId });
      setCoverLetter(data.coverLetter);
    } catch (err) {
      setError(err.response?.data?.message || "Cover letter generation failed");
    } finally {
      setLetterLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(coverLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scoreColor =
    match?.score >= 75 ? "text-stage-offer" : match?.score >= 50 ? "text-stage-interview" : "text-stage-rejected";

  return (
    <div className="card p-6 mt-6">
      <div className="flex items-center justify-between mb-1">
        <h2 className="font-display font-semibold text-slate-100">AI tools</h2>
        <span className="text-xs text-slate-500">Powered by GPT</span>
      </div>
      <p className="text-sm text-slate-400 mb-5">
        Uses the resume saved on your{" "}
        <Link to="/resume" className="text-signal-500 hover:text-signal-400">
          Resume page
        </Link>
        .
      </p>

      {error && (
        <div className="mb-4 text-sm text-stage-rejected bg-stage-rejected/10 border border-stage-rejected/30 rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      <div className="flex flex-wrap gap-3 mb-6">
        <button onClick={runMatchScore} disabled={matchLoading} className="btn-secondary">
          {matchLoading ? "Scoring..." : "Analyze JD match"}
        </button>
        <button onClick={runCoverLetter} disabled={letterLoading} className="btn-secondary">
          {letterLoading ? "Writing..." : "Generate cover letter"}
        </button>
      </div>

      {match && (
        <div className="mb-6 border-t border-ink-700 pt-5">
          <div className="flex items-center gap-4 mb-3">
            <span className={`font-display text-3xl font-bold ${scoreColor}`}>{match.score}</span>
            <span className="text-sm text-slate-400">match score / 100</span>
          </div>
          <p className="text-sm text-slate-300 mb-4">{match.summary}</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold text-stage-offer mb-1.5 uppercase tracking-wide">Matched skills</p>
              <div className="flex flex-wrap gap-1.5">
                {match.matchedSkills?.map((s, i) => (
                  <span key={i} className="text-xs bg-stage-offer/10 text-stage-offer border border-stage-offer/30 rounded-full px-2 py-0.5">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-stage-rejected mb-1.5 uppercase tracking-wide">Missing skills</p>
              <div className="flex flex-wrap gap-1.5">
                {match.missingSkills?.map((s, i) => (
                  <span key={i} className="text-xs bg-stage-rejected/10 text-stage-rejected border border-stage-rejected/30 rounded-full px-2 py-0.5">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {coverLetter && (
        <div className="border-t border-ink-700 pt-5">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-semibold text-slate-100">Generated cover letter</p>
            <button onClick={handleCopy} className="text-xs text-signal-500 hover:text-signal-400 font-medium">
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>
          <div className="bg-ink-950 border border-ink-700 rounded-lg p-4 text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
            {coverLetter}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIToolsPanel;
